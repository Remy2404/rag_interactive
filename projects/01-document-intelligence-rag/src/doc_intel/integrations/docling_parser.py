from __future__ import annotations

from dataclasses import dataclass
from pathlib import Path
import re
import unicodedata


@dataclass(frozen=True)
class ParsedChunk:
    chunk_index: int
    heading_path: str
    page_no: int
    text: str


def normalize_khmer_english(text: str) -> str:
    cleaned = re.sub(r"[\u200b\u200c\u200d\ufeff]", "", text)
    return unicodedata.normalize("NFC", cleaned).strip()


class DoclingHybridAdapter:
    """Docling DocumentConverter + HybridChunker wrapper with deterministic Markdown fallback."""

    def parse_and_chunk(self, file_path: Path, max_tokens: int = 350) -> list[ParsedChunk]:
        if file_path.suffix.lower() in {".md", ".txt"}:
            return self._chunk_markdown(file_path.read_text(encoding="utf-8"), file_path.stem)

        from docling.chunking import HybridChunker
        from docling.document_converter import DocumentConverter

        converter = DocumentConverter()
        doc = converter.convert(str(file_path)).document
        chunker = HybridChunker(max_tokens=max_tokens)
        out: list[ParsedChunk] = []
        for idx, ch in enumerate(chunker.chunk(doc)):
            contextualized = normalize_khmer_english(chunker.contextualize(ch))
            out.append(ParsedChunk(chunk_index=idx, heading_path=file_path.stem, page_no=1, text=contextualized))
        return out

    def _chunk_markdown(self, raw_md: str, fallback_title: str) -> list[ParsedChunk]:
        h1 = fallback_title
        h2 = "General"
        sections: list[tuple[str, str]] = []
        buf: list[str] = []

        for line in raw_md.splitlines():
            s = line.strip()
            if s.startswith("# "):
                if buf:
                    sections.append((h1, "\n".join(buf)))
                    buf = []
                h1 = normalize_khmer_english(s[2:])
            elif s.startswith("## "):
                if buf:
                    sections.append((f"{h1} > {h2}", "\n".join(buf)))
                    buf = []
                h2 = normalize_khmer_english(s[3:])
            elif s:
                buf.append(normalize_khmer_english(s))

        if buf:
            sections.append((f"{h1} > {h2}", "\n".join(buf)))

        return [
            ParsedChunk(
                chunk_index=idx,
                heading_path=heading,
                page_no=1,
                text=f"[{heading}] {body}",
            )
            for idx, (heading, body) in enumerate(sections)
        ]
