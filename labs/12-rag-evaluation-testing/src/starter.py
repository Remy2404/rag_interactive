from __future__ import annotations

from typing import Sequence


def ndcg_at_k(retrieved: Sequence[str], graded_rel: dict[str, int], k: int) -> float:
    """Compute Normalized Discounted Cumulative Gain at cutoff K."""
    raise NotImplementedError("Implement NDCG@K")
