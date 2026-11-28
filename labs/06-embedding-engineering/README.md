# Lab 06: Embedding Engineering

## Learning Objectives
- Compute L2-normalized cosine similarity and validate parity between indexing and query vectors.
- Apply Matryoshka dimension truncation (`1024 -> 256` dims) and measure storage vs accuracy trade-offs.

## Prerequisites
- Lab 05, Python 3.12+, `uv`

## Dependencies
- `numpy>=1.26`, `pytest>=8.0` (Optional: `sentence-transformers>=3.0` for `BAAI/bge-m3`)

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Truncated Matryoshka vectors remain unit-normalized (`||v|| = 1.0`) and preserve nearest-neighbor ranking.

## Troubleshooting
- Never compare embeddings across different model versions (`model_id` parity check).
