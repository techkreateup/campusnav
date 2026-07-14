import { NextResponse } from "next/server";
import { destinations } from "@/shared/data/campus";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const q = (searchParams.get("q") ?? "").trim().toLowerCase();
  const limit = Number(searchParams.get("limit") ?? 8);

  const scored = destinations
    .map((d) => {
      const hay = [d.name, d.category, ...d.aliases].join(" ").toLowerCase();
      let score = 0;
      if (!q) score = d.popularity;
      else {
        if (hay.includes(q)) score += 40;
        if (d.name.toLowerCase().startsWith(q)) score += 60;
        score += d.popularity / 4;
      }
      return { d, score };
    })
    .filter((r) => (q ? r.score > 40 : true))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.d);

  return NextResponse.json({ results: scored });
}
