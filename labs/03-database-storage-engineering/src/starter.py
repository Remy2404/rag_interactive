from __future__ import annotations


def build_minio_object_key(tenant_id: str, doc_id: str, version: int, filename: str) -> str:
    """Create deterministic tenant-isolated S3/MinIO object key (preventing path traversal)."""
    raise NotImplementedError("Sanitize filename and build tenant-prefixed S3 key")
