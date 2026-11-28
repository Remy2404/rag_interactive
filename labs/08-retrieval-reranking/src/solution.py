from __future__ import annotations

import re
import unicodedata
from rank_bm25 import BM25Okapi


def tokenize_khmer_english(text: str) -> list[str]:
    norm = unicodedata.normalize("NFKC", text).lower()
    tokens = re.findall(r"[a-z0-9]+(?:[-_.][a-z0-9]+)*", norm)
    for kh in re.findall(r"[\u1780-\u17FF]+", norm):
        if len(kh) <= 3:
            tokens.append(kh)
        else:
            tokens.extend(kh[i : i + 3] for i in range(len(kh) - 2))
    return tokens


def bm25_search(docs: list[tuple[str, str]], query: str, top_k: int = 5) -> list[str]:
    bm25 = BM25Okapi([tokenize_khmer_english(txt) for _, txt in docs])
    scores = bm25.get_scores(tokenize_khmer_english(query))
    ranked = sorted(range(len(scores)), key=lambda i: float(scores[i]), reverse=True)
    return [docs[i][0] for i in ranked[:top_k] if scores[i] > 0]


def reciprocal_rank_fusion(list_a: list[str], list_b: list[str], k: int = 60) -> list[str]:
    scores: dict[str, float] = {}
    for lst in (list_a, list_b):
        seen: set[str] = set()
        for rank, cid in enumerate(lst, start=1):
            if cid not in seen:
                seen.add(cid)
                scores[cid] = scores.get(cid, 0.0) + 1.0 / (k + rank)
    return [cid for cid, _ in sorted(scores.items(), key=lambda x: (-x[1], x[0]))]


def long_context_reorder(items: list[str]) -> list[str]:
    left = [items[i] for i in range(0, len(items), 2)]
    right = [items[i] for i in range(1, len(items), 2)]
    right.reverse()
    return [*left, *right]
