from __future__ import annotations

from pydantic import BaseModel


class EnterpriseSpec(BaseModel):
    acl_filter_mode: str = "pre_filter"
    top_k_candidates: int = 40
    top_k_final: int = 5


def resolve_default_deny_acl(acl_roles: list[str]) -> frozenset[str]:
    """Fail-closed ACL resolver: missing/empty roles default strictly to {'admin_only'}."""
    raise NotImplementedError("Implement fail-closed ACL resolver")
