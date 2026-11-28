from solution import can_transition_kb, has_permission


def test_rbac_permissions_and_kb_state_machine() -> None:
    assert has_permission("viewer", "upload_draft") is False
    assert has_permission("editor", "upload_draft") is True
    assert has_permission("editor", "publish") is False
    assert has_permission("admin", "publish") is True

    assert can_transition_kb("draft", "published") is False
    assert can_transition_kb("ready_for_review", "published") is True
