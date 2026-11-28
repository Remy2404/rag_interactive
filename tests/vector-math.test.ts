import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  cosineSimilarity,
  dotProduct,
  euclideanDistance,
  magnitude,
  normalizeVector,
  projectVector2,
} from "../lib/learning/vector-math";

describe("vector-math", () => {
  it("computes cosine similarity = 1 for parallel positive vectors regardless of magnitude", () => {
    const res = cosineSimilarity([1, 2], [3, 6]);
    assert.equal(res.isZeroVector, false);
    assert.ok(Math.abs(res.similarity - 1) < 1e-9);
    assert.ok(res.angleDeg !== null && Math.abs(res.angleDeg) < 1e-6);
  });

  it("computes cosine similarity = 0 and 90 deg for orthogonal vectors", () => {
    const res = cosineSimilarity([3, 0], [0, 5]);
    assert.equal(res.isZeroVector, false);
    assert.ok(Math.abs(res.similarity) < 1e-9);
    assert.ok(res.angleDeg !== null && Math.abs(res.angleDeg - 90) < 1e-6);
  });

  it("computes cosine similarity = -1 and 180 deg for opposite vectors", () => {
    const res = cosineSimilarity([2, -1], [-4, 2]);
    assert.equal(res.isZeroVector, false);
    assert.ok(Math.abs(res.similarity + 1) < 1e-9);
    assert.ok(res.angleDeg !== null && Math.abs(res.angleDeg - 180) < 1e-6);
  });

  it("handles zero-vector edge case safely without NaN or division by zero", () => {
    const res = cosineSimilarity([0, 0], [3, 4]);
    assert.equal(res.isZeroVector, true);
    assert.equal(res.similarity, 0);
    assert.equal(res.angleDeg, null);

    const norm = normalizeVector([0, 0, 0]);
    assert.equal(norm.isZero, true);
    assert.deepEqual(norm.vector, [0, 0, 0]);
  });

  it("throws on dimension mismatch or non-finite values", () => {
    assert.throws(() => dotProduct([1, 2], [1, 2, 3]), /Dimension mismatch/);
    assert.throws(() => magnitude([1, Number.NaN]), /non-finite/);
    assert.throws(() => cosineSimilarity([], []), /cannot be empty/);
  });

  it("computes euclidean distance, normalization, and 2D projection accurately", () => {
    assert.ok(Math.abs(euclideanDistance([0, 0], [3, 4]) - 5) < 1e-9);
    const norm = normalizeVector([3, 4]);
    assert.equal(norm.isZero, false);
    assert.ok(Math.abs(norm.magnitude - 5) < 1e-9);
    assert.ok(Math.abs(norm.vector[0] - 0.6) < 1e-9);
    assert.ok(Math.abs(norm.vector[1] - 0.8) < 1e-9);

    const proj = projectVector2([3, 4], [2, 0]);
    assert.deepEqual(proj, [3, 0]);
    assert.deepEqual(projectVector2([3, 4], [0, 0]), [0, 0]);
  });
});
