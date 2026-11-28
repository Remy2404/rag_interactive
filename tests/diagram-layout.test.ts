import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import ts from "typescript";
import {
  computeDiagramLayout,
  type DiagramEdgeSpec,
  type DiagramNodeSpec,
  type DiagramZoneSpec,
} from "../lib/learning/diagram-layout";

function collectMdxFiles(dir: string): string[] {
  const out: string[] = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...collectMdxFiles(full));
    else if (entry.name.endsWith(".mdx")) out.push(full);
  }
  return out.sort();
}

function evalLiteralNode(expr: ts.Expression): unknown {
  if (ts.isStringLiteral(expr) || ts.isNoSubstitutionTemplateLiteral(expr)) {
    return expr.text;
  }
  if (ts.isNumericLiteral(expr)) return Number(expr.text);
  if (ts.isPrefixUnaryExpression(expr) && expr.operator === ts.SyntaxKind.MinusToken && ts.isNumericLiteral(expr.operand)) {
    return -Number(expr.operand.text);
  }
  if (expr.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (expr.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(expr)) return expr.elements.map(evalLiteralNode);
  if (ts.isObjectLiteralExpression(expr)) {
    const obj: Record<string, unknown> = {};
    for (const prop of expr.properties) {
      if (ts.isPropertyAssignment(prop)) {
        const key = ts.isIdentifier(prop.name) || ts.isStringLiteral(prop.name) ? prop.name.text : "";
        if (key) obj[key] = evalLiteralNode(prop.initializer);
      }
    }
    return obj;
  }
  return undefined;
}

function extractPropArray<T>(block: string, propName: string): T[] {
  const re = new RegExp(`\\b${propName}=\\{([\\s\\S]*?)\\}\\s*(?:\\n\\s*[a-zA-Z_]+=|\\/>)`);
  const match = block.match(re);
  if (!match) return [];
  const sf = ts.createSourceFile("prop.ts", `const x = ${match[1]};`, ts.ScriptTarget.Latest, true);
  const stmt = sf.statements[0];
  if (ts.isVariableStatement(stmt)) {
    const init = stmt.declarationList.declarations[0]?.initializer;
    if (init && ts.isArrayLiteralExpression(init)) {
      return evalLiteralNode(init) as T[];
    }
  }
  return [];
}

describe("diagram-layout (/diagram-design engine)", () => {
  it("normalizes legacy 760px linear coordinates onto a 4px grid without overlaps", () => {
    const nodes: DiagramNodeSpec[] = [
      { id: "a", label: "Query", x: 16, y: 80, role: "query" },
      { id: "b", label: "Process", x: 204, y: 80, role: "process" },
      { id: "c", label: "Store", x: 392, y: 80, role: "data" },
      { id: "d", label: "Output", x: 580, y: 80, role: "output" },
    ];
    const edges: DiagramEdgeSpec[] = [
      { from: "a", to: "b", label: "tokenize" },
      { from: "b", to: "c", label: "vector q" },
      { from: "c", to: "d", label: "top-k" },
    ];

    const layout = computeDiagramLayout(nodes, edges);
    assert.equal(layout.viewBoxWidth % 4, 0);
    assert.equal(layout.viewBoxHeight % 4, 0);
    assert.equal(layout.focalCount, 1);

    for (const n of layout.nodes) {
      assert.equal(n.x % 4, 0);
      assert.equal(n.y % 4, 0);
      assert.equal(n.width % 4, 0);
      assert.equal(n.height % 4, 0);
      assert.ok(n.x + n.width <= layout.viewBoxWidth);
    }

    for (const e of layout.edges) {
      assert.equal(e.hasDiagonalViolation, false);
      const mask = e.maskRect;
      assert.ok(mask, `Expected maskRect on labeled edge ${e.id}`);
      // Mask must never overlap any node bounding box
      for (const n of layout.nodes) {
        const overlaps: boolean = !(
          mask.x + mask.width <= n.x ||
          n.x + n.width <= mask.x ||
          mask.y + mask.height <= n.y ||
          n.y + n.height <= mask.y
        );
        assert.equal(overlaps, false, `Mask for ${e.id} overlapped node ${n.id}`);
      }
    }
  });

  it("fans multiple outgoing edges on distinct ports and emits orthogonal r=8 elbows", () => {
    const nodes: DiagramNodeSpec[] = [
      { id: "q", label: "User Query", x: 48, y: 120, treatment: "input" },
      { id: "dense", label: "Dense HNSW", x: 320, y: 48, treatment: "focal" },
      { id: "bm25", label: "Lexical BM25", x: 320, y: 192, treatment: "store" },
      { id: "rrf", label: "RRF Fusion", x: 600, y: 120, treatment: "focal" },
    ];
    const edges: DiagramEdgeSpec[] = [
      { from: "q", to: "dense", label: "embed" },
      { from: "q", to: "bm25", label: "fts" },
      { from: "dense", to: "rrf", label: "list A" },
      { from: "bm25", to: "rrf", label: "list B" },
    ];

    const layout = computeDiagramLayout(nodes, edges);
    const fromQ = layout.edges.filter((e) => e.from === "q");
    assert.equal(fromQ.length, 2);
    assert.notEqual(fromQ[0].startPoint.y, fromQ[1].startPoint.y);
    assert.ok(Math.abs(fromQ[0].startPoint.y - fromQ[1].startPoint.y) >= 12);

    for (const e of layout.edges) {
      assert.equal(e.hasDiagonalViolation, false);
      assert.ok(e.path.includes(" Q "), `Expected orthogonal rounded Q elbow in ${e.path}`);
    }
  });

  it("routes feedback loops cleanly outside nodes and caps focal nodes at 2", () => {
    const nodes: DiagramNodeSpec[] = [
      { id: "n1", label: "Retrieve", x: 48, y: 56, treatment: "focal" },
      { id: "n2", label: "Grade", x: 312, y: 56, treatment: "focal" },
      { id: "n3", label: "Generate", x: 576, y: 56, treatment: "focal" },
    ];
    const edges: DiagramEdgeSpec[] = [
      { from: "n1", to: "n2", label: "docs" },
      { from: "n2", to: "n3", label: "pass" },
      { from: "n2", to: "n1", label: "retry query", kind: "loop" },
    ];

    const layout = computeDiagramLayout(nodes, edges);
    assert.equal(layout.focalCount, 2, "Must enforce <= 2 focal nodes per diagram");
    const loop = layout.edges.find((e) => e.from === "n2" && e.to === "n1");
    assert.ok(loop);
    assert.equal(loop!.hasDiagonalViolation, false);
    assert.equal(loop!.dashed, true);
    assert.ok(loop!.path.includes(" Q "));
  });

  it("validates every StepDiagram across all content/docs/**/*.mdx against /diagram-design rules", () => {
    const docsDir = path.resolve(process.cwd(), "content/docs");
    const mdxFiles = collectMdxFiles(docsDir);
    let diagramCount = 0;

    for (const file of mdxFiles) {
      const content = fs.readFileSync(file, "utf8");
      const matches = [...content.matchAll(/<StepDiagram\b([\s\S]*?)\/>/g)];
      for (const m of matches) {
        diagramCount += 1;
        const block = m[1];
        const nodes = extractPropArray<DiagramNodeSpec>(block, "nodes");
        const edges = extractPropArray<DiagramEdgeSpec>(block, "edges");
        const zones = extractPropArray<DiagramZoneSpec>(block, "zones");

        assert.ok(nodes.length >= 3 && nodes.length <= 9, `${file}: node budget violated (${nodes.length})`);
        assert.ok(edges.length >= 2 && edges.length <= 12, `${file}: edge budget violated (${edges.length})`);

        const layout = computeDiagramLayout(nodes, edges, zones);
        assert.equal(layout.viewBoxWidth % 4, 0, `${file}: viewBoxWidth not divisible by 4`);
        assert.equal(layout.viewBoxHeight % 4, 0, `${file}: viewBoxHeight not divisible by 4`);
        assert.ok(layout.focalCount <= 2, `${file}: focalCount exceeded 2`);

        for (const n of layout.nodes) {
          assert.equal(n.x % 4, 0, `${file}: node ${n.id}.x not on 4px grid`);
          assert.equal(n.y % 4, 0, `${file}: node ${n.id}.y not on 4px grid`);
          assert.ok(n.x + n.width <= layout.viewBoxWidth, `${file}: node ${n.id} clipped right`);
        }

        for (const e of layout.edges) {
          assert.equal(e.hasDiagonalViolation, false, `${file}: diagonal connector on edge ${e.id}`);
          if (e.label) {
            assert.ok(
              e.label.length <= 14,
              `${file}: edge label "${e.label}" exceeds 14 chars (${e.label.length})`
            );
          }
          if (e.maskRect) {
            const mr = e.maskRect;
            for (const n of layout.nodes) {
              const overlaps: boolean = !(
                mr.x + mr.width <= n.x ||
                n.x + n.width <= mr.x ||
                mr.y + mr.height <= n.y ||
                n.y + n.height <= mr.y
              );
              assert.equal(overlaps, false, `${file}: mask on edge ${e.id} overlaps node ${n.id}`);
            }
          }
        }
      }
    }

    assert.ok(diagramCount >= 67, `Expected >= 67 StepDiagrams, got ${diagramCount}`);
  });
});
