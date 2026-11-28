from __future__ import annotations

import re
import uuid
from sqlalchemy import ForeignKey, Integer, String, Text, create_engine, select
from sqlalchemy.orm import DeclarativeBase, Mapped, Session, mapped_column


class Base(DeclarativeBase):
    pass


class KnowledgeItemORM(Base):
    __tablename__ = "knowledge_items"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    tenant_id: Mapped[str] = mapped_column(String(64), index=True)
    title: Mapped[str] = mapped_column(String(255))
    status: Mapped[str] = mapped_column(String(32), default="draft")
    published_version_id: Mapped[str | None] = mapped_column(String(36), nullable=True)


class ChunkORM(Base):
    __tablename__ = "chunks"
    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    item_id: Mapped[str] = mapped_column(ForeignKey("knowledge_items.id", ondelete="CASCADE"))
    version_id: Mapped[str] = mapped_column(String(36), index=True)
    chunk_index: Mapped[int] = mapped_column(Integer)
    content: Mapped[str] = mapped_column(Text)


def build_minio_object_key(tenant_id: str, doc_id: str, version: int, filename: str) -> str:
    """Build deterministic S3/MinIO key while stripping path traversal segments."""
    safe_name = re.sub(r"[^a-zA-Z0-9._-]", "_", filename.split("/")[-1].split("\\")[-1])
    if not safe_name or safe_name.startswith("."):
        safe_name = "document.bin"
    return f"tenants/{tenant_id}/docs/{doc_id}/v{version}/{safe_name}"


def get_published_chunks(session: Session, tenant_id: str) -> list[ChunkORM]:
    stmt = (
        select(ChunkORM)
        .join(KnowledgeItemORM, KnowledgeItemORM.published_version_id == ChunkORM.version_id)
        .where(KnowledgeItemORM.tenant_id == tenant_id, KnowledgeItemORM.status == "published")
    )
    return list(session.scalars(stmt).all())


def create_sqlite_memory_engine():
    return create_engine("sqlite:///:memory:", echo=False)
