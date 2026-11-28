# Lab 13: Full-Stack RAG Engineering (Next.js / Zod / SSE / RBAC)

## Learning Objectives
- Parse chunked SSE frames (`sources`, `delta`, `abstain`, `error`, `done`) cleanly without breaking multi-byte Khmer UTF-8 sequences.
- Validate RBAC state transitions (`draft -> indexing -> ready_for_review -> published -> archived`) and API payloads.

## Prerequisites
- Lab 12, Node.js 22+ / Python 3.12+

## Dependencies
- Node (`tsx` in root repo) + Python `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12 && uv run pytest -v
node --import tsx --test ts/test_lab13.ts
```

## Expected Results
- Both TypeScript SSE parser tests and Python RBAC workflow tests pass cleanly.

## Troubleshooting
- Always pass `{ stream: true }` to `TextDecoder.decode` so split 3-byte Khmer UTF-8 characters do not corrupt into `\uFFFD`.
