# Lab 05: Chunking Engineering

## Learning Objectives
- Split bilingual Markdown/Docling documents using heading-aware hierarchical boundaries.
- Enforce max word/token budget, contextual heading prefixes, and parent-child linkage.

## Prerequisites
- Lab 04, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0` (Optional: `docling>=2.0` `HybridChunker`)

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Child chunks stay within budget, carry `[Section > Subsection]` headers, and reference `parent_id`.

## Troubleshooting
- Do not split raw Markdown tables mid-row; serialize or keep row groups together.
