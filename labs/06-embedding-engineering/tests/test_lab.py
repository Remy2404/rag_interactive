import numpy as np
import pytest
from solution import cosine_similarity, matryoshka_truncate_and_normalize, verify_embedding_parity


def test_matryoshka_truncation_preserves_unit_norm_and_similarity() -> None:
    v1 = np.array([0.9, 0.2, 0.1, 0.05], dtype=np.float32)
    v2 = np.array([0.88, 0.25, 0.08, 0.01], dtype=np.float32)
    t1 = matryoshka_truncate_and_normalize(v1, 2)
    t2 = matryoshka_truncate_and_normalize(v2, 2)
    assert t1.shape == (2,)
    assert abs(np.linalg.norm(t1) - 1.0) < 1e-5
    assert cosine_similarity(t1, t2) > 0.99


def test_embedding_parity_blocks_model_mismatch() -> None:
    with pytest.raises(ValueError):
        verify_embedding_parity("BAAI/bge-m3", "text-embedding-3-small", 1024, 1536)
