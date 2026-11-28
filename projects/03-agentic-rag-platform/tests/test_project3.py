from fastapi.testclient import TestClient
from agentic_platform.api.main import create_app


def test_agentic_routing_crag_hitl_and_observability() -> None:
    client = TestClient(create_app())
    viewer = {"Authorization": "Bearer u1:acme:viewer"}
    admin = {"Authorization": "Bearer adm1:acme:admin"}
    other_admin = {"Authorization": "Bearer adm2:globex:admin"}

    # 1. Greeting skips retrieval cleanly
    r_greet = client.post("/api/v1/agent/run", headers=viewer, json={"thread_id": "t1", "query": "សួស្តី!"})
    assert r_greet.status_code == 200
    assert r_greet.json()["route"] == "no_retrieval"

    # 2. Khmer policy RAG route returns grounded answer
    r_kb = client.post("/api/v1/agent/run", headers=viewer, json={"thread_id": "t2", "query": "ឈប់សម្រាកប្រចាំឆ្នាំ"})
    assert r_kb.json()["route"] == "kb_rag"
    assert "១៨ ថ្ងៃ" in r_kb.json()["answer"]

    # 3. High-stakes refund triggers HITL interrupt
    r_pause = client.post("/api/v1/agent/run", headers=viewer, json={"thread_id": "t3", "query": "Approve refund for order 99"})
    assert r_pause.json()["status"] == "awaiting_approval"

    # 4. Viewer and cross-tenant admin cannot resume; owning admin can
    assert client.post("/api/v1/agent/resume", headers=viewer, json={"thread_id": "t3", "approve": True}).status_code == 403
    assert client.post("/api/v1/agent/resume", headers=other_admin, json={"thread_id": "t3", "approve": True}).status_code == 403
    r_done = client.post("/api/v1/agent/resume", headers=admin, json={"thread_id": "t3", "approve": True})
    assert r_done.status_code == 200
    assert r_done.json()["answer"].startswith("REFUND_APPROVED")

    # 5. Prometheus metrics exposed
    assert "agent_runs_total" in client.get("/metrics").text
