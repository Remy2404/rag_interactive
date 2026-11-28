from __future__ import annotations

from fastapi import Depends, FastAPI, HTTPException, Response
from prometheus_client import CollectorRegistry, Counter, generate_latest
from pydantic import BaseModel, Field
from sqlalchemy import create_engine, select
from sqlalchemy.orm import Session, sessionmaker
from app.core.auth import AuthUser, get_current_user
from app.repositories.faq_repo import AuditLogORM, Base, ChatMessageORM, FeedbackORM, HybridFAQRepository


class DraftUploadIn(BaseModel):
    item_id: str = Field(min_length=1)
    title: str = Field(min_length=1)
    version_id: str = Field(min_length=1)
    chunks: list[str] = Field(min_length=1)


class ChatIn(BaseModel):
    session_id: str = Field(min_length=1)
    query: str = Field(min_length=2, max_length=1500)


class FeedbackIn(BaseModel):
    message_id: str
    rating: int = Field(ge=-1, le=1)
    comment: str = ""


def create_app(database_url: str = "sqlite:///./enterprise_faq_dev.db") -> FastAPI:
    connect_args = {"check_same_thread": False} if database_url.startswith("sqlite") else {}
    engine = create_engine(database_url, connect_args=connect_args)
    Base.metadata.create_all(engine)
    SessionLocal = sessionmaker(bind=engine)

    reg = CollectorRegistry()
    chat_counter = Counter("faq_chat_requests_total", "Chat requests", ["tenant_id", "outcome"], registry=reg)

    app = FastAPI(title="Enterprise Customer FAQ RAG API")

    def get_db():
        with SessionLocal() as session:
            yield session

    @app.get("/health")
    def health() -> dict[str, str]:
        return {"status": "ok"}

    @app.get("/metrics")
    def metrics() -> Response:
        return Response(content=generate_latest(reg), media_type="text/plain")

    @app.post("/api/v1/kb/drafts")
    def upload_draft(
        payload: DraftUploadIn,
        user: AuthUser = Depends(get_current_user),
        db: Session = Depends(get_db),
    ) -> dict:
        if user.role not in {"editor", "admin"}:
            raise HTTPException(status_code=403, detail="Editor or Admin role required")
        repo = HybridFAQRepository(db)
        repo.upsert_draft_version(user.tenant_id, payload.item_id, payload.title, payload.version_id, payload.chunks)
        db.commit()
        return {"status": "draft_indexed", "item_id": payload.item_id, "version_id": payload.version_id}

    @app.post("/api/v1/kb/{item_id}/publish/{version_id}")
    def publish_item(
        item_id: str,
        version_id: str,
        user: AuthUser = Depends(get_current_user),
        db: Session = Depends(get_db),
    ) -> dict:
        if user.role != "admin":
            raise HTTPException(status_code=403, detail="Admin role required to publish")
        repo = HybridFAQRepository(db)
        if not repo.publish_version(user.tenant_id, user.user_id, item_id, version_id):
            raise HTTPException(status_code=404, detail="Knowledge item not found for tenant")
        db.commit()
        return {"status": "published", "item_id": item_id, "version_id": version_id}

    @app.post("/api/v1/chat")
    def chat(
        payload: ChatIn,
        user: AuthUser = Depends(get_current_user),
        db: Session = Depends(get_db),
    ) -> dict:
        repo = HybridFAQRepository(db)
        hits = repo.hybrid_search_published(user.tenant_id, payload.query, top_k=3)
        if not hits or hits[0]["dense_score"] < 0.05:
            msg = ChatMessageORM(
                session_id=payload.session_id,
                tenant_id=user.tenant_id,
                user_id=user.user_id,
                query=payload.query,
                answer="មិនមានព័ត៌មានផ្លូវការក្នុង Knowledge Base ទេ។",
                abstained=1,
            )
            db.add(msg)
            db.commit()
            chat_counter.labels(tenant_id=user.tenant_id, outcome="abstained").inc()
            return {"message_id": msg.id, "answer": msg.answer, "citations": [], "abstained": True}

        answer = f"{hits[0]['text']} [ref:{hits[0]['chunk_id']}]"
        msg = ChatMessageORM(
            session_id=payload.session_id,
            tenant_id=user.tenant_id,
            user_id=user.user_id,
            query=payload.query,
            answer=answer,
            abstained=0,
        )
        db.add(msg)
        db.commit()
        chat_counter.labels(tenant_id=user.tenant_id, outcome="answered").inc()
        return {"message_id": msg.id, "answer": answer, "citations": hits, "abstained": False}

    @app.post("/api/v1/feedback")
    def submit_feedback(
        payload: FeedbackIn,
        user: AuthUser = Depends(get_current_user),
        db: Session = Depends(get_db),
    ) -> dict:
        msg = db.get(ChatMessageORM, payload.message_id)
        if msg is None or msg.tenant_id != user.tenant_id:
            raise HTTPException(status_code=404, detail="Message not found")
        fb = FeedbackORM(tenant_id=user.tenant_id, message_id=msg.id, rating=payload.rating, comment=payload.comment)
        db.add(fb)
        db.commit()
        return {"status": "recorded", "feedback_id": fb.id}

    @app.get("/api/v1/analytics")
    def analytics(
        user: AuthUser = Depends(get_current_user),
        db: Session = Depends(get_db),
    ) -> dict:
        if user.role not in {"editor", "admin"}:
            raise HTTPException(status_code=403, detail="Editor or Admin role required")
        msgs = db.scalars(select(ChatMessageORM).where(ChatMessageORM.tenant_id == user.tenant_id)).all()
        fbs = db.scalars(select(FeedbackORM).where(FeedbackORM.tenant_id == user.tenant_id)).all()
        audits = db.scalars(select(AuditLogORM).where(AuditLogORM.tenant_id == user.tenant_id)).all()
        return {
            "total_queries": len(msgs),
            "abstentions": sum(m.abstained for m in msgs),
            "thumbs_down": sum(1 for f in fbs if f.rating < 0),
            "audit_events": len(audits),
        }

    return app
