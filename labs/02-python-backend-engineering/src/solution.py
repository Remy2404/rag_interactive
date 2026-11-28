from __future__ import annotations

import asyncio
from typing import Protocol
import httpx
from fastapi import Depends, FastAPI, Header, HTTPException
from pydantic import BaseModel, Field


class ChatQueryRequest(BaseModel):
    query: str = Field(min_length=2, max_length=1000)
    top_k: int = Field(default=5, ge=1, le=20)


class ChatQueryResponse(BaseModel):
    tenant_id: str
    answer: str
    model: str


class LLMGateway(Protocol):
    async def complete(self, prompt: str) -> str: ...


async def post_with_retry(
    client: httpx.AsyncClient,
    url: str,
    payload: dict,
    max_attempts: int = 3,
    base_delay: float = 0.05,
) -> dict:
    """Execute HTTP POST with retry ONLY on 429/502/503/504."""
    for attempt in range(max_attempts):
        resp = await client.post(url, json=payload, timeout=10.0)
        if resp.status_code in {429, 502, 503, 504} and attempt + 1 < max_attempts:
            await asyncio.sleep(base_delay * (2**attempt))
            continue
        resp.raise_for_status()
        return resp.json()
    raise RuntimeError("Exhausted HTTP retries")


class MockGateway:
    async def complete(self, prompt: str) -> str:
        return f"Grounded answer for: {prompt[:60]}"


def get_tenant_from_token(authorization: str | None = Header(default=None)) -> str:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    token = authorization.removeprefix("Bearer ").strip()
    if not token.startswith("tenant:"):
        raise HTTPException(status_code=403, detail="Invalid tenant token")
    return token.split(":", 1)[1]


def get_llm_gateway() -> LLMGateway:
    return MockGateway()


def create_app() -> FastAPI:
    app = FastAPI(title="RAG Academy Lab 02")

    @app.post("/api/v1/ask", response_model=ChatQueryResponse)
    async def ask(
        req: ChatQueryRequest,
        tenant_id: str = Depends(get_tenant_from_token),
        gateway: LLMGateway = Depends(get_llm_gateway),
    ) -> ChatQueryResponse:
        answer = await gateway.complete(req.query)
        return ChatQueryResponse(tenant_id=tenant_id, answer=answer, model="openrouter/mock")

    return app
