# Lab 04: Document Engineering

## Learning Objectives
- Normalize Khmer and English text using Unicode NFC and strip zero-width spaces (`\u200b`).
- Serialize Markdown/structured tables into self-contained row narratives.
- Run SHA-256 idempotent incremental ingestion with tombstone deletion.

## Prerequisites
- Lab 03, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0` (Optional: `docling>=2.0` for PDF/DOCX extraction)

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Khmer zero-width spaces removed cleanly; table rows serialized with headers; duplicate ingestion skipped 100%.

## Troubleshooting
- For scanned Khmer PDFs, enable Docling OCR (`tesseract` / `easyocr` `khm+eng`).
