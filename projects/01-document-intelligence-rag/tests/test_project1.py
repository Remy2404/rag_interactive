from pathlib import Path
from sqlalchemy import create_engine
from sqlalchemy.orm import Session
from doc_intel.integrations.docling_parser import DoclingHybridAdapter
from doc_intel.integrations.embedder import DeterministicBilingualEmbedder
from doc_intel.repositories.chunk_repo import Base, DocumentRepository
from doc_intel.services.rag_service import DocumentIntelligenceService, ExtractiveFallbackLLM


def test_ingest_idempotency_and_khmer_citation_retrieval() -> None:
    engine = create_engine("sqlite:///:memory:")
    Base.metadata.create_all(engine)
    data_file = Path(__file__).resolve().parent.parent / "data" / "khmer_hr_policy.md"

    with Session(engine) as session:
        svc = DocumentIntelligenceService(
            repo=DocumentRepository(session),
            embedder=DeterministicBilingualEmbedder(),
            parser=DoclingHybridAdapter(),
            llm=ExtractiveFallbackLLM(),
            min_score=0.10,
        )
        assert svc.ingest_file("hr-2026", "acme", data_file) == "UPSERTED"
        assert svc.ingest_file("hr-2026", "acme", data_file) == "SKIPPED_UNCHANGED"
        session.commit()

        res = svc.ask("acme", "ឈប់សម្រាកប្រចាំឆ្នាំ ១៨ ថ្ងៃ")
        assert res.abstained is False
        assert len(res.citations) == 1
        assert "១៨ ថ្ងៃ" in res.answer

        # Tenant isolation check
        other_tenant = svc.ask("globex", "ឈប់សម្រាកប្រចាំឆ្នាំ")
        assert other_tenant.abstained is True
        assert other_tenant.citations == []
