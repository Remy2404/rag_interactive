from __future__ import annotations

import re
import unicodedata
import uuid
import numpy as np
from rank_bm25 import BM25Okapi
from sqlalchemy import ForeignKey, Integer, String, Text, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class KBItemORM(Base):
    __tablename__ = "kb_items"
    id: Mapped[str] = mapped_column(String(64), primary_key=True)
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    title: Mapped[str] = mapped_column(String(255))
    status: Mapped[str] = mapped_column(String(32), default="draft")
    published_version_id: Mapped[str | None] = mapped_column(String(64), nullable=True)


class KBChunkORM(Base):
    __tablename__ = "kb_chunks"
    id: Mapped[str] = mapped_column(String(128), primary_key=True)
    item_id: Mapped[str] = mapped_column(ForeignKey("kb_items.id", ondelete="CASCADE"), index=True)
    version_id: Mapped[str] = mapped_column(String(64), index=True)
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    content: Mapped[str] = mapped_column(Text)


class ChatMessageORM(Base):
    __tablename__ = "chat_messages"
    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: str(uuid.uuid4()))
    session_id: Mapped[str] = mapped_column(String(64), index=True)
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    user_id: Mapped[str] = mapped_column(String(64))
    query: Mapped[str] = mapped_column(Text)
    answer: Mapped[str] = mapped_column(Text)
    abstained: Mapped[int] = mapped_column(Integer, default=0)


class FeedbackORM(Base):
    __tablename__ = "feedback_events"
    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: str(uuid.uuid4()))
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    message_id: Mapped[str] = mapped_column(String(64), index=True)
    rating: Mapped[int] = mapped_column(Integer)  # 1 or -1
    comment: Mapped[str] = mapped_column(Text, default="")


class AuditLogORM(Base):
    __tablename__ = "audit_logs"
    id: Mapped[str] = mapped_column(String(64), primary_key=True, default=lambda: str(uuid.uuid4()))
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    actor_id: Mapped[str] = mapped_column(String(64))
    action: Mapped[str] = mapped_column(String(64))
    target_id: Mapped[str] = mapped_column(String(64))


def tokenize_bilingual(text: str) -> list[str]:
    norm = unicodedata.normalize("NFC", text).lower()
    tokens = re.findall(r"[a-z0-9]+(?:[-_][a-z0-9]+)*", norm)
    for kh in re.findall(r"[\u1780-\u17FF]+", norm):
        tokens.extend(kh[i : i + 3] for i in range(max(1, len(kh) - 2))) if len(kh) > 3 else tokens.append(kh)
    return tokens


def trigram_vec(text: str, dim: int = 64) -> np.ndarray:
    vec = np.zeros(dim, dtype=np.float32)
    for tok in tokenize_bilingual(text):
        vec[abs(hash(tok)) % dim] += 1.0
    n = float(np.linalg.norm(vec))
    return vec / n if n > 0 else vec


class HybridFAQRepository:
    def __init__(self, db: Session) -> None:
        self.db = db

    def upsert_draft_version(self, tenant_id: str, item_id: str, title: str, version_id: str, chunks: list[str]) -> None:
        item = self.db.get(KBItemORM, item_id)
        if item is None:
            item = KBItemORM(id=item_id, tenant_id=tenant_id, title=title, status="draft", published_version_id=None)
            self.db.add(item)
        for idx, txt in enumerate(chunks):
            self.db.add(
                KBChunkORM(
                    id=f"{item_id}::{version_id}::c{idx}",
                    item_id=item_id,
                    version_id=version_id,
                    tenant_id=tenant_id,
                    content=txt,
                )
            )
        self.db.flush()

    def publish_version(self, tenant_id: str, actor_id: str, item_id: str, version_id: str) -> bool:
        item = self.db.get(KBItemORM, item_id)
        if item is None or item.tenant_id != tenant_id:
            return False
        item.published_version_id = version_id
        item.status = "published"
        self.db.add(AuditLogORM(tenant_id=tenant_id, actor_id=actor_id, action="PUBLISH", target_id=f"{item_id}:{version_id}"))
        self.db.flush()
        return True

    def hybrid_search_published(self, tenant_id: str, query: str, top_k: int = 5) -> list[dict]:
        rows = self.db.scalars(
            select(KBChunkORM)
            .join(KBItemORM, KBItemORM.published_version_id == KBChunkORM.version_id)
            .where(KBItemORM.tenant_id == tenant_id, KBItemORM.status == "published")
        ).all()
        if not rows:
            return []

        q_vec = trigram_vec(query)
        dense_ranked = sorted(
            ((r, float(np.dot(q_vec, trigram_vec(r.content)))) for r in rows),
            key=lambda x: x[1],
            reverse=True,
        )
        bm25 = BM25Okapi([tokenize_bilingual(r.content) for r in rows])
        bm25_scores = bm25.get_scores(tokenize_bilingual(query))
        lex_ranked = sorted(((rows[i], float(bm25_scores[i])) for i in range(len(rows)) if bm25_scores[i] > 0), key=lambda x: x[1], reverse=True)

        rrf: dict[str, float] = {}
        dense_map = {r.id: s for r, s in dense_ranked}
        row_map = {r.id: r for r in rows}
        for rank, (r, _) in enumerate(dense_ranked[:20], start=1):
            rrf[r.id] = rrf.get(r.id, 0.0) + 1.0 / (60 + rank)
        for rank, (r, _) in enumerate(lex_ranked[:20], start=1):
            rrf[r.id] = rrf.get(r.id, 0.0) + 1.0 / (60 + rank)

        ordered = sorted(rrf.keys(), key=lambda cid: rrf[cid], reverse=True)[:top_k]
        return [
            {
                "chunk_id": cid,
                "text": row_map[cid].content,
                "dense_score": round(dense_map[cid], 4),
                "rrf_score": round(rrf[cid], 6),
            }
            for cid in ordered
        ]
