from __future__ import annotations

from dataclasses import dataclass


@dataclass(frozen=True)
class FAQEvalCase:
    query: str
    expected_chunk_prefix: str
    should_abstain: bool


def evaluate_faq_cases(cases: list[FAQEvalCase], run_query) -> dict[str, float]:
    passed = 0
    for c in cases:
        res = run_query(c.query)
        if c.should_abstain:
            passed += int(res["abstained"] is True)
        else:
            cited = [hit["chunk_id"] for hit in res["citations"]]
            passed += int(any(cid.startswith(c.expected_chunk_prefix) for cid in cited))
    return {"accuracy": round(passed / max(1, len(cases)), 4)}
