from __future__ import annotations

import json
import uuid
import numpy as np
from sqlalchemy import ForeignKey, Integer, String, Text, delete, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class DocumentORM(Base):
    __tablename__ = "documents"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    title: Mapped[str] = mapped_column(String(255))
    content_sha256: Mapped[str] = mapped_column(String(64))


class ChunkORM(Base):
    __tablename__ = "document_chunks"
    id: Mapped[str] = mapped_column(String(128), primary_key=True)
    doc_id: Mapped[str] = mapped_column(ForeignKey("documents.id", ondelete="CASCADE"), index=True)
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    heading_path: Mapped[str] = mapped_column(String(255))
    page_no: Mapped[int] = mapped_column(Integer, default=1)
    content: Mapped[str] = mapped_column(Text)
    embedding_json: Mapped[str] = mapped_column(Text)


class DocumentRepository:
    """SQLAlchemy 2.x repository mirroring pgvector tenant-scoped cosine search."""

    def __init__(self, session: Session) -> None:
        self.session = session

    def get_doc_hash(self, doc_id: str) -> str | None:
        return self.session.scalar(select(DocumentORM.content_sha256).where(DocumentORM.id == doc_id))

    def replace_document_chunks(
        self,
        doc_id: str,
        tenant_id: str,
        title: str,
        content_sha256: str,
        chunks: list[tuple[int, str, int, str, list[float]]],
    ) -> None:
        self.session.execute(delete(DocumentORM).where(DocumentORM.id == doc_id))
        self.session.add(DocumentORM(id=doc_id, tenant_id=tenant_id, title=title, content_sha256=content_sha256))
        for idx, heading, page_no, text, vec in chunks:
            cid = str(uuid.uuid5(uuid.NAMESPACE_URL, f"{tenant_id}:{doc_id}:{idx}"))
            self.session.add(
                ChunkORM(
                    id=cid,
                    doc_id=doc_id,
                    tenant_id=tenant_id,
                    heading_path=heading,
                    page_no=page_no,
                    content=text,
                    embedding_json=json.dumps(vec),
                )
            )
        self.session.flush()

    def search_tenant(self, tenant_id: str, query_vec: list[float], top_k: int = 4) -> list[dict]:
        rows = self.session.scalars(select(ChunkORM).where(ChunkORM.tenant_id == tenant_id)).all()
        q = np.asarray(query_vec, dtype=np.float32)
        q_norm = float(np.linalg.norm(q))
        q = q / q_norm if q_norm > 0 else q
        scored = []
        for r in rows:
            v = np.asarray(json.loads(r.embedding_json), dtype=np.float32)
            sim = float(np.dot(q, v))
            scored.append(
                {
                    "chunk_id": r.id,
                    "doc_id": r.doc_id,
                    "heading_path": r.heading_path,
                    "page_no": r.page_no,
                    "text": r.content,
                    "score": round(sim, 4),
                }
            )
        scored.sort(key=lambda x: x["score"], reverse=True)
        return scored[:top_k]
