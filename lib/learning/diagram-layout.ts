export type DiagramTreatment =
  | "focal"
  | "backend"
  | "store"
  | "external"
  | "input"
  | "optional"
  | "security";

export type DiagramShape = "rect" | "oval" | "diamond";
export type DiagramEdgeKind = "primary" | "default" | "link" | "dashed" | "loop";
export type LegacyNodeRole = "query" | "process" | "data" | "output";
export type PortSide = "left" | "right" | "top" | "bottom";

export interface DiagramNodeSpec {
  id: string;
  label: string;
  sublabel?: string;
  subtitle?: string;
  x: number;
  y: number;
  width?: number;
  height?: number;
  role?: LegacyNodeRole;
  treatment?: DiagramTreatment;
  shape?: DiagramShape;
  tag?: string;
  focal?: boolean;
}

export interface DiagramEdgeSpec {
  id?: string;
  from: string;
  to: string;
  label?: string;
  kind?: DiagramEdgeKind;
  dashed?: boolean;
  fromSide?: PortSide;
  toSide?: PortSide;
}

export interface DiagramZoneSpec {
  id: string;
  label: string;
  nodeIds: readonly string[];
}

export interface NormalizedNode extends DiagramNodeSpec {
  width: number;
  height: number;
  treatment: DiagramTreatment;
  shape: DiagramShape;
  tag: string;
  displaySublabel?: string;
  labelLines: readonly string[];
}

export interface Point {
  x: number;
  y: number;
}

