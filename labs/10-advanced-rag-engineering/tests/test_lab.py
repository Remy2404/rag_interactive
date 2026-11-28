import json
from pathlib import Path
import pytest
from solution import allow_hyde, deduplicate_parent_hits, k_hop_neighbors, validate_readonly_sql


def test_parent_dedup_and_hyde_guard() -> None:
    data = json.loads((Path(__file__).resolve().parent.parent / "data" / "parent_child_sample.json").read_text(encoding="utf-8"))
    resolved = deduplicate_parent_hits(data["child_hits"], data["parents"])
    assert len(resolved) == 1
    assert resolved[0]["score"] == 0.91
    assert allow_hyde("How to fix ERR-4092?") is False
    assert allow_hyde("What is exponential backoff?") is True


def test_sql_guard_and_graph_hops() -> None:
    with pytest.raises(ValueError):
        validate_readonly_sql("SELECT * FROM users", {"sales_orders"})
    assert validate_readonly_sql("SELECT COUNT(*) FROM sales_orders", {"sales_orders"}).endswith("LIMIT 100")

    paths = k_hop_neighbors([("Finance", "MANAGES", "Apollo"), ("Apollo", "USES", "CloudKH")], "Finance", max_hops=2)
    assert any("CloudKH" in p for p in paths)
