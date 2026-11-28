from __future__ import annotations

from typing import Protocol, Sequence
import numpy as np


class EmbedderPort(Protocol):
    model_id: str
    def embed_texts(self, texts: Sequence[str]) -> list[list[float]]: ...


class SentenceTransformersEmbedder:
    """Production SentenceTransformer wrapper producing L2-normalized embeddings."""

    def __init__(self, model_id: str = "BAAI/bge-m3") -> None:
        from sentence_transformers import SentenceTransformer

        self.model_id = model_id
        self._model = SentenceTransformer(model_id)

    def embed_texts(self, texts: Sequence[str]) -> list[list[float]]:
        vecs = self._model.encode(list(texts), normalize_embeddings=True, batch_size=32)
        return [v.tolist() for v in vecs]


class DeterministicBilingualEmbedder:
    """Lightweight deterministic embedder for offline tests (character 3-gram + token projection)."""

    def __init__(self, model_id: str = "test-bilingual-hash", dim: int = 64) -> None:
        self.model_id = model_id
        self.dim = dim

    def embed_texts(self, texts: Sequence[str]) -> list[list[float]]:
        out: list[list[float]] = []
        for text in texts:
            vec = np.zeros(self.dim, dtype=np.float32)
            lower = text.lower()
            for i in range(max(1, len(lower) - 2)):
                gram = lower[i : i + 3]
                idx = abs(hash(gram)) % self.dim
                vec[idx] += 1.0
            norm = float(np.linalg.norm(vec))
            out.append((vec / norm if norm > 0 else vec).tolist())
        return out
