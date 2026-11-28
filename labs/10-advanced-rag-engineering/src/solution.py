from __future__ import annotations

import re
from collections import defaultdict, deque


FORBIDDEN_SQL = re.compile(r"\b(INSERT|UPDATE|DELETE|DROP|ALTER|TRUNCATE|GRANT|CREATE|EXEC)\b", re.I)


def allow_hyde(query: str) -> bool:
    return not bool(re.search(r"\b[A-Z]{2,}-\d{2,}\b", query))


def deduplicate_parent_hits(child_hits: list[dict], parents: dict[str, dict], top_n: int = 3) -> list[dict]:
    best: dict[str, float] = {}
    for ch in child_hits:
        pid = ch["parent_id"]
        if pid in parents and ch["score"] > best.get(pid, -1.0):
            best[pid] = ch["score"]
    ordered = sorted(best.keys(), key=lambda p: best[p], reverse=True)[:top_n]
    return [{"parent_id": pid, "score": best[pid], **parents[pid]} for pid in ordered]


def validate_readonly_sql(sql: str, allowed_tables: set[str]) -> str:
    cleaned = sql.strip().rstrip(";")
    if not cleaned.upper().startswith("SELECT") or ";" in cleaned or "--" in cleaned or "/*" in cleaned:
        raise ValueError("Unsafe SQL construct")
    if FORBIDDEN_SQL.search(cleaned):
        raise ValueError("Forbidden DDL/DML keyword")
    refs = re.findall(r"\b(?:FROM|JOIN)\s+([a-zA-Z_][a-zA-Z0-9_]*)", cleaned, re.I)
    if not refs or any(r.lower() not in allowed_tables for r in refs):
        raise ValueError("Non-allowlisted table referenced")
    if not re.search(r"\bLIMIT\s+\d+\b", cleaned, re.I):
        cleaned = f"{cleaned} LIMIT 100"
    return cleaned


def k_hop_neighbors(edges: list[tuple[str, str, str]], start: str, max_hops: int = 2) -> list[str]:
    adj: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for s, rel, d in edges:
        adj[s].append((rel, d))
    visited = {start}
    q = deque([(start, 0)])
    out: list[str] = []
    while q:
        node, depth = q.popleft()
        if depth >= max_hops:
            continue
        for rel, nbr in adj[node][:20]:
            out.append(f"({node})-[{rel}]->({nbr})")
            if nbr not in visited:
                visited.add(nbr)
                q.append((nbr, depth + 1))
    return out
