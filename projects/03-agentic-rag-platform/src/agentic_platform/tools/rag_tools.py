from __future__ import annotations

from langchain_core.tools import tool


KB_STORE = {
    "acme:refund": "Enterprise refunds are approved within 14 days if token usage is below 1M tokens.",
    "acme:leave": "បុគ្គលិកពេញម៉ោងទទួលបានថ្ងៃឈប់សម្រាកប្រចាំឆ្នាំ ១៨ ថ្ងៃ។",
    "globex:secret": "Confidential Globex merger terms.",
}


@tool
def search_knowledge_base(query: str, tenant_id: str) -> str:
    """Search tenant-scoped bilingual policies and return supporting evidence."""
    ql = query.lower()
    if tenant_id == "acme":
        if "refund" in ql or "money" in ql or "សងប្រាក់" in ql:
            return KB_STORE["acme:refund"]
        if "leave" in ql or "ឈប់សម្រាក" in ql:
            return KB_STORE["acme:leave"]
    return ""


@tool
def query_order_metrics(quarter: str, tenant_id: str) -> str:
    """Return read-only tenant sales metrics for analytical queries."""
    if tenant_id != "acme":
        return "0"
    return f"Tenant {tenant_id} metrics for {quarter}: 420 active subscriptions."
