from __future__ import annotations

import hashlib
import re
import unicodedata


ZERO_WIDTH_RE = re.compile(r"[\u200b\u200c\u200d\ufeff]")


def normalize_bilingual_text(raw: str) -> str:
    """Normalize Khmer/English text to NFC and clean zero-width/control whitespace."""
    cleaned = ZERO_WIDTH_RE.sub("", raw)
    normalized = unicodedata.normalize("NFC", cleaned)
    return re.sub(r"[ \t]+", " ", normalized).strip()


def serialize_markdown_table(headers: list[str], rows: list[list[str]], table_title: str) -> list[str]:
    """Serialize structured rows with column headers so chunks never lose table meaning."""
    out: list[str] = []
    for row in rows:
        pairs = [f"{h}: {v}" for h, v in zip(headers, row)]
        out.append(normalize_bilingual_text(f"[{table_title}] " + " | ".join(pairs)))
    return out


def compute_content_hash(text: str) -> str:
    return hashlib.sha256(normalize_bilingual_text(text).encode("utf-8")).hexdigest()


def incremental_diff(current_docs: dict[str, str], stored_hashes: dict[str, str]) -> dict[str, list[str]]:
    new_or_changed: list[str] = []
    unchanged: list[str] = []
    for doc_id, body in current_docs.items():
        h = compute_content_hash(body)
        if stored_hashes.get(doc_id) == h:
            unchanged.append(doc_id)
        else:
            new_or_changed.append(doc_id)
    deleted = [doc_id for doc_id in stored_hashes if doc_id not in current_docs]
    return {"upsert": new_or_changed, "skip": unchanged, "delete": deleted}
