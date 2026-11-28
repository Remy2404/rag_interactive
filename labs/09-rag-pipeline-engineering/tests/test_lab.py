import json
from pathlib import Path
from solution import Hit, build_xml_context, format_sse, run_pipeline


class FakeGen:
    called = False

    def generate(self, query: str, xml_context: str) -> str:
        self.called = True
        return "Annual leave is 18 days [ref:hr-18] and bonus [ref:fake-99]."


def test_abstains_without_calling_generator() -> None:
    gen = FakeGen()
    res = run_pipeline("Stock price?", [Hit(chunk_id="c1", score=0.20, text="Leave")], gen, min_score=0.45)
    assert res["abstained"] is True
    assert gen.called is False


def test_xml_escape_and_citation_verification() -> None:
    raw = json.loads((Path(__file__).resolve().parent.parent / "data" / "sample_hits.json").read_text(encoding="utf-8"))
    hits = [Hit(**r) for r in raw]
    xml_ctx, _ = build_xml_context(hits)
    assert "&lt;/context&gt;" in xml_ctx

    gen = FakeGen()
    res = run_pipeline("Leave?", hits, gen)
    assert res["citations"] == ["hr-18"]
    assert res["rejected"] == ["fake-99"]
    assert "event: sources" in format_sse("sources", {"ids": ["hr-18"]})
