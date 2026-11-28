"use client";

import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { KBActionRoleGuard } from "../lib/schemas";

interface AnalyticsSummary {
  total_queries: number;
  abstentions: number;
  thumbs_down: number;
  audit_events: number;
}

export function AdminKBConsole({ tenantId, role }: { tenantId: string; role: "viewer" | "editor" | "admin" }) {
  const qc = useQueryClient();
  const analytics = useQuery<AnalyticsSummary>({
    queryKey: ["faq-analytics", tenantId],
    queryFn: async () => {
      const r = await fetch("/api/v1/analytics", { credentials: "include" });
      if (!r.ok) throw new Error("Analytics fetch failed");
      return r.json();
    },
    enabled: KBActionRoleGuard.canUploadDraft(role),
  });

  const publishMutation = useMutation({
    mutationFn: async (args: { itemId: string; versionId: string }) => {
      const r = await fetch(`/api/v1/kb/${args.itemId}/publish/${args.versionId}`, {
        method: "POST",
        credentials: "include",
      });
      if (!r.ok) throw new Error("Publish denied");
    },
    onSuccess: () => void qc.invalidateQueries({ queryKey: ["faq-analytics", tenantId] }),
  });

  if (!KBActionRoleGuard.canUploadDraft(role)) {
    return <p className="text-sm text-muted-foreground">Editor or Admin role required.</p>;
  }

  return (
    <section className="space-y-4 rounded-xl border border-border bg-card p-5">
      <h2 className="text-base font-semibold">Knowledge Base & Analytics ({tenantId})</h2>
      {analytics.isLoading && <p className="text-sm text-muted-foreground">Loading metrics...</p>}
      {analytics.isError && <button type="button" onClick={() => void analytics.refetch()}>Retry</button>}
      {analytics.data && (
        <div className="grid grid-cols-4 gap-3 text-sm">
          <div>Queries: {analytics.data.total_queries}</div>
          <div>Abstentions: {analytics.data.abstentions}</div>
          <div>Thumbs Down: {analytics.data.thumbs_down}</div>
          <div>Audits: {analytics.data.audit_events}</div>
        </div>
      )}
      {KBActionRoleGuard.canPublish(role) && (
        <button
          type="button"
          onClick={() => publishMutation.mutate({ itemId: "hr-1", versionId: "v1" })}
          className="rounded-md bg-primary px-3 py-1.5 text-xs text-primary-foreground"
        >
          Publish Draft Version
        </button>
      )}
    </section>
  );
}
