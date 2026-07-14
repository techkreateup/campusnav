"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  Accessibility,
  MapPin,
  Navigation2,
  Search,
  X,
  Timer,
  Ruler,
  ArrowRight,
  ChevronDown,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import { useToast } from "@/shared/components/ui/toast";
import type { Destination } from "@/shared/data/campus";
import type { Route } from "@/features/navigation/services/graph";
import { CampusMap } from "./campus-map";
import { LiveRoutePanel } from "./live-route-panel";

export function NavigateShell() {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<Destination[]>([]);
  const [selected, setSelected] = useState<Destination | null>(null);
  const [accessible, setAccessible] = useState(false);
  const [route, setRoute] = useState<Route | null>(null);
  const [loading, setLoading] = useState(false);
  const [live, setLive] = useState(false);
  const [livePos, setLivePos] = useState<{ node: import("@/shared/data/campus").Node; progress: number } | null>(null);
  const { toast } = useToast();
  const params = useSearchParams();

  useEffect(() => {
    const to = params.get("to");
    if (to) {
      fetch(`/api/search?limit=50`)
        .then((r) => r.json())
        .then((d) => {
          const match = (d.results as Destination[]).find((x) => x.id === to);
          if (match) pickDestination(match);
        });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    let cancelled = false;
    const t = setTimeout(async () => {
      const res = await fetch(
        `/api/search?q=${encodeURIComponent(query)}&limit=6`,
      );
      const data = await res.json();
      if (!cancelled) setSuggestions(data.results);
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(t);
    };
  }, [query]);

  async function pickDestination(d: Destination) {
    setSelected(d);
    setQuery(d.name);
    setSuggestions([]);
    setLoading(true);
    setRoute(null);
    setLive(false);
    setLivePos(null);
    const res = await fetch(
      `/api/route?to=${d.id}&accessible=${accessible ? 1 : 0}`,
    );
    const data = await res.json();
    setLoading(false);
    if (data.route) {
      setRoute(data.route);
      toast({
        type: "success",
        title: `Route to ${d.name}`,
        description: `${Math.round(data.route.distance)} m · ~${Math.round(data.route.durationSec / 60)} min`,
      });
    } else {
      toast({ type: "error", title: "No route found" });
    }
  }

  function reset() {
    setSelected(null);
    setRoute(null);
    setLive(false);
    setQuery("");
  }

  return (
    <div className="relative flex flex-1 overflow-hidden">
      {/* Left panel */}
      <div className="scrollbar-thin z-10 flex w-full shrink-0 flex-col border-r bg-[rgb(var(--card))] md:w-[400px]">
        <div className="border-b p-4">
          <div className="mb-3 flex items-center gap-2">
            <Navigation2 className="h-4 w-4 text-[rgb(var(--primary))]" />
            <h1 className="text-sm font-semibold">Plan a route</h1>
          </div>

          <div className="flex items-center gap-2 rounded-lg border bg-[rgb(var(--bg))] px-3">
            <MapPin className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
            <span className="text-xs text-[rgb(var(--muted-fg))]">From</span>
            <span className="ml-auto text-xs font-medium">Main Gate</span>
          </div>

          <div className="relative mt-2">
            <div className="flex items-center gap-2 rounded-lg border bg-[rgb(var(--bg))] px-3">
              <Search className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
              <Input
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelected(null);
                }}
                placeholder="Search a destination — Library, Room 101…"
                className="h-11 border-0 bg-transparent px-0 focus-visible:ring-0"
              />
              {query && (
                <button onClick={reset} aria-label="Clear">
                  <X className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
                </button>
              )}
            </div>

            <AnimatePresence>
              {suggestions.length > 0 && !selected && (
                <motion.div
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="card absolute left-0 right-0 top-full z-20 mt-1 max-h-72 overflow-y-auto p-1"
                >
                  {suggestions.map((d) => (
                    <button
                      key={d.id}
                      onClick={() => pickDestination(d)}
                      className="flex w-full items-center gap-3 rounded-md p-2.5 text-left hover:bg-[rgb(var(--muted))]"
                    >
                      <div className="rounded-md bg-[rgb(var(--primary)/0.1)] p-1.5 text-[rgb(var(--primary))]">
                        <MapPin className="h-3.5 w-3.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-sm font-medium">
                          {d.name}
                        </div>
                        <div className="truncate text-xs text-[rgb(var(--muted-fg))]">
                          {d.category}
                        </div>
                      </div>
                      <ChevronDown className="h-3.5 w-3.5 -rotate-90 text-[rgb(var(--muted-fg))]" />
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <button
            onClick={() => setAccessible((v) => !v)}
            className={`mt-3 flex w-full items-center justify-between rounded-lg border px-3 py-2 text-xs transition-colors ${accessible ? "border-[rgb(var(--primary))] bg-[rgb(var(--primary)/0.08)]" : ""}`}
          >
            <div className="flex items-center gap-2">
              <Accessibility className="h-4 w-4" />
              Accessibility mode
            </div>
            <div
              className={`relative h-4 w-8 rounded-full transition-colors ${accessible ? "bg-[rgb(var(--primary))]" : "bg-[rgb(var(--border))]"}`}
            >
              <div
                className={`absolute top-0.5 h-3 w-3 rounded-full bg-white transition-all ${accessible ? "left-4" : "left-0.5"}`}
              />
            </div>
          </button>
        </div>

        <div className="scrollbar-thin flex-1 overflow-y-auto p-4">
          {!selected && !route && <PopularList onPick={pickDestination} />}

          {loading && (
            <div className="space-y-2">
              <div className="shimmer h-16 rounded-lg" />
              <div className="shimmer h-16 rounded-lg" />
              <div className="shimmer h-16 rounded-lg" />
            </div>
          )}

          {route && selected && (
            <div className="space-y-4">
              <div className="card p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <div className="text-xs text-[rgb(var(--muted-fg))]">
                      Destination
                    </div>
                    <div className="text-base font-semibold">{selected.name}</div>
                  </div>
                  <Badge variant="primary">{selected.category}</Badge>
                </div>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <Stat icon={Ruler} label="Distance" value={`${Math.round(route.distance)} m`} />
                  <Stat icon={Timer} label="ETA" value={`${Math.round(route.durationSec / 60)} min`} />
                </div>
                <Button
                  onClick={() => setLive(true)}
                  className="mt-3 w-full"
                  disabled={live}
                >
                  {live ? "Navigating live…" : "Start live navigation"}
                  {!live && <ArrowRight className="h-4 w-4" />}
                </Button>
              </div>

              {live ? (
                <LiveRoutePanel
                  destinationId={selected.id}
                  accessible={accessible}
                  onPosition={(p) => setLivePos({ node: p.node, progress: p.progress })}
                  onArrive={() => {
                    toast({
                      type: "success",
                      title: "You've arrived",
                      description: selected.name,
                    });
                  }}
                />
              ) : (
                <div className="card p-4">
                  <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[rgb(var(--muted-fg))]">
                    Turn-by-turn
                  </div>
                  <ol className="space-y-2.5">
                    {route.instructions.map((ins, i) => (
                      <li key={i} className="flex gap-3">
                        <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[rgb(var(--muted))] text-xs font-medium">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <div className="text-sm">{ins.text}</div>
                          {ins.distance > 0 && (
                            <div className="text-xs text-[rgb(var(--muted-fg))]">
                              {Math.round(ins.distance)} m
                              {ins.floor ? ` · ${ins.floor}` : ""}
                            </div>
                          )}
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Map */}
      <div className="relative flex-1 bg-[rgb(var(--muted))]">
        <CampusMap
          route={route}
          livePosition={livePos?.node ?? null}
          progress={livePos?.progress}
        />
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value }: { icon: React.ComponentType<{ className?: string }>; label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-[rgb(var(--bg))] p-2.5">
      <div className="mb-1 flex items-center gap-1.5 text-xs text-[rgb(var(--muted-fg))]">
        <Icon className="h-3.5 w-3.5" />
        {label}
      </div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}

function PopularList({ onPick }: { onPick: (d: Destination) => void }) {
  const [items, setItems] = useState<Destination[]>([]);
  useEffect(() => {
    fetch("/api/search?limit=6")
      .then((r) => r.json())
      .then((d) => setItems(d.results));
  }, []);
  return (
    <div>
      <div className="mb-3 text-xs font-semibold uppercase tracking-wider text-[rgb(var(--muted-fg))]">
        Popular destinations
      </div>
      <div className="space-y-2">
        {items.map((d) => (
          <button
            key={d.id}
            onClick={() => onPick(d)}
            className="flex w-full items-center gap-3 rounded-lg border p-3 text-left transition-colors hover:bg-[rgb(var(--muted))]"
          >
            <div className="rounded-md bg-[rgb(var(--primary)/0.1)] p-2 text-[rgb(var(--primary))]">
              <MapPin className="h-4 w-4" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-sm font-medium">{d.name}</div>
              <div className="text-xs text-[rgb(var(--muted-fg))]">
                {d.category} · {d.popularity}% popular
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
