# Lab 15: Enterprise RAG Capstone Verification

## Learning Objectives
- Enforce Capstone `EnterpriseRAGSpec` startup invariants (`acl_filter_mode == "pre_filter"`).
- Verify Fail-Closed Default-Deny ACL sync + PRR Production Readiness Sign-off gates.

## Prerequisites
- Labs 01–14, Python 3.12+, `uv`

## Dependencies
- `pydantic>=2.7`, `pytest>=8.0`

## Execution Commands
```bash
uv sync --python 3.12
uv run pytest -v
```

## Expected Results
- Capstone Spec rejects unsafe `post_filter`, missing ACLs default strictly to `admin_only`, and PRR gate validates release criteria.

## Troubleshooting
- Proceed to `projects/01-*`, `projects/02-*`, and `projects/03-*` for full end-to-end milestone implementations.
