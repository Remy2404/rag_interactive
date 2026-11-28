# Lab 07: Vector Database & Search Engineering

## Learning Objectives
- Calculate RAM requirements for FP32, `halfvec` (FP16), SQ8, and Binary Quantization + HNSW graphs.
- Implement SQ8 quantization with Oversampling + FP32 rescoring and verify Recall@10.
- Enforce mandatory `tenant_id` + ACL pre-filtering to prevent Top-K Collapse and IDOR leaks.

## Prerequisites
- Lab 06, Python 3.12+, `uv`

## Dependencies
- `numpy>=1.26`, `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- SQ8 with 3x oversampling achieves >=90% Recall@10 and ACL filter blocks unauthorized tenants cleanly.

## Troubleshooting
- Remember to use `SET LOCAL hnsw.ef_search` inside explicit transactions when using PostgreSQL connection pools.
