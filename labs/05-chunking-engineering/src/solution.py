from __future__ import annotations

import re
from pydantic import BaseModel


class HybridChunk(BaseModel):
    chunk_id: str
    parent_id: str
    heading_path: str
    text: str


def split_bilingual_sentences(text: str) -> list[str]:
    parts = re.split(r"(?<=[.!?។])\s+", text.strip())
    return [p.strip() for p in parts if p.strip()]


def chunk_markdown_with_headings(markdown: str, doc_id: str, max_words: int = 40) -> list[HybridChunk]:
    """Heading-aware HybridChunker mirror: splits by ## headings, groups sentences up to max_words."""
    h1 = doc_id
    h2 = "General"
    sections: list[tuple[str, str]] = []
    buf: list[str] = []

    for raw_line in markdown.splitlines():
        line = raw_line.strip()
        if line.startswith("# "):
            if buf:
                sections.append((h1, "\n".join(buf)))
                buf = []
            h1 = line[2:].strip()
        elif line.startswith("## "):
            if buf:
                sections.append((f"{h1} > {h2}", "\n".join(buf)))
                buf = []
            h2 = line[3:].strip()
        elif line:
            buf.append(line)

    if buf:
        sections.append((f"{h1} > {h2}", "\n".join(buf)))

    chunks: list[HybridChunk] = []
    for sec_idx, (heading, body) in enumerate(sections):
        parent_id = f"{doc_id}::sec{sec_idx}"
        sentences = split_bilingual_sentences(body)
        current: list[str] = []
        current_words = 0

        for sent in sentences:
            w = len(sent.split())
            if current and current_words + w > max_words:
                c_idx = len(chunks)
                chunks.append(
                    HybridChunk(
                        chunk_id=f"{parent_id}::c{c_idx}",
                        parent_id=parent_id,
                        heading_path=heading,
                        text=f"[{heading}] " + " ".join(current),
                    )
                )
                current = [current[-1]]  # 1-sentence contextual overlap
                current_words = len(current[0].split())
            current.append(sent)
            current_words += w

        if current:
            c_idx = len(chunks)
            chunks.append(
                HybridChunk(
                    chunk_id=f"{parent_id}::c{c_idx}",
                    parent_id=parent_id,
                    heading_path=heading,
                    text=f"[{heading}] " + " ".join(current),
                )
            )
    return chunks
