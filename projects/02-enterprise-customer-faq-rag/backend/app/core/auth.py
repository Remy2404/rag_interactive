from __future__ import annotations

from dataclasses import dataclass
from fastapi import Header, HTTPException


@dataclass(frozen=True)
class AuthUser:
    user_id: str
    tenant_id: str
    role: str  # viewer | editor | admin


def get_current_user(
    authorization: str | None = Header(default=None),
) -> AuthUser:
    """Parse verified token claims (`Bearer user_id:tenant_id:role`)."""
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Authentication required")
    raw = authorization.removeprefix("Bearer ").strip()
    parts = raw.split(":")
    if len(parts) != 3 or parts[2] not in {"viewer", "editor", "admin"}:
        raise HTTPException(status_code=403, detail="Invalid token claims")
    return AuthUser(user_id=parts[0], tenant_id=parts[1], role=parts[2])


def require_roles(*allowed_roles: str):
    def _dep(user: AuthUser) -> AuthUser:
        if user.role not in allowed_roles:
            raise HTTPException(status_code=403, detail=f"Role '{user.role}' lacks permission")
        return user

    return _dep
