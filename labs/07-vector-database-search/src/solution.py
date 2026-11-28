from __future__ import annotations

from dataclasses import dataclass
import numpy as np
from pydantic import BaseModel, Field


class AuthContext(BaseModel):
    user_id: str
    tenant_id: str
    principals: frozenset[str]


def estimate_halfvec_mib(num_vectors: int, dim: int, hnsw_m: int = 16) -> float:
    vector_bytes = num_vectors * dim * 2
    graph_bytes = int(num_vectors * hnsw_m * 2.15 * 4)
    return round((vector_bytes + graph_bytes) / (1024 * 1024), 2)


@dataclass
class SQ8PreFilteredStore:
    vectors_fp32: np.ndarray
    codes_uint8: np.ndarray
    mins: np.ndarray
    scales: np.ndarray
    chunk_ids: list[str]
    tenants: list[str]
    acls: list[frozenset[str]]

    @classmethod
    def build(cls, records: list[dict]) -> SQ8PreFilteredStore:
        raw = np.vstack([np.asarray(r["vec"], dtype=np.float32) for r in records])
        norms = np.linalg.norm(raw, axis=1, keepdims=True)
        normed = raw / np.where(norms == 0, 1.0, norms)
        mins = normed.min(axis=0)
        maxs = normed.max(axis=0)
        scales = np.where((maxs - mins) < 1e-8, 1.0, (maxs - mins) / 255.0)
        codes = np.clip(np.round((normed - mins) / scales), 0, 255).astype(np.uint8)
        return cls(
            vectors_fp32=normed,
            codes_uint8=codes,
            mins=mins,
            scales=scales,
            chunk_ids=[r["chunk_id"] for r in records],
            tenants=[r["tenant_id"] for r in records],
            acls=[frozenset(r["acl"]) for r in records],
        )

    def search(self, auth: AuthContext, query_vec: list[float], top_k: int = 5, oversample: int = 3) -> list[str]:
        allowed = [
            i for i in range(len(self.chunk_ids))
            if self.tenants[i] == auth.tenant_id and bool(self.acls[i] & auth.principals)
        ]
        if not allowed:
            return []
        q = np.asarray(query_vec, dtype=np.float32)
        q = q / (np.linalg.norm(q) or 1.0)
        cand_idx = np.asarray(allowed, dtype=np.int64)
        approx = self.codes_uint8[cand_idx].astype(np.float32) * self.scales + self.mins
        approx_scores = approx @ q
        k_stage1 = min(len(cand_idx), top_k * oversample)
        top_local = np.argsort(approx_scores)[::-1][:k_stage1]
        shortlist = cand_idx[top_local]
        exact_scores = self.vectors_fp32[shortlist] @ q
        final_order = shortlist[np.argsort(exact_scores)[::-1][:top_k]]
        return [self.chunk_ids[int(i)] for i in final_order]
