from __future__ import annotations


def normalize_bilingual_text(raw: str) -> str:
    """Normalize to Unicode NFC and remove zero-width noise characters."""
    raise NotImplementedError("Implement Unicode NFC normalization and ZWSP cleanup")


def serialize_markdown_table(headers: list[str], rows: list[list[str]], table_title: str) -> list[str]:
    """Convert table rows into self-contained key:value sentences preserving headers."""
    raise NotImplementedError("Implement row-level table serialization")
