# Lab 08: Retrieval & Reranking Engineering

## Learning Objectives
- Tokenize bilingual Khmer (3-grams) + English error codes (`E-4092`) for `BM25Okapi`.
- Fuse BM25 and Dense rankings with Reciprocal Rank Fusion (`k=60`).
- Compress contexts extractively (`window=1`) and apply `LongContextReorder`.

## Prerequisites
- Lab 07, Python 3.12+, `uv`

## Dependencies
- `rank-bm25>=0.2.2`, `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Exact error codes (`E-4092`) and Khmer queries retrieve target chunks accurately; compression keeps neighbor exception clauses.

## Troubleshooting
- Always preserve hyphens in alphanumeric codes (`[a-z0-9]+(?:[-_.][a-z0-9]+)*`) so `E-4092` is not confused with `4092`.
