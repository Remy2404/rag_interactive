from __future__ import annotations

import numpy as np


def estimate_halfvec_mib(num_vectors: int, dim: int, hnsw_m: int = 16) -> float:
    """Estimate pgvector halfvec + HNSW graph RAM in MiB."""
    raise NotImplementedError("Implement halfvec RAM estimator")
