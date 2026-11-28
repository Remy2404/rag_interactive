"""Runnable Pure-Python example for Lesson 1: Embeddings and Cosine Similarity.

Uses only the Python standard library (`math`) so learners can verify the exact
mathematics before moving to NumPy and Sentence Transformers.
"""

import math
from typing import Sequence


def dot_product(a: Sequence[float], b: Sequence[float]) -> float:
    if len(a) != len(b):
        raise ValueError(f"Dimension mismatch: {len(a)} != {len(b)}")
    return sum(x * y for x, y in zip(a, b))


def l2_norm(v: Sequence[float]) -> float:
    return math.sqrt(sum(x * x for x in v))


def cosine_similarity(a: Sequence[float], b: Sequence[float]) -> float:
    norm_a = l2_norm(a)
    norm_b = l2_norm(b)
    if norm_a == 0.0 or norm_b == 0.0:
        raise ValueError("Cosine similarity is undefined for a zero vector.")
    raw = dot_product(a, b) / (norm_a * norm_b)
    return max(-1.0, min(1.0, raw))


def safe_cosine(a: Sequence[float], b: Sequence[float]) -> float:
    norm_a = l2_norm(a)
    norm_b = l2_norm(b)
    if norm_a == 0.0 or norm_b == 0.0:
        return 0.0
    return max(-1.0, min(1.0, dot_product(a, b) / (norm_a * norm_b)))


if __name__ == "__main__":
    query = [0.90, 0.85, 0.05, 0.15]
    docs = {
        "RAG Architecture": [0.91, 0.84, 0.12, 0.18],
        "RAG Long Doc (3x scale)": [2.73, 2.52, 0.36, 0.54],
        "Fish Amok Recipe": [0.06, 0.11, 0.94, 0.82],
        "Kubernetes Pod": [0.28, 0.19, 0.05, 0.92],
    }

    ranked = sorted(
        ((title, cosine_similarity(query, vec)) for title, vec in docs.items()),
        key=lambda item: item[1],
        reverse=True,
    )

    for rank, (title, score) in enumerate(ranked, start=1):
        print(f"#{rank}: {title:<26} cos={score:.4f}")
