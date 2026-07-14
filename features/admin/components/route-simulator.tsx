"use client";

import { useState } from "react";
import { Card, CardTitle } from "@/shared/components/ui/card";
import { Button } from "@/shared/components/ui/button";
import { Badge } from "@/shared/components/ui/badge";
import { destinations, nodes } from "@/shared/data/campus";
import { CampusMap } from "@/features/navigation/components/campus-map";
import type { Route } from "@/features/navigation/services/graph";
import { Play, Accessibility } from "lucide-react";

const starts = nodes.filter((n) => n.floorId === "f-out" && n.name);

export function RouteSimulator() {
  const [start, setStart] = useState(starts[0]?.id ?? "n-gate");
  const [destId, setDestId] = useState(destinations[0]?.id ?? "");
  const [accessible, setAccessible] = useState(false);
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(false);

  async function run() {
    setLoading(true);
    const res = await fetch(
      `/api/route?from=${start}&to=${destId}&accessible=${accessible ? 1 : 0}`,
    );
    const data = await res.json();
    setLoading(false);
    setRoute(data.route ?? null);
  }

  return (
    <div className="grid grid-cols-1 gap-4 lg:grid-cols-[400px_1fr]">
      <div className="space-y-4">
        <Card>
          <CardTitle>Inputs</CardTitle>
          <div className="mt-4 space-y-3">
            <Field label="Start">
              <select
                value={start}
                onChange={(e) => setStart(e.target.value)}
                className="h-10 w-full rounded-lg border bg-[rgb(var(--card))] px-3 text-sm"
              >
                {starts.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.name}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Destination">
              <select
                value={destId}
                onChange={(e) => setDestId(e.target.value)}
                className="h-10 w-full rounded-lg border bg-[rgb(var(--card))] px-3 text-sm"
              >
                {destinations.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name}
                  </option>
                ))}
              </select>
            </Field>
            <button
              onClick={() => setAccessible((v) => !v)}
              className={`flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs ${accessible ? "border-[rgb(var(--primary))] bg-[rgb(var(--primary)/0.08)]" : ""}`}
            >
              <span className="flex items-center gap-2">
                <Accessibility className="h-4 w-4" />
                Accessibility mode
              </span>
              <Badge variant={accessible ? "primary" : "default"}>
                {accessible ? "On" : "Off"}
              </Badge>
            </button>
            <Button className="w-full" onClick={run} loading={loading}>
              <Play className="h-4 w-4" /> Simulate
            </Button>
          </div>
        </Card>

        {route && (
          <Card>
            <CardTitle>Result</CardTitle>
            <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
              <Stat label="Distance" value={`${Math.round(route.distance)} m`} />
              <Stat label="ETA" value={`${Math.round(route.durationSec / 60)} min`} />
              <Stat label="Nodes" value={String(route.nodes.length)} />
              <Stat label="Edges" value={String(route.edges.length)} />
            </div>
            <div className="mt-4">
              <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[rgb(var(--muted-fg))]">
                Instructions
              </div>
              <ol className="space-y-2 text-sm">
                {route.instructions.map((ins, i) => (
                  <li key={i} className="flex gap-2">
                    <span className="text-[rgb(var(--muted-fg))]">{i + 1}.</span>
                    <span>
                      {ins.text}
                      {ins.distance > 0 && (
                        <span className="text-[rgb(var(--muted-fg))]"> · {Math.round(ins.distance)} m</span>
                      )}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Card>
        )}
      </div>
      <Card className="min-h-[520px] p-0">
        <CampusMap route={route} />
      </Card>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-[rgb(var(--muted-fg))]">
        {label}
      </span>
      {children}
    </label>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-[rgb(var(--bg))] p-2.5">
      <div className="text-xs text-[rgb(var(--muted-fg))]">{label}</div>
      <div className="mt-0.5 font-semibold">{value}</div>
    </div>
  );
}
