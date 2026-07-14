import { NextResponse } from "next/server";
import { shortestPath } from "@/features/navigation/services/graph";
import { destinationById } from "@/shared/data/campus";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const from = searchParams.get("from") ?? "n-gate";
  const to = searchParams.get("to");
  const accessible = searchParams.get("accessible") === "1";
  if (!to)
    return NextResponse.json({ error: "Missing destination" }, { status: 400 });

  const dest = destinationById(to);
  const endNodeId = dest?.nodeId ?? to;

  const route = shortestPath(from, endNodeId, { accessible });
  if (!route)
    return NextResponse.json({ error: "No route found" }, { status: 404 });

  return NextResponse.json({ route });
}
