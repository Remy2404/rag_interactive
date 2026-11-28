from __future__ import annotations

import httpx
from pydantic import BaseModel, Field


class ChatQueryRequest(BaseModel):
    query: str = Field(min_length=2, max_length=1000)
    top_k: int = Field(default=5, ge=1, le=20)


async def post_with_retry(
    client: httpx.AsyncClient,
    url: str,
    payload: dict,
    max_attempts: int = 3,
) -> dict:
    """Retry on 429/503 responses only; never retry 400/401/403."""
    raise NotImplementedError("Implement retry logic using httpx.AsyncClient")
