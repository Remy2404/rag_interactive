from pathlib import Path
from solution import chunk_markdown_with_headings


def test_hybrid_chunker_preserves_headings_and_khmer_sentences() -> None:
    md = (Path(__file__).resolve().parent.parent / "data" / "handbook.md").read_text(encoding="utf-8")
    chunks = chunk_markdown_with_headings(md, doc_id="handbook", max_words=22)
    assert len(chunks) >= 2
    assert any("Annual Leave" in c.heading_path for c in chunks)
    assert any("១៨ ថ្ងៃ" in c.text for c in chunks)
    assert all(c.parent_id.startswith("handbook::sec") for c in chunks)
