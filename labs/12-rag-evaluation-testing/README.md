# Lab 12: RAG Evaluation & Testing

## Learning Objectives
- Compute deterministic `Recall@K`, `MRR@K`, and `NDCG@K` on bilingual Khmer + English Golden datasets.
- Calibrate LLM-as-a-Judge agreement with Cohen's Kappa and paired bootstrap regression gates.

## Prerequisites
- Lab 11, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0` (Optional: `ragas>=0.2`, `langsmith>=0.1`)

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Metrics match hand-calculated benchmarks; regression gate hard-blocks ACL leaks and significant drops.

## Troubleshooting
- Match Golden ground truth by `doc_id` or span rather than `chunk_id` when evaluating chunk-size changes.
