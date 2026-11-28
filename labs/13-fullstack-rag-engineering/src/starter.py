from __future__ import annotations


def has_permission(role: str, action: str) -> bool:
    """Enforce viewer/editor/admin permissions."""
    raise NotImplementedError("Implement RBAC permission check")
