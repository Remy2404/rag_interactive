import asyncio
import httpx
import pytest
from fastapi.testclient import TestClient
from solution import create_app, post_with_retry


def test_fastapi_auth_and_validation() -> None:
    client = TestClient(create_app())
    unauth = client.post("/api/v1/ask", json={"query": "Leave policy?"})
    assert unauth.status_code == 401

    ok = client.post(
        "/api/v1/ask",
        headers={"Authorization": "Bearer tenant:acme"},
        json={"query": "តើគោលការណ៍ឈប់សម្រាកមានប៉ុន្មានថ្ងៃ?", "top_k": 3},
    )
    assert ok.status_code == 200
    assert ok.json()["tenant_id"] == "acme"


def test_httpx_retries_503_and_stops_on_400() -> None:
    calls = {"n": 0}

    def handler(request: httpx.Request) -> httpx.Response:
        calls["n"] += 1
        if calls["n"] < 3:
            return httpx.Response(503, json={"error": "overloaded"})
        return httpx.Response(200, json={"ok": True})

    async def run() -> dict:
        async with httpx.AsyncClient(transport=httpx.MockTransport(handler)) as c:
            return await post_with_retry(c, "https://openrouter.ai/api/v1/chat/completions", {"q": "hi"}, base_delay=0.001)

    assert asyncio.run(run()) == {"ok": True}
    assert calls["n"] == 3

    def bad_handler(_req: httpx.Request) -> httpx.Response:
        return httpx.Response(400, json={"error": "bad"})

    async def run_bad() -> dict:
        async with httpx.AsyncClient(transport=httpx.MockTransport(bad_handler)) as c:
            return await post_with_retry(c, "https://openrouter.ai/api/v1/chat/completions", {"q": "hi"}, base_delay=0.001)

    with pytest.raises(httpx.HTTPStatusError):
        asyncio.run(run_bad())
