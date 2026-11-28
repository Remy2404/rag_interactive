import assert from "node:assert/strict";
import test from "node:test";
import { ChatAskSchema, ChatResponseSchema, KBActionRoleGuard } from "../src/lib/schemas";

test("Project 2 Zod contracts and RBAC role guards", () => {
  assert.throws(() => ChatAskSchema.parse({ query: " " }));
  assert.equal(ChatAskSchema.parse({ query: "  ឈប់សម្រាក  " }).query, "ឈប់សម្រាក");

  const ok = ChatResponseSchema.parse({
    message_id: "m1",
    answer: "១៨ ថ្ងៃ",
    abstained: false,
    citations: [{ chunk_id: "hr-1::v1::c0", text: "...", dense_score: 0.9, rrf_score: 0.03 }],
  });
  assert.equal(ok.citations.length, 1);

  assert.equal(KBActionRoleGuard.canPublish("editor"), false);
  assert.equal(KBActionRoleGuard.canPublish("admin"), true);
});
