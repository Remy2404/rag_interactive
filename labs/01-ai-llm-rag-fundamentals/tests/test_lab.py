import pytest
from solution import build_rag_prompt, estimate_bilingual_tokens


def test_khmer_token_estimation_reflects_utf8_fertility() -> None:
    kh = "បុគ្គលិកពេញម៉ោងទទួលបានថ្ងៃឈប់សម្រាកប្រចាំឆ្នាំចំនួន ១៨ ថ្ងៃ។"
    assert estimate_bilingual_tokens(kh) > 30


def test_build_rag_prompt_respects_token_budget_and_xml_tags() -> None:
    p = build_rag_prompt("Leave days?", ["Doc 1 " * 20, "Doc 2 " * 200], max_tokens=120)
    assert "<context>" in p.user_prompt
    assert p.estimated_tokens <= 120


def test_rejects_empty_query() -> None:
    with pytest.raises(ValueError):
        build_rag_prompt("   ", ["ctx"])
