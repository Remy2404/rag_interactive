# Lab 01: AI, LLM & RAG Fundamentals

## Learning Objectives
- Estimate bilingual Khmer + English token budgets safely before LLM inference.
- Enforce grounded prompt boundaries and deterministic abstention when context is empty.

## Prerequisites
- Python 3.12+ and `uv`

## Dependencies
- `pydantic>=2.7`
- `pytest>=8.0`

## Files
- `data/bilingual_faq.json` — Sample Khmer and English HR/IT policy snippets.
- `src/starter.py` — Starter scaffold for learners.
- `src/solution.py` — Complete reference implementation.
- `tests/test_lab.py` — Automated pytest suite.

## Execution Commands
```bash
uv sync --python 3.12
uv run python src/solution.py
uv run pytest -v
```

## Expected Results
- Prompts enforce `<context>` separation and abstain cleanly if evidence is missing.
- All pytest tests pass (`3 passed`).

## Troubleshooting
- If Khmer word counts underestimate tokens, increase the Khmer byte/character multiplier rather than splitting on spaces only.
