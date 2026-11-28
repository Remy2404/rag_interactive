from __future__ import annotations

import numpy as np


def matryoshka_truncate_and_normalize(vec: np.ndarray, target_dim: int) -> np.ndarray:
    """Slice first target_dim dimensions and re-normalize to unit L2 norm."""
    raise NotImplementedError("Implement Matryoshka slicing + L2 normalization")
