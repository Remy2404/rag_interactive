export type Vector2 = readonly [number, number];
export type Vector = readonly number[];

export interface CosineAnalysis {
  similarity: number;
  dot: number;
  normA: number;
  normB: number;
  angleDeg: number | null;
  isZeroVector: boolean;
}

export interface NormalizedResult {
  vector: number[];
  magnitude: number;
  isZero: boolean;
}

const EPSILON = 1e-12;

function assertFiniteVector(v: Vector, label: string): void {
  if (v.length === 0) {
    throw new Error(`${label} cannot be empty.`);
  }
  for (let i = 0; i < v.length; i++) {
    if (!Number.isFinite(v[i])) {
      throw new Error(`${label} contains non-finite value at index ${i}.`);
    }
  }
}

export function assertSameDimensions(a: Vector, b: Vector): void {
  assertFiniteVector(a, "Vector A");
  assertFiniteVector(b, "Vector B");
  if (a.length !== b.length) {
    throw new Error(
      `Dimension mismatch: Vector A has length ${a.length}, Vector B has length ${b.length}.`
    );
  }
}

export function dotProduct(a: Vector, b: Vector): number {
  assertSameDimensions(a, b);
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    sum += a[i] * b[i];
  }
  return sum;
}

export function magnitude(v: Vector): number {
  assertFiniteVector(v, "Vector");
  let sumSquares = 0;
  for (let i = 0; i < v.length; i++) {
    sumSquares += v[i] * v[i];
  }
  return Math.sqrt(sumSquares);
}

export function normalizeVector(v: Vector): NormalizedResult {
  const norm = magnitude(v);
  if (norm < EPSILON) {
    return {
      vector: v.map(() => 0),
      magnitude: 0,
      isZero: true,
    };
  }
  return {
    vector: v.map((value) => value / norm),
    magnitude: norm,
    isZero: false,
  };
}

export function clampUnit(value: number): number {
  if (value > 1) return 1;
  if (value < -1) return -1;
  return value;
}

export function cosineSimilarity(a: Vector, b: Vector): CosineAnalysis {
  assertSameDimensions(a, b);
  const dot = dotProduct(a, b);
  const normA = magnitude(a);
  const normB = magnitude(b);

  if (normA < EPSILON || normB < EPSILON) {
    return {
      similarity: 0,
      dot,
      normA,
      normB,
      angleDeg: null,
      isZeroVector: true,
    };
  }

  const rawSimilarity = dot / (normA * normB);
  let similarity = clampUnit(rawSimilarity);
  if (Math.abs(similarity - 1) < EPSILON) similarity = 1;
  if (Math.abs(similarity + 1) < EPSILON) similarity = -1;
  const angleDeg = (Math.acos(similarity) * 180) / Math.PI;

  return {
    similarity,
    dot,
    normA,
    normB,
    angleDeg,
    isZeroVector: false,
  };
}

export function euclideanDistance(a: Vector, b: Vector): number {
  assertSameDimensions(a, b);
  let sumSquares = 0;
  for (let i = 0; i < a.length; i++) {
    const diff = a[i] - b[i];
    sumSquares += diff * diff;
  }
  return Math.sqrt(sumSquares);
}

export function projectVector2(a: Vector2, onto: Vector2): Vector2 {
  const denom = onto[0] * onto[0] + onto[1] * onto[1];
  if (denom < EPSILON) {
    return [0, 0];
  }
  const scale = (a[0] * onto[0] + a[1] * onto[1]) / denom;
  return [onto[0] * scale, onto[1] * scale];
}

export function formatNumber(value: number, decimals = 3): string {
  if (!Number.isFinite(value)) return "0";
  const rounded = Number(value.toFixed(decimals));
  return Object.is(rounded, -0) ? "0" : rounded.toFixed(decimals);
}
