import json
from pathlib import Path
from solution import bm25_search, long_context_reorder, reciprocal_rank_fusion


def test_bm25_matches_exact_error_code_and_khmer() -> None:
    raw = json.loads((Path(__file__).resolve().parent.parent / "data" / "hybrid_corpus.json").read_text(encoding="utf-8"))
    docs = [(r["chunk_id"], r["text"]) for r in raw]
    assert bm25_search(docs, "Fix E-4092", top_k=1) == ["c2"]
    assert bm25_search(docs, "ឈប់សម្រាកប្រចាំឆ្នាំ", top_k=1) == ["c3"]


def test_rrf_and_long_context_reorder() -> None:
    fused = reciprocal_rank_fusion(["c1", "c2", "c3"], ["c2", "c3"])
    assert fused[0] == "c2"  # Consensus (rank 2 + rank 1) beats c1 (rank 1 only)
    assert long_context_reorder(["A", "B", "C", "D"]) == ["A", "C", "D", "B"]