export interface RectBounds {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface RoutedEdge {
  id: string;
  from: string;
  to: string;
  label?: string;
  displayLabel?: string;
  kind: DiagramEdgeKind;
  dashed: boolean;
  path: string;
  fromSide: PortSide;
  toSide: PortSide;
  startPoint: Point;
  endPoint: Point;
  labelX: number;
  labelY: number;
  maskRect?: RectBounds;
  hasDiagonalViolation: boolean;
}

export interface ComputedZone extends RectBounds {
  id: string;
  label: string;
  labelRect: RectBounds;
}

export interface ComputedDiagramLayout {
  nodes: readonly NormalizedNode[];
  edges: readonly RoutedEdge[];
  zones: readonly ComputedZone[];
  viewBoxWidth: number;
  viewBoxHeight: number;
  legendY: number;
  focalCount: number;
}

const DEFAULT_NODE_W = 160;
const DEFAULT_NODE_H = 72;
const CANVAS_PAD_X = 48;
const CANVAS_PAD_TOP = 40;
const LEGEND_HEIGHT = 60;
const ELBOW_R = 8;
const PORT_MARGIN = 12;

export function snap4(value: number): number {
  return Math.round(value / 4) * 4;
}

export function ceil4(value: number): number {
  return Math.ceil(value / 4) * 4;
}

export function resolveTreatment(
  node: DiagramNodeSpec,
  focalAssigned: { count: number }
): DiagramTreatment {
  const requested: DiagramTreatment =
    node.treatment ??
    (node.focal ? "focal" : undefined) ??
    mapLegacyRoleToTreatment(node.role);

  if (requested === "focal") {
    if (focalAssigned.count < 2) {
      focalAssigned.count += 1;
      return "focal";
    }
    return "backend";
  }
  return requested;
}

function mapLegacyRoleToTreatment(role?: LegacyNodeRole): DiagramTreatment {
  switch (role) {
    case "query":
      return "input";
    case "data":
      return "store";
    case "output":
      return "backend";
    case "process":
    default:
      return "backend";
  }
}

function defaultTagFor(treatment: DiagramTreatment, role?: LegacyNodeRole): string {
  switch (treatment) {
    case "focal":
      return "CORE";
    case "input":
      return "INPUT";
    case "store":
      return "STORE";
    case "external":
      return "EXT";
    case "optional":
      return "OPT";
    case "security":
      return "GATE";
    case "backend":
    default:
      return role === "output" ? "OUT" : "PROC";
  }
}

export function wrapNodeLabel(label: string, maxCharsPerLine = 19): readonly string[] {
  const trimmed = label.trim();
  if (trimmed.length <= maxCharsPerLine) return [trimmed];

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = "";
  for (const word of words) {
    if (!current) {
      current = word;
    } else if (current.length + 1 + word.length <= maxCharsPerLine) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  if (lines.length <= 2) return lines;
  return [lines[0], `${lines.slice(1).join(" ").slice(0, maxCharsPerLine - 1)}…`];
}

function rectsIntersect(a: RectBounds, b: RectBounds, pad = 2): boolean {
  return !(
    a.x + a.width + pad <= b.x ||
    b.x + b.width + pad <= a.x ||
    a.y + a.height + pad <= b.y ||
    b.y + b.height + pad <= a.y
  );
}

function isLegacy760Linear(nodes: readonly DiagramNodeSpec[]): boolean {
  if (nodes.length !== 4) return false;
  const xs = nodes.map((n) => n.x);
  return xs[0] === 16 && xs[1] === 204 && xs[2] === 392 && xs[3] === 580;
}

function normalizeNodeGeometry(rawNodes: readonly DiagramNodeSpec[]): NormalizedNode[] {
  const legacyLinear = isLegacy760Linear(rawNodes);
  const focalCounter = { count: 0 };

  // Pre-assign focal if author didn't specify any focal node explicitly:
  // promote the primary "process" or final synthesis node only if <=1 explicit focal exists.
  const hasExplicitFocal = rawNodes.some(
    (n) => n.treatment === "focal" || n.focal === true
  );

  return rawNodes.map((node, idx) => {
    let x = node.x;
    let y = node.y;

    if (legacyLinear) {
      // Map legacy [16, 204, 392, 580] to clean 4px grid with >= 96px gaps: [48, 304, 560, 816]
      x = 48 + idx * 256;
      y = 56;
    } else {
      // Scale wide >920px raw coordinates softly or keep 4px-grid aligned
      x = snap4(x);
      y = snap4(y);
    }

    const width = snap4(node.width ?? DEFAULT_NODE_W);
    const labelLines = wrapNodeLabel(node.label, Math.max(16, Math.floor((width - 20) / 7.2)));
    const baseHeight = node.height ?? (labelLines.length > 1 ? 76 : DEFAULT_NODE_H);
    const height = snap4(baseHeight);

    let candidateNode = node;
    if (!hasExplicitFocal && node.role === "process" && focalCounter.count === 0) {
      candidateNode = { ...node, treatment: "focal" };
    }

    const treatment = resolveTreatment(candidateNode, focalCounter);
    const shape: DiagramShape = node.shape ?? "rect";
    const tag = (node.tag ?? defaultTagFor(treatment, node.role)).toUpperCase().slice(0, 8);
    const displaySublabel = node.sublabel ?? node.subtitle;

    return {
      ...node,
      x,
      y,
      width,
      height,
      treatment,
      shape,
      tag,
      displaySublabel,
      labelLines,
    };
  });
}

function chooseSides(
  from: NormalizedNode,
  to: NormalizedNode,
  edge: DiagramEdgeSpec
): { fromSide: PortSide; toSide: PortSide } {
  if (edge.fromSide && edge.toSide) {
    return { fromSide: edge.fromSide, toSide: edge.toSide };
  }

  const fromCx = from.x + from.width / 2;
  const fromCy = from.y + from.height / 2;
  const toCx = to.x + to.width / 2;
  const toCy = to.y + to.height / 2;
  const dx = toCx - fromCx;
  const dy = toCy - fromCy;

  // Same-node self loop
  if (from.id === to.id) {
    return { fromSide: "top", toSide: "top" };
  }

  // Strongly vertical alignment (stacked rows / fork-join branches)
  if (Math.abs(dx) < Math.max(from.width, to.width) * 0.7 && Math.abs(dy) >= 64) {
    return dy > 0
      ? { fromSide: edge.fromSide ?? "bottom", toSide: edge.toSide ?? "top" }
      : { fromSide: edge.fromSide ?? "top", toSide: edge.toSide ?? "bottom" };
  }

  // Forward flow (left -> right)
  if (dx >= 24) {
    return { fromSide: edge.fromSide ?? "right", toSide: edge.toSide ?? "left" };
  }

  // Backward / feedback loop (right -> left)
  return {
    fromSide: edge.fromSide ?? "bottom",
    toSide: edge.toSide ?? "bottom",
  };
}

function portAxisRange(node: NormalizedNode, side: PortSide): { start: number; len: number; fixed: number } {
  if (side === "left" || side === "right") {
    const start = node.y + PORT_MARGIN;
    const len = Math.max(16, node.height - PORT_MARGIN * 2);
    const fixed = side === "left" ? node.x : node.x + node.width;
    return { start, len, fixed };
  }
  const start = node.x + PORT_MARGIN;
  const len = Math.max(16, node.width - PORT_MARGIN * 2);
  const fixed = side === "top" ? node.y : node.y + node.height;
  return { start, len, fixed };
}

function buildRoundedOrthogonalPath(pts: readonly Point[], radius = ELBOW_R): string {
  if (pts.length < 2) return "";
  // Remove redundant collinear intermediate points
  const clean: Point[] = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const prev = clean[clean.length - 1];
    const curr = pts[i];
    if (Math.abs(prev.x - curr.x) < 0.5 && Math.abs(prev.y - curr.y) < 0.5) continue;
    if (clean.length >= 2) {
      const pp = clean[clean.length - 2];
      const sameX = Math.abs(pp.x - prev.x) < 0.5 && Math.abs(prev.x - curr.x) < 0.5;
      const sameY = Math.abs(pp.y - prev.y) < 0.5 && Math.abs(prev.y - curr.y) < 0.5;
      if (sameX || sameY) {
        clean[clean.length - 1] = curr;
        continue;
      }
    }
    clean.push(curr);
  }

  if (clean.length === 2) {
    return `M ${clean[0].x},${clean[0].y} L ${clean[1].x},${clean[1].y}`;
  }

  const cmds: string[] = [`M ${clean[0].x},${clean[0].y}`];
  for (let i = 1; i < clean.length - 1; i++) {
    const prev = clean[i - 1];
    const curr = clean[i];
    const next = clean[i + 1];

    const dx1 = curr.x - prev.x;
    const dy1 = curr.y - prev.y;
    const len1 = Math.hypot(dx1, dy1);
    const dx2 = next.x - curr.x;
    const dy2 = next.y - curr.y;
    const len2 = Math.hypot(dx2, dy2);

    const r = Math.min(radius, len1 / 2, len2 / 2);
    if (r < 1) {
      cmds.push(`L ${curr.x},${curr.y}`);
      continue;
    }

    const ux1 = dx1 / len1;
    const uy1 = dy1 / len1;
    const ux2 = dx2 / len2;
    const uy2 = dy2 / len2;

    const pInX = Number((curr.x - ux1 * r).toFixed(2));
    const pInY = Number((curr.y - uy1 * r).toFixed(2));
    const pOutX = Number((curr.x + ux2 * r).toFixed(2));
    const pOutY = Number((curr.y + uy2 * r).toFixed(2));

    cmds.push(`L ${pInX},${pInY}`);
    cmds.push(`Q ${curr.x},${curr.y} ${pOutX},${pOutY}`);
  }
  const last = clean[clean.length - 1];
  cmds.push(`L ${last.x},${last.y}`);
  return cmds.join(" ");
}

function segmentIntersectsNode(
  p1: Point,
  p2: Point,
  nodes: readonly NormalizedNode[],
  ignoreIds: Set<string>
): boolean {
  const minX = Math.min(p1.x, p2.x);
  const maxX = Math.max(p1.x, p2.x);
  const minY = Math.min(p1.y, p2.y);
  const maxY = Math.max(p1.y, p2.y);
  const segRect: RectBounds = {
    x: minX,
    y: minY,
    width: Math.max(2, maxX - minX),
    height: Math.max(2, maxY - minY),
  };

  for (const n of nodes) {
    if (ignoreIds.has(n.id)) continue;
    if (rectsIntersect(segRect, n, 4)) return true;
  }
  return false;
}

function verifyNoDiagonal(pts: readonly Point[]): boolean {
  for (let i = 0; i < pts.length - 1; i++) {
    const dx = Math.abs(pts[i + 1].x - pts[i].x);
    const dy = Math.abs(pts[i + 1].y - pts[i].y);
    if (dx > 0.5 && dy > 0.5) return true;
  }
  return false;
}

function formatEdgeLabel(raw?: string): string | undefined {
  if (!raw) return undefined;
  const compact = raw.trim().toUpperCase();
  if (compact.length <= 14) return compact;
  return `${compact.slice(0, 13)}…`;
}

function placeEdgeMask(
  pts: readonly Point[],
  label: string,
  allNodes: readonly NormalizedNode[]
): { labelX: number; labelY: number; maskRect: RectBounds } {
  // Estimate 8px mono label width (~5px/char + 12px pad) rounded up to 4px
  const maskW = Math.max(28, ceil4(label.length * 5.1 + 12));
  const maskH = 14;

  // Evaluate segments longest-first so labels sit cleanly on clear spans
  const segments: { p1: Point; p2: Point; len: number; horiz: boolean }[] = [];
  for (let i = 0; i < pts.length - 1; i++) {
    const p1 = pts[i];
    const p2 = pts[i + 1];
    const len = Math.hypot(p2.x - p1.x, p2.y - p1.y);
    if (len >= 12) {
      segments.push({ p1, p2, len, horiz: Math.abs(p1.y - p2.y) < 0.5 });
    }
  }
  segments.sort((a, b) => b.len - a.len);

  for (const seg of segments) {
    const midX = snap4((seg.p1.x + seg.p2.x) / 2);
    const midY = snap4((seg.p1.y + seg.p2.y) / 2);
    const candidates: RectBounds[] = [];

    if (seg.horiz) {
      const minSegX = Math.min(seg.p1.x, seg.p2.x);
      const maxSegX = Math.max(seg.p1.x, seg.p2.x);
      const xOptions = [
        snap4(midX - maskW / 2),
        snap4(minSegX + 6),
        snap4(maxSegX - maskW - 6),
      ];
      for (const cx of xOptions) {
        candidates.push({ x: cx, y: seg.p1.y - 8 - maskH, width: maskW, height: maskH });
        candidates.push({ x: cx, y: seg.p1.y + 8, width: maskW, height: maskH });
      }
    } else {
      const topY = Math.min(seg.p1.y, seg.p2.y);
      const botY = Math.max(seg.p1.y, seg.p2.y);
      candidates.push(
        { x: seg.p1.x + 8, y: snap4(midY - maskH / 2), width: maskW, height: maskH },
        { x: seg.p1.x - 8 - maskW, y: snap4(midY - maskH / 2), width: maskW, height: maskH },
        { x: snap4(seg.p1.x - maskW / 2), y: topY - 8 - maskH, width: maskW, height: maskH },
        { x: snap4(seg.p1.x - maskW / 2), y: botY + 8, width: maskW, height: maskH }
      );
    }

    for (const rect of candidates) {
      if (!allNodes.some((n) => rectsIntersect(rect, n, 2))) {
        return {
          labelX: rect.x + maskW / 2,
          labelY: rect.y + 10,
          maskRect: rect,
        };
      }
    }
  }

  // Fallback centered above primary midpoint
  const fallback = segments[0] ?? { p1: pts[0], p2: pts[pts.length - 1], horiz: true };
  const fx = snap4((fallback.p1.x + fallback.p2.x) / 2);
  const fy = snap4((fallback.p1.y + fallback.p2.y) / 2) - 8 - maskH;
  const rect: RectBounds = {
    x: snap4(fx - maskW / 2),
    y: fy,
    width: maskW,
    height: maskH,
  };
  return {
    labelX: rect.x + maskW / 2,
    labelY: rect.y + 10,
    maskRect: rect,
  };
}

export function computeDiagramLayout(
  rawNodes: readonly DiagramNodeSpec[],
  rawEdges: readonly DiagramEdgeSpec[],
  rawZones: readonly DiagramZoneSpec[] = []
): ComputedDiagramLayout {
  const nodes = normalizeNodeGeometry(rawNodes);
  const nodeMap = new Map(nodes.map((n) => [n.id, n]));

  // First pass: resolve sides and group ports for fan-out/fan-in distribution
  interface PendingEdge {
    index: number;
    edge: DiagramEdgeSpec;
    id: string;
    fromNode: NormalizedNode;
    toNode: NormalizedNode;
    fromSide: PortSide;
    toSide: PortSide;
    kind: DiagramEdgeKind;
    dashed: boolean;
  }

  const pending: PendingEdge[] = [];
  rawEdges.forEach((edge, idx) => {
    const fromNode = nodeMap.get(edge.from);
    const toNode = nodeMap.get(edge.to);
    if (!fromNode || !toNode) return;

    const { fromSide, toSide } = chooseSides(fromNode, toNode, edge);
    const isBackward = toNode.x + toNode.width <= fromNode.x;
    const kind: DiagramEdgeKind =
      edge.kind ?? (isBackward ? "loop" : edge.dashed ? "dashed" : "default");
    const dashed = edge.dashed ?? (kind === "dashed" || kind === "loop");

    pending.push({
      index: idx,
      edge,
      id: edge.id ?? `${edge.from}-${edge.to}-${idx}`,
      fromNode,
      toNode,
      fromSide,
      toSide,
      kind,
      dashed,
    });
  });

  // Collect port attachments per (nodeId, side) and sort cleanly by target orthogonal axis
  const portGroups = new Map<string, { edgeIdx: number; sortKey: number }[]>();
  const registerPort = (nodeId: string, side: PortSide, edgeIdx: number, sortKey: number) => {
    const key = `${nodeId}:${side}`;
    const list = portGroups.get(key) ?? [];
    list.push({ edgeIdx, sortKey });
    portGroups.set(key, list);
  };

  for (const item of pending) {
    const toCx = item.toNode.x + item.toNode.width / 2;
    const toCy = item.toNode.y + item.toNode.height / 2;
    const fromCx = item.fromNode.x + item.fromNode.width / 2;
    const fromCy = item.fromNode.y + item.fromNode.height / 2;

    registerPort(
      item.fromNode.id,
      item.fromSide,
      item.index,
      item.fromSide === "left" || item.fromSide === "right" ? toCy : toCx
    );
    registerPort(
      item.toNode.id,
      item.toSide,
      item.index,
      item.toSide === "left" || item.toSide === "right" ? fromCy : fromCx
    );
  }

  for (const list of portGroups.values()) {
    list.sort((a, b) => a.sortKey - b.sortKey || a.edgeIdx - b.edgeIdx);
  }

  const getPortPoint = (node: NormalizedNode, side: PortSide, edgeIdx: number): Point => {
    const list = portGroups.get(`${node.id}:${side}`) ?? [];
    const pos = Math.max(0, list.findIndex((i) => i.edgeIdx === edgeIdx));
    const n = Math.max(1, list.length);
    const { start, len, fixed } = portAxisRange(node, side);
    const offset = Math.round((len * (pos + 1)) / (n + 1));

    if (side === "left" || side === "right") {
      return { x: fixed, y: snap4(start + offset) };
    }
    return { x: snap4(start + offset), y: fixed };
  };

  const usedCorridorXs: number[] = [];
  const usedLoopYs: number[] = [];
  let maxBottomY = Math.max(...nodes.map((n) => n.y + n.height), 120);

  const routedEdges: RoutedEdge[] = pending.map((item) => {
    const startPoint = getPortPoint(item.fromNode, item.fromSide, item.index);
    const endPoint = getPortPoint(item.toNode, item.toSide, item.index);
    const ignore = new Set([item.fromNode.id, item.toNode.id]);

    let pts: Point[];

    if (item.fromNode.id === item.toNode.id) {
      // Self-loop above node
      const loopY = snap4(item.fromNode.y - 36);
      pts = [
        { x: snap4(item.fromNode.x + item.fromNode.width * 0.65), y: item.fromNode.y },
        { x: snap4(item.fromNode.x + item.fromNode.width * 0.65), y: loopY },
        { x: snap4(item.fromNode.x + item.fromNode.width * 0.35), y: loopY },
        { x: snap4(item.fromNode.x + item.fromNode.width * 0.35), y: item.fromNode.y },
      ];
    } else if (item.fromSide === "right" && item.toSide === "left") {
      if (Math.abs(startPoint.y - endPoint.y) < 2) {
        // Horizontal line: verify no intervening box blocks straight path!
        if (!segmentIntersectsNode(startPoint, endPoint, nodes, ignore)) {
          pts = [startPoint, endPoint];
        } else {
          // Route neatly above all intervening boxes
          const lowestClearTop =
            Math.min(
              ...nodes
                .filter((n) => !ignore.has(n.id))
                .map((n) => n.y)
            ) - 32;
          const detourY = snap4(Math.min(startPoint.y, lowestClearTop));
          const sx = startPoint.x + 20;
          const ex = endPoint.x - 20;
          pts = [
            startPoint,
            { x: sx, y: startPoint.y },
            { x: sx, y: detourY },
            { x: ex, y: detourY },
            { x: ex, y: endPoint.y },
            endPoint,
          ];
        }
      } else {
        // Orthogonal 2-bend Z-elbow via unique midX
        let midX = snap4((startPoint.x + endPoint.x) / 2);
        while (usedCorridorXs.some((ux) => Math.abs(ux - midX) < 12)) {
          midX += 16;
        }
        usedCorridorXs.push(midX);
        pts = [
          startPoint,
          { x: midX, y: startPoint.y },
          { x: midX, y: endPoint.y },
          endPoint,
        ];
      }
    } else if (
      (item.fromSide === "bottom" && item.toSide === "top") ||
      (item.fromSide === "top" && item.toSide === "bottom")
    ) {
      if (Math.abs(startPoint.x - endPoint.x) < 2) {
        pts = [startPoint, endPoint];
      } else {
        const midY = snap4((startPoint.y + endPoint.y) / 2);
        pts = [
          startPoint,
          { x: startPoint.x, y: midY },
          { x: endPoint.x, y: midY },
          endPoint,
        ];
      }
    } else if (
      (item.fromSide === "bottom" && item.toSide === "bottom") ||
      (item.fromSide === "top" && item.toSide === "top")
    ) {
      // U-loop cleanly outside boxes
      const isBottom = item.fromSide === "bottom";
      let corridorY = isBottom
        ? snap4(Math.max(startPoint.y, endPoint.y) + 40)
        : snap4(Math.min(startPoint.y, endPoint.y) - 40);
      while (usedLoopYs.some((uy) => Math.abs(uy - corridorY) < 16)) {
        corridorY += isBottom ? 20 : -20;
      }
      usedLoopYs.push(corridorY);
      maxBottomY = Math.max(maxBottomY, corridorY + 16);
      pts = [
        startPoint,
        { x: startPoint.x, y: corridorY },
        { x: endPoint.x, y: corridorY },
        endPoint,
      ];
    } else if (
      (item.fromSide === "right" || item.fromSide === "left") &&
      (item.toSide === "top" || item.toSide === "bottom")
    ) {
      // Single-bend L-path: leave perpendicular horizontally, turn once into top/bottom
      pts = [
        startPoint,
        { x: endPoint.x, y: startPoint.y },
        endPoint,
      ];
    } else {
      // Top/bottom -> Left/right L-path
      pts = [
        startPoint,
        { x: startPoint.x, y: endPoint.y },
        endPoint,
      ];
    }

    const displayLabel = formatEdgeLabel(item.edge.label);
    const labelPlacement = displayLabel
      ? placeEdgeMask(pts, displayLabel, nodes)
      : { labelX: 0, labelY: 0, maskRect: undefined };

    if (labelPlacement.maskRect) {
      maxBottomY = Math.max(
        maxBottomY,
        labelPlacement.maskRect.y + labelPlacement.maskRect.height + 8
      );
    }

    return {
      id: item.id,
      from: item.fromNode.id,
      to: item.toNode.id,
      label: item.edge.label,
      displayLabel,
      kind: item.kind,
      dashed: item.dashed,
      path: buildRoundedOrthogonalPath(pts, ELBOW_R),
      fromSide: item.fromSide,
      toSide: item.toSide,
      startPoint,
      endPoint,
      labelX: labelPlacement.labelX,
      labelY: labelPlacement.labelY,
      maskRect: labelPlacement.maskRect,
      hasDiagonalViolation: verifyNoDiagonal(pts),
    };
  });

  // Compute zones (max 3 per diagram-design)
  const zones: ComputedZone[] = rawZones.slice(0, 3).flatMap((z) => {
    const members = z.nodeIds
      .map((id) => nodeMap.get(id))
      .filter((n): n is NormalizedNode => Boolean(n));
    if (members.length === 0) return [];
    const minX = snap4(Math.min(...members.map((m) => m.x)) - 16);
    const minY = snap4(Math.min(...members.map((m) => m.y)) - 32);
    const maxX = snap4(Math.max(...members.map((m) => m.x + m.width)) + 16);
    const maxY = snap4(Math.max(...members.map((m) => m.y + m.height)) + 16);
    const labelW = ceil4(z.label.length * 5.2 + 12);
    return [
      {
        id: z.id,
        label: z.label.toUpperCase(),
        x: minX,
        y: minY,
        width: maxX - minX,
        height: maxY - minY,
        labelRect: {
          x: minX + 12,
          y: minY + 4,
          width: labelW,
          height: 12,
        },
      },
    ];
  });

  const maxRightX = Math.max(
    ...nodes.map((n) => n.x + n.width),
    ...zones.map((z) => z.x + z.width),
    880
  );
  const viewBoxWidth = Math.max(960, ceil4(maxRightX + CANVAS_PAD_X));
  const legendY = ceil4(maxBottomY + 28);
  const viewBoxHeight = ceil4(Math.max(240, legendY + LEGEND_HEIGHT));

  // Ensure top margin if zones/self-loops exist cleanly inside viewBox
  void CANVAS_PAD_TOP;

  return {
    nodes,
    edges: routedEdges,
    zones,
    viewBoxWidth,
    viewBoxHeight,
    legendY,
    focalCount: nodes.filter((n) => n.treatment === "focal").length,
  };
}
