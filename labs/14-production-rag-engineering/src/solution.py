from __future__ import annotations

import hashlib
import re
from dataclasses import dataclass
from prometheus_client import CollectorRegistry, Counter, generate_latest


EMAIL_RE = re.compile(r"\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}\b")
PHONE_KH_RE = re.compile(r"(?:\+855|0)[1-9]\d{1,2}[-\s]?\d{3}[-\s]?\d{3,4}\b")
SECRET_RE = re.compile(r"\bsk-[A-Za-z0-9_-]{12,}\b")


def redact_pii(text: str) -> str:
    out = EMAIL_RE.sub("[REDACTED_EMAIL]", text)
    out = PHONE_KH_RE.sub("[REDACTED_PHONE]", out)
    return SECRET_RE.sub("[REDACTED_SECRET]", out)


def compute_cache_scope(tenant_id: str, roles: list[str], index_version: str) -> str:
    raw = f"{tenant_id}|{index_version}|{','.join(sorted(set(roles)))}"
    return hashlib.sha256(raw.encode("utf-8")).hexdigest()[:16]


@dataclass
class CircuitBreaker:
    threshold: int = 2
    cooldown: float = 10.0
    failures: int = 0
    state: str = "CLOSED"
    opened_at: float = 0.0

    def allow(self, now: float) -> bool:
        if self.state == "CLOSED":
            return True
        if self.state == "OPEN" and (now - self.opened_at) >= self.cooldown:
            self.state = "HALF_OPEN"
            return True
        return self.state == "HALF_OPEN"

    def record_failure(self, now: float) -> None:
        self.failures += 1
        if self.failures >= self.threshold or self.state == "HALF_OPEN":
            self.state = "OPEN"
            self.opened_at = now

    def record_success(self) -> None:
        self.failures = 0
        self.state = "CLOSED"


def record_metric_sample(tenant_id: str, outcome: str) -> str:
    reg = CollectorRegistry()
    cnt = Counter("rag_requests_total", "Total RAG calls", ["tenant_id", "outcome"], registry=reg)
    cnt.labels(tenant_id=tenant_id, outcome=outcome).inc()
    return generate_latest(reg).decode("utf-8")
