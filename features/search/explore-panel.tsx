"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Search } from "lucide-react";
import { Input } from "@/shared/components/ui/input";
import { Badge } from "@/shared/components/ui/badge";
import { Button } from "@/shared/components/ui/button";
import type { Destination } from "@/shared/data/campus";

export function ExplorePanel() {
  const [q, setQ] = useState("");
  const [items, setItems] = useState<Destination[]>([]);
  const [category, setCategory] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/search?q=${encodeURIComponent(q)}&limit=50`)
      .then((r) => r.json())
      .then((d) => setItems(d.results));
  }, [q]);

  const categories = useMemo(
    () => Array.from(new Set(items.map((i) => i.category))),
    [items],
  );
  const filtered = useMemo(
    () => (category ? items.filter((i) => i.category === category) : items),
    [items, category],
  );

  return (
    <div>
      <div className="mb-6 flex items-center gap-2 rounded-lg border bg-[rgb(var(--card))] px-3">
        <Search className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
        <Input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search — Library, Placement Cell, Physics Lab…"
          className="h-12 border-0 bg-transparent focus-visible:ring-0"
        />
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterChip
          active={!category}
          onClick={() => setCategory(null)}
          label="All"
        />
        {categories.map((c) => (
          <FilterChip
            key={c}
            active={category === c}
            onClick={() => setCategory(c)}
            label={c}
          />
        ))}
      </div>

      <motion.div
        layout
        className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3"
      >
        {filtered.map((d) => (
          <motion.div
            layout
            key={d.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
            className="card flex flex-col gap-3 p-5 transition-shadow hover:shadow-md"
          >
            <div className="flex items-start justify-between">
              <div>
                <div className="text-base font-semibold">{d.name}</div>
                <div className="mt-0.5 text-xs text-[rgb(var(--muted-fg))]">
                  {d.aliases.slice(0, 2).join(" · ")}
                </div>
              </div>
              <Badge variant="primary">{d.category}</Badge>
            </div>
            <div className="mt-auto flex items-center justify-between">
              <div className="text-xs text-[rgb(var(--muted-fg))]">
                <MapPin className="mr-1 inline h-3.5 w-3.5" />
                {d.popularity}% popular
              </div>
              <Link href={`/navigate?to=${d.id}`}>
                <Button size="sm" variant="outline">
                  Navigate
                </Button>
              </Link>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {filtered.length === 0 && (
        <div className="card mt-6 p-10 text-center text-sm text-[rgb(var(--muted-fg))]">
          No results. Try another keyword.
        </div>
      )}
    </div>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs transition-colors ${active ? "border-[rgb(var(--primary))] bg-[rgb(var(--primary)/0.1)] text-[rgb(var(--primary))]" : "hover:bg-[rgb(var(--muted))]"}`}
    >
      {label}
    </button>
  );
}
