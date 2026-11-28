from __future__ import annotations

import hashlib
import html
import re
from pathlib import Path
from typing import Protocol
from pydantic import BaseModel
from doc_intel.integrations.docling_parser import DoclingHybridAdapter
from doc_intel.integrations.embedder import EmbedderPort
from doc_intel.repositories.chunk_repo import DocumentRepository


class Citation(BaseModel):
    chunk_id: str
    doc_id: str
    heading_path: str
    page_no: int
    score: float


class QueryAnswer(BaseModel):
    answer: str
    citations: list[Citation]
    abstained: bool


class LLMPort(Protocol):
    def answer(self, query: str, xml_context: str) -> str: ...


class ExtractiveFallbackLLM:
    """Offline grounded responder emitting verified [ref:chunk_id] citations."""

    def answer(self, query: str, xml_context: str) -> str:
        ids = re.findall(r'id="ref:([^"]+)"', xml_context)
        snippets = re.findall(r"<doc[^>]*>([^<]+)</doc>", xml_context)
        if not ids or not snippets:
            return "មិនមានព័ត៌មានគ្រប់គ្រាន់ទេ។"
        return f"{html.unescape(snippets[0])} [ref:{ids[0]}]"


class DocumentIntelligenceService:
    def __init__(
        self,
        repo: DocumentRepository,
        embedder: EmbedderPort,
        parser: DoclingHybridAdapter,
        llm: LLMPort,
        min_score: float = 0.15,
    ) -> None:
        self.repo = repo
        self.embedder = embedder
        self.parser = parser
        self.llm = llm
        self.min_score = min_score

    def ingest_file(self, doc_id: str, tenant_id: str, file_path: Path) -> str:
        raw = file_path.read_text(encoding="utf-8")
        content_hash = hashlib.sha256(raw.encode("utf-8")).hexdigest()
        if self.repo.get_doc_hash(doc_id) == content_hash:
            return "SKIPPED_UNCHANGED"

        parsed = self.parser.parse_and_chunk(file_path)
        vectors = self.embedder.embed_texts([c.text for c in parsed])
        rows = [(c.chunk_index, c.heading_path, c.page_no, c.text, vec) for c, vec in zip(parsed, vectors)]
        self.repo.replace_document_chunks(doc_id, tenant_id, file_path.stem, content_hash, rows)
        return "UPSERTED"

    def ask(self, tenant_id: str, query: str, top_k: int = 3) -> QueryAnswer:
        q_vec = self.embedder.embed_texts([query])[0]
        hits = self.repo.search_tenant(tenant_id, q_vec, top_k=top_k)
        if not hits or hits[0]["score"] < self.min_score:
            return QueryAnswer(answer="មិនមានឯកសារគាំទ្រគ្រប់គ្រាន់ទេ។", citations=[], abstained=True)

        allowed = {h["chunk_id"]: h for h in hits}
        xml_blocks = [f'  <doc id="ref:{h["chunk_id"]}">{html.escape(h["text"], quote=True)}</doc>' for h in hits]
        raw_ans = self.llm.answer(query, "<context>\n" + "\n".join(xml_blocks) + "\n</context>")
        cited_ids = [cid for cid in dict.fromkeys(re.findall(r"\[ref:([^\]]+)\]", raw_ans)) if cid in allowed]
        citations = [
            Citation(
                chunk_id=cid,
                doc_id=allowed[cid]["doc_id"],
                heading_path=allowed[cid]["heading_path"],
                page_no=allowed[cid]["page_no"],
                score=allowed[cid]["score"],
            )
            for cid in cited_ids
        ]
        return QueryAnswer(answer=raw_ans, citations=citations, abstained=False)
