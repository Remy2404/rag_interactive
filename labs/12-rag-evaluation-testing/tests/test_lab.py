from solution import ci_regression_gate, cohens_kappa, mrr_at_k, ndcg_at_k, recall_at_k


def test_retrieval_metrics_and_kappa() -> None:
    assert recall_at_k(["d2", "d2", "d5"], {"d2", "d5", "d9"}, k=3) == round(2 / 3, 4)
    assert mrr_at_k(["x", "d2", "d5"], {"d2", "d5"}, k=4) == 0.5
    assert abs(ndcg_at_k(["d2", "d3", "d1"], {"d1": 3, "d2": 2}, k=3) - 0.7309) < 0.002
    assert cohens_kappa([1] * 9 + [0], [1] * 10) == 0.0


def test_ci_gate_hard_blocks_acl_leak_and_drops() -> None:
    assert ci_regression_gate([0.9] * 8, [0.9] * 8, acl_leaks=1) is False
    assert ci_regression_gate([0.9] * 8, [0.5] * 8, acl_leaks=0) is False
    assert ci_regression_gate([0.9] * 8, [0.89] * 8, acl_leaks=0) is True
