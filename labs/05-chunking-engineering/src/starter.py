from __future__ import annotations

from pydantic import BaseModel


class HybridChunk(BaseModel):
    chunk_id: str
    parent_id: str
    heading_path: str
    text: str


def chunk_markdown_with_headings(markdown: str, doc_id: str, max_words: int = 40) -> list[HybridChunk]:
    """Parse Markdown sections and emit heading-enriched child chunks linked to parent sections."""
    raise NotImplementedError("Implement heading-aware hybrid chunker")
