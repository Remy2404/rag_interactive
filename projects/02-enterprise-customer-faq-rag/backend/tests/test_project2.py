from fastapi.testclient import TestClient
from app.main import create_app


def test_rbac_draft_publish_hybrid_chat_and_analytics(tmp_path) -> None:
    app = create_app(f"sqlite:///{tmp_path / 'faq.db'}")
    client = TestClient(app)

    viewer_hdr = {"Authorization": "Bearer u_view:acme:viewer"}
    editor_hdr = {"Authorization": "Bearer u_edit:acme:editor"}
    admin_hdr = {"Authorization": "Bearer u_adm:acme:admin"}
    other_tenant_hdr = {"Authorization": "Bearer u_other:globex:admin"}

    # 1. Viewer cannot upload draft
    r_unauth = client.post(
        "/api/v1/kb/drafts",
        headers=viewer_hdr,
        json={"item_id": "hr-1", "title": "Leave", "version_id": "v1", "chunks": ["១៨ ថ្ងៃឈប់សម្រាក"]},
    )
    assert r_unauth.status_code == 403

    # 2. Editor uploads draft v1, but unpublished draft MUST NOT appear in chat yet
    assert (
        client.post(
            "/api/v1/kb/drafts",
            headers=editor_hdr,
            json={"item_id": "hr-1", "title": "Leave", "version_id": "v1", "chunks": ["បុគ្គលិកពេញម៉ោង ១៨ ថ្ងៃឈប់សម្រាកប្រចាំឆ្នាំ។"]},
        ).status_code
        == 200
    )
    chat_before = client.post(
        "/api/v1/chat",
        headers=viewer_hdr,
        json={"session_id": "s1", "query": "ឈប់សម្រាកប្រចាំឆ្នាំ"},
    )
    assert chat_before.json()["abstained"] is True

    # 3. Editor cannot publish; Admin can publish
    assert client.post("/api/v1/kb/hr-1/publish/v1", headers=editor_hdr).status_code == 403
    assert client.post("/api/v1/kb/hr-1/publish/v1", headers=admin_hdr).status_code == 200

    # 4. Published FAQ now answers with citation for acme, still isolated from globex
    chat_after = client.post(
        "/api/v1/chat",
        headers=viewer_hdr,
        json={"session_id": "s1", "query": "ឈប់សម្រាកប្រចាំឆ្នាំ"},
    )
    body = chat_after.json()
    assert body["abstained"] is False
    assert "១៨ ថ្ងៃ" in body["answer"]

    cross = client.post(
        "/api/v1/chat",
        headers=other_tenant_hdr,
        json={"session_id": "s2", "query": "ឈប់សម្រាកប្រចាំឆ្នាំ"},
    )
    assert cross.json()["abstained"] is True

    # 5. Feedback & Analytics + Prometheus metrics
    fb = client.post(
        "/api/v1/feedback",
        headers=viewer_hdr,
        json={"message_id": body["message_id"], "rating": -1, "comment": "Need carry-over rule"},
    )
    assert fb.status_code == 200
    stats = client.get("/api/v1/analytics", headers=admin_hdr).json()
    assert stats["total_queries"] == 2
    assert stats["abstentions"] == 1
    assert stats["thumbs_down"] == 1
    assert stats["audit_events"] == 1
    assert "faq_chat_requests_total" in client.get("/metrics").text
