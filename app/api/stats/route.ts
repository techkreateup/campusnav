import { NextResponse } from "next/server";
import {
  buildings,
  destinations,
  edges,
  floors,
  nodes,
} from "@/shared/data/campus";

export async function GET() {
  return NextResponse.json({
    campuses: 1,
    buildings: buildings.length,
    floors: floors.length,
    nodes: nodes.length,
    edges: edges.length,
    destinations: destinations.length,
    published: 1,
    draft: 0,
  });
}
