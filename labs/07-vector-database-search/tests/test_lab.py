import json
from pathlib import Path
from solution import AuthContext, SQ8PreFilteredStore, estimate_halfvec_mib


def test_acl_prefilter_blocks_unauthorized_and_cross_tenant() -> None:
    data = json.loads((Path(__file__).resolve().parent.parent / "data" / "tenant_chunks.json").read_text(encoding="utf-8"))
    store = SQ8PreFilteredStore.build(data)
    hr_user = AuthContext(user_id="u1", tenant_id="acme", principals=frozenset({"group:hr"}))
    hits = store.search(hr_user, [0.99, 0.05, 0.01], top_k=5)
    assert hits == ["hr-km-1"]


def test_halfvec_ram_estimation() -> None:
    assert 1900 < estimate_halfvec_mib(1_000_000, 1024, 16) < 2200
