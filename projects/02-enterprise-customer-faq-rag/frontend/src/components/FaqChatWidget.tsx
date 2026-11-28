"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { ChatAskSchema, ChatResponseSchema, type ChatAskInput, type ChatResponseDTO } from "../lib/schemas";

export function FaqChatWidget({ sessionId }: { sessionId: string }) {
  const [latest, setLatest] = useState<ChatResponseDTO | null>(null);
  const form = useForm<ChatAskInput>({
    resolver: zodResolver(ChatAskSchema),
    defaultValues: { query: "" },
  });

  const askMutation = useMutation({
    mutationFn: async (input: ChatAskInput) => {
      const res = await fetch("/api/v1/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ session_id: sessionId, query: input.query }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return ChatResponseSchema.parse(await res.json());
    },
    onSuccess: (data) => setLatest(data),
  });

  return (
    <section aria-live="polite" className="space-y-4 rounded-xl border border-border bg-card p-5">
      <form onSubmit={form.handleSubmit((vals) => askMutation.mutate(vals))} className="flex gap-2">
        <input
          {...form.register("query")}
          placeholder="សួរសំណួរអំពី FAQ ក្រុមហ៊ុន..."
          className="flex-1 rounded-md border border-border bg-background px-3 py-2 text-sm"
        />
        <button type="submit" disabled={askMutation.isPending} className="rounded-md bg-primary px-4 py-2 text-sm text-primary-foreground">
          {askMutation.isPending ? "កំពុងស្វែងរក..." : "សួរ"}
        </button>
      </form>
      {askMutation.isError && (
        <div className="flex items-center justify-between rounded-md border border-destructive/40 p-3 text-sm text-destructive">
          <span>មានបញ្ហាក្នុងការទាក់ទងម៉ាស៊ីនមេ។</span>
          <button type="button" onClick={() => askMutation.mutate(form.getValues())}>ព្យាយាមម្តងទៀត</button>
        </div>
      )}
      {!askMutation.isPending && !askMutation.isError && !latest && (
        <p className="text-sm text-muted-foreground">សូមវាយបញ្ចូលសំណួរដើម្បីចាប់ផ្តើម។</p>
      )}
      {latest && (
        <div className="space-y-2 text-sm leading-[1.75]">
          <p>{latest.answer}</p>
          <div className="flex flex-wrap gap-2">
            {latest.citations.map((c) => (
              <span key={c.chunk_id} className="rounded-full border border-border px-2.5 py-0.5 text-xs">
                {c.chunk_id} ({c.dense_score.toFixed(2)})
              </span>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
