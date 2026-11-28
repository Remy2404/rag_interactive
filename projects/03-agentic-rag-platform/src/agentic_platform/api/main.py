from __future__ import annotations

from fastapi import Depends, FastAPI, Header, HTTPException, Response
from langgraph.types import Command
from opentelemetry import trace
from opentelemetry.sdk.trace import TracerProvider
from prometheus_client import CollectorRegistry, Counter, generate_latest
from pydantic import BaseModel, Field
from agentic_platform.graph.workflow import build_agentic_platform_graph


class AuthContext(BaseModel):
    user_id: str
    tenant_id: str
    role: str


class AgentRunIn(BaseModel):
    thread_id: str = Field(min_length=1)
    query: str = Field(min_length=1, max_length=1500)


class AgentResumeIn(BaseModel):
    thread_id: str = Field(min_length=1)
    approve: bool


def verify_auth(authorization: str | None = Header(default=None)) -> AuthContext:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing bearer token")
    parts = authorization.removeprefix("Bearer ").strip().split(":")
    if len(parts) != 3 or parts[2] not in {"viewer", "editor", "admin"}:
        raise HTTPException(status_code=403, detail="Invalid credentials")
    return AuthContext(user_id=parts[0], tenant_id=parts[1], role=parts[2])


def create_app() -> FastAPI:
    app = FastAPI(title="Agentic RAG Platform API")
    graph = build_agentic_platform_graph()
    thread_owners: dict[str, str] = {}  # thread_id -> tenant_id isolation guard

    reg = CollectorRegistry()
    runs_counter = Counter("agent_runs_total", "Total agent runs", ["tenant_id", "status"], registry=reg)
    tracer = TracerProvider().get_tracer("agentic.platform")

    @app.get("/metrics")
    def metrics() -> Response:
        return Response(content=generate_latest(reg), media_type="text/plain")

    @app.post("/api/v1/agent/run")
    def run_agent(payload: AgentRunIn, auth: AuthContext = Depends(verify_auth)) -> dict:
        if payload.thread_id in thread_owners and thread_owners[payload.thread_id] != auth.tenant_id:
            raise HTTPException(status_code=403, detail="Cross-tenant thread access denied")
        thread_owners[payload.thread_id] = auth.tenant_id

        with tracer.start_as_current_span("agent.run") as span:
            span.set_attribute("tenant.id", auth.tenant_id)
            out = graph.invoke(
                {
                    "tenant_id": auth.tenant_id,
                    "user_id": auth.user_id,
                    "query": payload.query,
                    "route": "kb_rag",
                    "context": "",
                    "retries": 0,
                    "max_rewrites": 1,
                    "approved": False,
                    "answer": "",
                },
                config={"configurable": {"thread_id": payload.thread_id}},
            )
            trace_id = format(span.get_span_context().trace_id, "032x")

        if "__interrupt__" in out:
            runs_counter.labels(tenant_id=auth.tenant_id, status="awaiting_approval").inc()
            return {"status": "awaiting_approval", "trace_id": trace_id, "interrupt": str(out["__interrupt__"][0].value)}

        runs_counter.labels(tenant_id=auth.tenant_id, status="completed").inc()
        return {"status": "completed", "trace_id": trace_id, "route": out["route"], "answer": out["answer"]}

    @app.post("/api/v1/agent/resume")
    def resume_agent(payload: AgentResumeIn, auth: AuthContext = Depends(verify_auth)) -> dict:
        if auth.role != "admin":
            raise HTTPException(status_code=403, detail="Admin approval required to resume HITL workflow")
        if thread_owners.get(payload.thread_id) != auth.tenant_id:
            raise HTTPException(status_code=403, detail="Thread not found for tenant")

        out = graph.invoke(Command(resume=payload.approve), config={"configurable": {"thread_id": payload.thread_id}})
        runs_counter.labels(tenant_id=auth.tenant_id, status="resumed").inc()
        return {"status": "completed", "answer": out["answer"]}

    return app
