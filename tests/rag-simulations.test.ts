import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EMBEDDING_TOY_POINTS,
  simulateChunking,
  simulateTokenization,
  simulateVectorSearch,
} from "../lib/learning/rag-simulations";

describe("rag-simulations", () => {
  it("handles empty tokenization safely", () => {
    assert.deepEqual(simulateTokenization("", "subword"), []);
    assert.deepEqual(simulateTokenization("   ", "word"), []);
  });

  it("tokenizes mixed Khmer and English deterministically", () => {
    const tokens = simulateTokenization("RAG ស្វែងរក vector", "word");
    assert.equal(tokens.length, 3);
    assert.equal(tokens[0].text, "RAG");
    assert.equal(tokens[1].text, "ស្វែងរក");
    assert.ok(tokens[1].byteLength > tokens[0].byteLength);
  });

  it("creates overlapping fixed chunks and clamps excessive overlap safely", () => {
    const text = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    const chunks = simulateChunking(text, 20, 19, "fixed");
    assert.ok(chunks.length >= 2);
    assert.ok(chunks[1].overlapChars <= 15);
    assert.deepEqual(simulateChunking("   ", 50, 10, "fixed"), []);
  });

  it("ranks cosine vs dot product differently on unnormalized vectors", () => {
    const corpus = [
      {
        id: "short-aligned",
        title: "Short Aligned",
        snippet: "Exact direction match",
        vector: [1, 0],
      },
      {
        id: "long-skewed",
        title: "Long Skewed",
        snippet: "Huge norm but angled",
        vector: [10, 10],
      },
    ];
    const query = [1, 0];
    const cosineTop = simulateVectorSearch(query, corpus, "cosine", 2);
    const dotTop = simulateVectorSearch(query, corpus, "dot", 2);
    assert.equal(cosineTop[0].doc.id, "short-aligned");
    assert.equal(dotTop[0].doc.id, "long-skewed");
    assert.ok(EMBEDDING_TOY_POINTS.length >= 6);
  });
});
