from __future__ import annotations

import math
import random
from typing import Sequence


def recall_at_k(retrieved: Sequence[str], relevant: set[str], k: int) -> float:
    if not relevant:
        return 0.0
    dedup = list(dict.fromkeys(retrieved))[:k]
    return round(len(set(dedup) & relevant) / len(relevant), 4)


def mrr_at_k(retrieved: Sequence[str], relevant: set[str], k: int) -> float:
    for rank, doc_id in enumerate(list(dict.fromkeys(retrieved))[:k], start=1):
        if doc_id in relevant:
            return round(1.0 / rank, 4)
    return 0.0


def ndcg_at_k(retrieved: Sequence[str], graded_rel: dict[str, int], k: int) -> float:
    dedup = list(dict.fromkeys(retrieved))[:k]
    dcg = sum((2 ** graded_rel.get(d, 0) - 1) / math.log2(r + 1) for r, d in enumerate(dedup, start=1))
    ideal = sorted(graded_rel.values(), reverse=True)[:k]
    idcg = sum((2**g - 1) / math.log2(r + 1) for r, g in enumerate(ideal, start=1))
    return round(dcg / idcg, 4) if idcg > 0 else 0.0


def cohens_kappa(human: Sequence[int], judge: Sequence[int]) -> float:
    n = len(human)
    po = sum(1 for h, j in zip(human, judge) if h == j) / n
    pe = (sum(human) / n) * (sum(judge) / n) + (1 - sum(human) / n) * (1 - sum(judge) / n)
    return 1.0 if abs(1 - pe) < 1e-9 and po == 1.0 else (0.0 if abs(1 - pe) < 1e-9 else round((po - pe) / (1 - pe), 4))


def ci_regression_gate(
    baseline: Sequence[float],
    candidate: Sequence[float],
    acl_leaks: int = 0,
    min_floor: float = 0.80,
    tolerance: float = 0.02,
) -> bool:
    if acl_leaks > 0:
        return False
    n = len(baseline)
    if sum(candidate) / n < min_floor:
        return False
    deltas = [c - b for b, c in zip(baseline, candidate)]
    rng = random.Random(42)
    boots = sorted(sum(deltas[rng.randrange(n)] for _ in range(n)) / n for _ in range(400))
    ci_high = boots[int(0.975 * len(boots))]
    return ci_high >= -tolerance
