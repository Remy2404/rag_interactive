from sqlalchemy.orm import Session
from solution import (
    Base,
    ChunkORM,
    KnowledgeItemORM,
    build_minio_object_key,
    create_sqlite_memory_engine,
    get_published_chunks,
)


def test_published_version_isolation_in_sqlalchemy() -> None:
    engine = create_sqlite_memory_engine()
    Base.metadata.create_all(engine)

    with Session(engine) as session:
        item = KnowledgeItemORM(id="item-1", tenant_id="acme", title="HR", status="published", published_version_id="v1")
        session.add(item)
        session.add_all([
            ChunkORM(item_id="item-1", version_id="v1", chunk_index=0, content="Published 18 days"),
            ChunkORM(item_id="item-1", version_id="v2", chunk_index=0, content="Draft 99 days"),
        ])
        session.commit()

        visible = get_published_chunks(session, "acme")
        assert [c.content for c in visible] == ["Published 18 days"]
        assert get_published_chunks(session, "globex") == []


def test_minio_object_key_blocks_path_traversal() -> None:
    key = build_minio_object_key("acme", "doc-1", 2, "../../etc/passwd.pdf")
    assert ".." not in key
    assert key == "tenants/acme/docs/doc-1/v2/passwd.pdf"
