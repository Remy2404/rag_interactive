# Lab 09: RAG Pipeline Engineering

## Learning Objectives
- Connect RetrieverPort + GeneratorPort via Clean Dependency Injection and `PipelineTrace`.
- Escape untrusted XML contexts (`html.escape`) and verify `[ref:<id>]` citations deterministically.
- Format FastAPI SSE events (`sources`, `delta`, `abstain`, `error`, `done`).

## Prerequisites
- Lab 08, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Low-score hits abstain without calling the LLM; fake `[ref:...]` citations are stripped cleanly.

## Troubleshooting
- Set `OPENROUTER_API_KEY` when replacing `SpyGenerator` with `OpenRouterGenerator`.
