from __future__ import annotations

from pydantic import BaseModel, Field


class GroundedPrompt(BaseModel):
    system_prompt: str
    user_prompt: str
    estimated_tokens: int = Field(ge=0)


def estimate_bilingual_tokens(text: str) -> int:
    """Estimate token count accounting for dense Khmer UTF-8 sequences."""
    # TODO: Count Khmer Unicode characters (\u1780-\u17FF) with ~1.5 tokens/char
    # and Latin/digit words with ~1.3 tokens/word.
    raise NotImplementedError("Implement bilingual token estimator")


def build_rag_prompt(query: str, contexts: list[str], max_tokens: int = 1500) -> GroundedPrompt:
    """Pack retrieved contexts up to max_tokens with abstention instructions."""
    raise NotImplementedError("Implement grounded prompt builder")
