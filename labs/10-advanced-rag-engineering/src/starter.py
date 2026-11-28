from __future__ import annotations


def validate_readonly_sql(sql: str, allowed_tables: set[str]) -> str:
    """Allow single SELECT queries referencing only allowlisted tables; inject LIMIT if absent."""
    raise NotImplementedError("Implement safe read-only SQL validator")
