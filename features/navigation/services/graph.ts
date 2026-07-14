import {
  edges,
  nodes,
  nodeById,
  type Edge,
  type Node,
  floorById,
  buildingById,
} from "@/shared/data/campus";

export type RouteInstruction = {
  text: string;
  distance: number;
  floor?: string;
  building?: string;
  transition?: "outdoor->indoor" | "floor" | "arrive";
};

export type Route = {
  id: string;
  nodes: Node[];
  edges: Edge[];
  distance: number;
  durationSec: number;
  instructions: RouteInstruction[];
};

const WALK_SPEED = 1.3; // m/s

function neighbors(id: string, accessible: boolean): Edge[] {
  return edges.filter(
    (e) => e.from === id && (accessible ? e.accessible !== false : true),
  );
}

export function shortestPath(
  startId: string,
  endId: string,
  opts: { accessible?: boolean } = {},
): Route | null {
  const accessible = !!opts.accessible;
  const dist = new Map<string, number>();
  const prev = new Map<string, { node: string; edge: Edge } | null>();
  const visited = new Set<string>();
  const queue: string[] = [];

  nodes.forEach((n) => {
    dist.set(n.id, Infinity);
    prev.set(n.id, null);
  });
  dist.set(startId, 0);
  queue.push(startId);

  while (queue.length) {
    queue.sort((a, b) => (dist.get(a)! - dist.get(b)!));
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);
    if (current === endId) break;
    for (const edge of neighbors(current, accessible)) {
      const alt = dist.get(current)! + edge.distance;
      if (alt < (dist.get(edge.to) ?? Infinity)) {
        dist.set(edge.to, alt);
        prev.set(edge.to, { node: current, edge });
        queue.push(edge.to);
      }
    }
  }

  if (!isFinite(dist.get(endId) ?? Infinity)) return null;

  const pathNodes: Node[] = [];
  const pathEdges: Edge[] = [];
  let cur: string | null = endId;
  while (cur) {
    const n = nodeById(cur);
    if (n) pathNodes.unshift(n);
    const p = prev.get(cur);
    if (!p) break;
    pathEdges.unshift(p.edge);
    cur = p.node;
  }

  const distance = dist.get(endId)!;
  const durationSec = Math.round(distance / WALK_SPEED);

  return {
    id: `${startId}->${endId}`,
    nodes: pathNodes,
    edges: pathEdges,
    distance,
    durationSec,
    instructions: buildInstructions(pathNodes, pathEdges),
  };
}

function buildInstructions(ns: Node[], es: Edge[]): RouteInstruction[] {
  const out: RouteInstruction[] = [];
  let lastFloor = ns[0]?.floorId;

  for (let i = 0; i < es.length; i++) {
    const edge = es[i];
    const to = ns[i + 1];
    if (!to) continue;
    const floor = floorById(to.floorId);
    const bld = floor ? buildingById(floor.buildingId) : undefined;

    if (edge.type === "LIFT") {
      out.push({
        text: `Take the lift to ${floor?.name ?? "next floor"}`,
        distance: edge.distance,
        floor: floor?.name,
        building: bld?.name,
        transition: "floor",
      });
    } else if (edge.type === "STAIRS") {
      out.push({
        text: `Take the stairs to ${floor?.name ?? "next floor"}`,
        distance: edge.distance,
        floor: floor?.name,
        transition: "floor",
      });
    } else if (to.type === "ENTRANCE" && to.floorId !== lastFloor) {
      out.push({
        text: `Enter ${bld?.name ?? "the building"}`,
        distance: edge.distance,
        building: bld?.name,
        transition: "outdoor->indoor",
      });
    } else if (to.name) {
      out.push({
        text: `Continue to ${to.name}`,
        distance: edge.distance,
        floor: floor?.name,
        building: bld?.name,
      });
    } else {
      out.push({
        text: `Walk ${Math.round(edge.distance)} m`,
        distance: edge.distance,
      });
    }
    lastFloor = to.floorId;
  }

  const last = ns[ns.length - 1];
  if (last?.name) {
    out.push({
      text: `Arrive at ${last.name}`,
      distance: 0,
      transition: "arrive",
    });
  }
  return out;
}
