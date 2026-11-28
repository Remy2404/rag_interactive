from __future__ import annotations


def verify_citations(answer: str, allowed_ids: set[str]) -> tuple[str, list[str], list[str]]:
    """Return (sanitized_answer, valid_ids, rejected_fake_ids)."""
    raise NotImplementedError("Implement citation parser & sanitizer")
