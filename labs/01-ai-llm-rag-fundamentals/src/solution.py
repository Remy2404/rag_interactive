from __future__ import annotations

import json
import math
import re
from pathlib import Path
from pydantic import BaseModel, Field


class GroundedPrompt(BaseModel):
    system_prompt: str
    user_prompt: str
    estimated_tokens: int = Field(ge=0)


KHMER_CHAR_RE = re.compile(r"[\u1780-\u17FF]")
NON_KHMER_WORD_RE = re.compile(r"[A-Za-z0-9_.,:;!?/-]+")


def estimate_bilingual_tokens(text: str) -> int:
    """Conservative bilingual token estimator handling space-free Khmer script."""
    if not text.strip():
        return 0
    kh_chars = len(KHMER_CHAR_RE.findall(text))
    latin_words = len(NON_KHMER_WORD_RE.findall(text))
    return max(1, math.ceil(kh_chars * 1.4 + latin_words * 1.3))


def build_rag_prompt(query: str, contexts: list[str], max_tokens: int = 1500) -> GroundedPrompt:
    """Build XML-delimited grounded prompt respecting token budget."""
    clean_query = query.strip()
    if not clean_query:
        raise ValueError("Query must not be empty")

    system_prompt = (
        "Answer strictly using the <context> blocks. If the answer is missing, "
        "reply that insufficient evidence exists."
    )
    used = estimate_bilingual_tokens(system_prompt) + estimate_bilingual_tokens(clean_query)
    selected: list[str] = []
    for idx, ctx in enumerate(contexts):
        block = f'<doc id="c{idx}">{ctx.strip()}</doc>'
        cost = estimate_bilingual_tokens(block)
        if used + cost > max_tokens:
            break
        selected.append(block)
        used += cost

    context_xml = "<context>\n" + "\n".join(selected) + "\n</context>"
    return GroundedPrompt(
        system_prompt=system_prompt,
        user_prompt=f"{context_xml}\n\nQuestion: {clean_query}",
        estimated_tokens=used,
    )


if __name__ == "__main__":
    data = json.loads((Path(__file__).resolve().parent.parent / "data" / "bilingual_faq.json").read_text(encoding="utf-8"))
    prompt = build_rag_prompt("ឈប់សម្រាកប្រចាំឆ្នាំប៉ុន្មានថ្ងៃ?", [d["text"] for d in data])
    print("Estimated tokens:", prompt.estimated_tokens)
    print(prompt.user_prompt)
