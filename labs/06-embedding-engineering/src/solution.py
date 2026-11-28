from __future__ import annotations

import numpy as np


def l2_normalize(vec: np.ndarray) -> np.ndarray:
    arr = np.asarray(vec, dtype=np.float32)
    norm = float(np.linalg.norm(arr))
    return arr / norm if norm > 0 else arr


def cosine_similarity(a: np.ndarray, b: np.ndarray) -> float:
    return float(np.dot(l2_normalize(a), l2_normalize(b)))


def matryoshka_truncate_and_normalize(vec: np.ndarray, target_dim: int) -> np.ndarray:
    """Slice leading Matryoshka prefix dims and re-normalize to unit length."""
    if target_dim <= 0 or target_dim > vec.shape[-1]:
        raise ValueError(f"Invalid target_dim={target_dim} for vector dim={vec.shape[-1]}")
    return l2_normalize(vec[:target_dim])


def verify_embedding_parity(index_model: str, query_model: str, index_dim: int, query_dim: int) -> None:
    if index_model != query_model or index_dim != query_dim:
        raise ValueError(f"Embedding parity mismatch: ({index_model}, {index_dim}) != ({query_model}, {query_dim})")
