from solution import incremental_diff, normalize_bilingual_text, serialize_markdown_table


def test_khmer_zwsp_cleanup_and_nfc() -> None:
    raw = "ប្រភេទ\u200bបុគ្គលិក   ពេញម៉ោង"
    assert "\u200b" not in normalize_bilingual_text(raw)
    assert normalize_bilingual_text(raw) == "ប្រភេទបុគ្គលិក ពេញម៉ោង"


def test_table_serialization_preserves_headers() -> None:
    lines = serialize_markdown_table(
        ["Role", "Annual Leave"],
        [["Full-time", "18 days"], ["Intern", "0 days"]],
        table_title="HR Leave Table",
    )
    assert lines[0] == "[HR Leave Table] Role: Full-time | Annual Leave: 18 days"
    assert "Annual Leave: 0 days" in lines[1]


def test_incremental_diff_detects_skip_upsert_and_delete() -> None:
    from solution import compute_content_hash

    stored = {"d1": compute_content_hash("same"), "d_old": compute_content_hash("obsolete")}
    diff = incremental_diff({"d1": "same", "d2": "ថ្មី"}, stored)
    assert diff == {"upsert": ["d2"], "skip": ["d1"], "delete": ["d_old"]}
