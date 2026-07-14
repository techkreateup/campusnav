"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  buildings,
  floors,
  nodes as allNodes,
  edges as allEdges,
  type Node,
} from "@/shared/data/campus";
import type { Route } from "@/features/navigation/services/graph";
import { Building2, Layers } from "lucide-react";

type Props = {
  route: Route | null;
  livePosition?: Node | null;
  progress?: number;
};

// Pure SVG map — deterministic, no external tiles required.
// Draws outdoor buildings + graph. Switches to floor plan when a route
// includes indoor nodes.
export function CampusMap({ route, livePosition, progress }: Props) {
  const [view, setView] = useState<string>("f-out");

  const indoorFloors = useMemo(() => {
    if (!route) return [];
    const ids = new Set(
      route.nodes.map((n) => n.floorId).filter((f) => f !== "f-out"),
    );
    return Array.from(ids);
  }, [route]);

  const activeView = view === "f-out" || indoorFloors.includes(view) ? view : "f-out";

  return (
    <div className="relative h-full w-full">
      <MapCanvas
        floorId={activeView === "f-out" ? "f-out" : activeView}
        route={route}
        livePosition={livePosition}
        progress={progress}
      />

      {/* Floor selector */}
      <div className="absolute right-4 top-4 flex flex-col gap-1 rounded-lg border bg-[rgb(var(--card))] p-1 shadow-sm">
        <FloorButton
          active={activeView === "f-out"}
          onClick={() => setView("f-out")}
          icon={<Building2 className="h-3.5 w-3.5" />}
          label="Outdoor"
        />
        {indoorFloors.map((fid) => {
          const f = floors.find((x) => x.id === fid);
          const b = f ? buildings.find((x) => x.id === f.buildingId) : undefined;
          return (
            <FloorButton
              key={fid}
              active={activeView === fid}
              onClick={() => setView(fid)}
              icon={<Layers className="h-3.5 w-3.5" />}
              label={`${b?.shortCode ?? ""} · ${f?.name ?? "Floor"}`}
            />
          );
        })}
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-lg border bg-[rgb(var(--card))] px-3 py-2 text-xs shadow-sm">
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-6 rounded-full bg-[rgb(var(--primary))]" />
          Route
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[rgb(var(--success))]" />
          You
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-[rgb(var(--danger))]" />
          Destination
        </span>
      </div>
    </div>
  );
}

