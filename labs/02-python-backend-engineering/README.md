# Lab 02: Python & Backend Engineering

## Learning Objectives
- Build clean FastAPI endpoints with Pydantic v2 validation and Dependency Injection.
- Implement an async OpenRouter-compatible HTTPX client with retry/backoff and explicit timeouts.

## Prerequisites
- Lab 01, Python 3.12+, `uv`

## Dependencies
- `fastapi>=0.115`, `httpx>=0.27`, `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- FastAPI `TestClient` validates inputs, returns structured DTOs, and retries transient `503` responses without blocking.

## Troubleshooting
- Set `OPENROUTER_API_KEY` in environment when calling live OpenRouter; tests use `httpx.MockTransport` offline.
