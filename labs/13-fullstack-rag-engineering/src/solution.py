from __future__ import annotations

from typing import Literal


UserRole = Literal["viewer", "editor", "admin"]
KBStatus = Literal["draft", "indexing", "ready_for_review", "published", "archived", "failed"]

ROLE_PERMISSIONS: dict[str, set[str]] = {
    "viewer": {"chat"},
    "editor": {"chat", "upload_draft", "view_analytics"},
    "admin": {"chat", "upload_draft", "publish", "archive", "view_analytics"},
}

VALID_TRANSITIONS: dict[str, set[str]] = {
    "draft": {"indexing", "archived"},
    "indexing": {"ready_for_review", "failed"},
    "ready_for_review": {"published", "archived"},
    "published": {"archived"},
    "archived": {"ready_for_review"},
    "failed": {"indexing", "archived"},
}


def has_permission(role: str, action: str) -> bool:
    return action in ROLE_PERMISSIONS.get(role, set())


def can_transition_kb(from_status: str, to_status: str) -> bool:
    return to_status in VALID_TRANSITIONS.get(from_status, set())
