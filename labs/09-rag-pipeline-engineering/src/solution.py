from __future__ import annotations

import html
import json
import re
from typing import Protocol, Sequence
from pydantic import BaseModel


CITATION_RE = re.compile(r"\[ref:([a-zA-Z0-9_#-]+)\]")


class Hit(BaseModel):
    chunk_id: str
    score: float
    text: str


class GeneratorPort(Protocol):
    def generate(self, query: str, xml_context: str) -> str: ...


def build_xml_context(hits: Sequence[Hit]) -> tuple[str, set[str]]:
    lines = ["<context>"]
    allowed: set[str] = set()
    for h in hits:
        lines.append(f'  <doc id="ref:{h.chunk_id}">{html.escape(h.text, quote=True)}</doc>')
        allowed.add(h.chunk_id)
    lines.append("</context>")
    return "\n".join(lines), allowed


def verify_citations(answer: str, allowed_ids: set[str]) -> tuple[str, list[str], list[str]]:
    valid: list[str] = []
    fake: list[str] = []
    for cid in CITATION_RE.findall(answer):
        if cid in allowed_ids and cid not in valid:
            valid.append(cid)
        elif cid not in allowed_ids and cid not in fake:
            fake.append(cid)
    cleaned = answer
    for fid in fake:
        cleaned = cleaned.replace(f"[ref:{fid}]", "")
    cleaned = re.sub(r"\s{2,}", " ", cleaned).strip()
    return cleaned, valid, fake


def format_sse(event: str, payload: dict) -> str:
    return f"event: {event}\ndata: {json.dumps(payload, ensure_ascii=False)}\n\n"


def run_pipeline(
    query: str,
    hits: Sequence[Hit],
    generator: GeneratorPort,
    min_score: float = 0.45,
) -> dict:
    top_score = max((h.score for h in hits), default=0.0)
    if not hits or top_score < min_score:
        return {"abstained": True, "answer": "មិនមានភស្តុតាងគ្រប់គ្រាន់ទេ។", "citations": [], "rejected": []}
    xml_ctx, allowed = build_xml_context(hits)
    raw = generator.generate(query, xml_ctx)
    cleaned, valid, fake = verify_citations(raw, allowed)
    return {"abstained": False, "answer": cleaned, "citations": valid, "rejected": fake}
