import { z } from "zod";

export const ChatAskSchema = z.object({
  query: z.string().trim().min(2, "Please enter at least 2 characters").max(1500),
});
export type ChatAskInput = z.infer<typeof ChatAskSchema>;

export const CitationSchema = z.object({
  chunk_id: z.string(),
  text: z.string(),
  dense_score: z.number(),
  rrf_score: z.number(),
});

export const ChatResponseSchema = z.object({
  message_id: z.string(),
  answer: z.string(),
  abstained: z.boolean(),
  citations: z.array(CitationSchema),
});
export type ChatResponseDTO = z.infer<typeof ChatResponseSchema>;

export const KBActionRoleGuard = {
  canUploadDraft: (role: "viewer" | "editor" | "admin") => role === "editor" || role === "admin",
  canPublish: (role: "viewer" | "editor" | "admin") => role === "admin",
};
