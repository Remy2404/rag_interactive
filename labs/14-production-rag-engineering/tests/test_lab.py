from solution import CircuitBreaker, compute_cache_scope, record_metric_sample, redact_pii


def test_pii_redaction_and_scoped_cache_keys() -> None:
    cleaned = redact_pii("Email hr@acme.kh, phone +85512345678, key sk-1234567890abcdef")
    assert "hr@acme.kh" not in cleaned
    assert "+85512345678" not in cleaned
    assert "sk-1234" not in cleaned

    s1 = compute_cache_scope("acme", ["hr", "viewer"], "v2")
    s2 = compute_cache_scope("acme", ["viewer", "hr"], "v2")
    s3 = compute_cache_scope("acme", ["viewer"], "v2")
    assert s1 == s2 != s3


def test_circuit_breaker_and_prometheus_metrics() -> None:
    cb = CircuitBreaker(threshold=2, cooldown=10.0)
    cb.record_failure(0.0)
    cb.record_failure(1.0)
    assert cb.state == "OPEN"
    assert cb.allow(5.0) is False
    assert cb.allow(12.0) is True
    cb.record_success()
    assert cb.state == "CLOSED"

    prom = record_metric_sample("acme", "answered")
    assert 'rag_requests_total{outcome="answered",tenant_id="acme"} 1.0' in prom
