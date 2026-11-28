# Lab 14: Production RAG Engineering

## Learning Objectives
- Enforce permission-scoped semantic cache partitioning (`sha256(tenant + roles + index_version)`) + numeric entity guards.
- Redact PII, strip HTML comment injections, and run Circuit Breakers + Prometheus/OTel metrics.

## Prerequisites
- Lab 13, Python 3.12+, `uv`

## Dependencies
- `numpy>=1.26`, `prometheus-client>=0.20`, `opentelemetry-api>=1.25`, `opentelemetry-sdk>=1.25`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Cross-role cache leaks are blocked, PII is scrubbed, Circuit Breaker opens after repeated failures, and Prometheus records counters.

## Troubleshooting
- Ensure Nginx `proxy_buffering off;` and `client_max_body_size 50M;` are present before deploying SSE endpoints.
