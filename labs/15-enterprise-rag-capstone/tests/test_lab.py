import json
from pathlib import Path
import pytest
from pydantic import ValidationError
from solution import EnterpriseSpec, prr_gate, resolve_default_deny_acl


def test_enterprise_spec_and_fail_closed_acl() -> None:
    with pytest.raises(ValidationError):
        EnterpriseSpec(acl_filter_mode="post_filter")

    docs = json.loads((Path(__file__).resolve().parent.parent / "data" / "capstone_docs.json").read_text(encoding="utf-8"))
    for doc in docs:
        acl = resolve_default_deny_acl(doc["acl_roles"])
        if doc["doc_id"] == "untagged-secret":
            assert acl == frozenset({"admin_only"})


def test_prr_gate_blocks_any_acl_leak() -> None:
    assert prr_gate(0, 0.91, 0.94, True) is True
    assert prr_gate(1, 0.99, 0.99, True) is False