function FloorButton({
  active,
  onClick,
  icon,
  label,
}: {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs transition-colors ${active ? "bg-[rgb(var(--primary))] text-[rgb(var(--primary-fg))]" : "hover:bg-[rgb(var(--muted))]"}`}
    >
      {icon}
      {label}
    </button>
  );
}

function MapCanvas({
  floorId,
  route,
  livePosition,
  progress,
}: {
  floorId: string;
  route: Route | null;
  livePosition?: Node | null;
  progress?: number;
}) {
  const scopeNodes = allNodes.filter((n) => n.floorId === floorId);
  const scopeEdges = allEdges.filter((e) => {
    const from = allNodes.find((n) => n.id === e.from);
    const to = allNodes.find((n) => n.id === e.to);
    return from?.floorId === floorId && to?.floorId === floorId;
  });

  const routeNodes = route?.nodes.filter((n) => n.floorId === floorId) ?? [];
  const routeEdges =
    route?.edges.filter((e) => {
      const from = allNodes.find((n) => n.id === e.from);
      const to = allNodes.find((n) => n.id === e.to);
      return from?.floorId === floorId && to?.floorId === floorId;
    }) ?? [];

  const destination = route?.nodes[route.nodes.length - 1];
  const showDestHere = destination && destination.floorId === floorId;
  const showLiveHere = livePosition && livePosition.floorId === floorId;

  return (
    <svg
      viewBox="0 0 640 560"
      className="h-full w-full"
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="rgb(var(--border))"
            strokeWidth="0.5"
          />
        </pattern>
        <linearGradient id="routeGrad" x1="0" x2="1">
          <stop offset="0" stopColor="rgb(var(--primary))" />
          <stop offset="1" stopColor="rgb(var(--primary))" stopOpacity="0.6" />
        </linearGradient>
      </defs>

      <rect width="640" height="560" fill="url(#grid)" />

      {floorId === "f-out" && (
        <g>
          {buildings.map((b) => {
            const bx = allNodes.find((n) => n.id === `n-${b.shortCode.toLowerCase()}-out`);
            const cx = bx?.x ?? 300;
            const cy = bx?.y ?? 300;
            return (
              <g key={b.id}>
                <rect
                  x={cx - 60}
                  y={cy - 80}
                  width={120}
                  height={80}
                  rx={8}
                  fill={b.color}
                  opacity={0.15}
                  stroke={b.color}
                  strokeOpacity={0.5}
                />
                <text
                  x={cx}
                  y={cy - 40}
                  textAnchor="middle"
                  className="fill-[rgb(var(--fg))]"
                  fontSize="11"
                  fontWeight="600"
                >
                  {b.name}
                </text>
              </g>
            );
          })}
        </g>
      )}

      {/* Base edges */}
      {scopeEdges.map((e) => {
        const from = allNodes.find((n) => n.id === e.from);
        const to = allNodes.find((n) => n.id === e.to);
        if (!from || !to) return null;
        return (
          <line
            key={e.id}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="rgb(var(--border))"
            strokeWidth={2}
          />
        );
      })}

      {/* Route highlight */}
      {routeEdges.map((e, i) => {
        const from = allNodes.find((n) => n.id === e.from);
        const to = allNodes.find((n) => n.id === e.to);
        if (!from || !to) return null;
        return (
          <motion.line
            key={`r-${e.id}`}
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.6, delay: i * 0.05 }}
            x1={from.x}
            y1={from.y}
            x2={to.x}
            y2={to.y}
            stroke="url(#routeGrad)"
            strokeWidth={5}
            strokeLinecap="round"
          />
        );
      })}

      {/* Nodes */}
      {scopeNodes.map((n) => {
        const onRoute = routeNodes.some((rn) => rn.id === n.id);
        const isDest = destination?.id === n.id;
        return (
          <g key={n.id}>
            <circle
              cx={n.x}
              cy={n.y}
              r={isDest ? 8 : onRoute ? 5 : 3}
              fill={
                isDest
                  ? "rgb(var(--danger))"
                  : onRoute
                    ? "rgb(var(--primary))"
                    : "rgb(var(--muted-fg))"
              }
              opacity={onRoute || isDest ? 1 : 0.5}
            />
            {n.name && (onRoute || isDest) && (
              <text
                x={n.x + 10}
                y={n.y + 4}
                className="fill-[rgb(var(--fg))]"
                fontSize="10"
                fontWeight="500"
              >
                {n.name}
              </text>
            )}
          </g>
        );
      })}

      {/* Destination pulse */}
      {showDestHere && destination && (
        <circle
          cx={destination.x}
          cy={destination.y}
          r={14}
          fill="rgb(var(--danger))"
          opacity={0.25}
          className="pulse-dot"
        />
      )}

      {/* Live position marker */}
      {showLiveHere && livePosition && (
        <g>
          <circle
            cx={livePosition.x}
            cy={livePosition.y}
            r={12}
            fill="rgb(var(--success))"
            opacity={0.3}
            className="pulse-dot"
          />
          <circle
            cx={livePosition.x}
            cy={livePosition.y}
            r={5}
            fill="rgb(var(--success))"
            stroke="white"
            strokeWidth={2}
          />
        </g>
      )}

      {progress !== undefined && route && (
        <g>
          <rect x="20" y="20" width="200" height="6" rx="3" fill="rgb(var(--muted))" />
          <motion.rect
            initial={{ width: 0 }}
            animate={{ width: 200 * progress }}
            transition={{ duration: 0.4 }}
            x="20"
            y="20"
            height="6"
            rx="3"
            fill="rgb(var(--primary))"
          />
        </g>
      )}
    </svg>
  );
}
