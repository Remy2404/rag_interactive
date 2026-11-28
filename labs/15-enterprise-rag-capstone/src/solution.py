from __future__ import annotations

from typing import Literal
from pydantic import BaseModel, Field, model_validator


class EnterpriseSpec(BaseModel):
    acl_filter_mode: Literal["pre_filter", "post_filter"] = "pre_filter"
    top_k_candidates: int = Field(default=40, ge=5, le=200)
    top_k_final: int = Field(default=5, ge=1, le=20)

    @model_validator(mode="after")
    def validate_invariants(self) -> EnterpriseSpec:
        if self.acl_filter_mode != "pre_filter":
            raise ValueError("Enterprise policy requires pre_filter ACL enforcement")
        if self.top_k_final > self.top_k_candidates:
            raise ValueError("top_k_final cannot exceed top_k_candidates")
        return self


def resolve_default_deny_acl(acl_roles: list[str]) -> frozenset[str]:
    cleaned = {r.strip() for r in acl_roles if r.strip()}
    return frozenset(cleaned) if cleaned else frozenset({"admin_only"})


def prr_gate(acl_leaks: int, recall_at_5: float, faithfulness: float, nginx_sse_ok: bool) -> bool:
    return acl_leaks == 0 and recall_at_5 >= 0.85 and faithfulness >= 0.90 and nginx_sse_ok
