"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export function HomeHero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(1000px 500px at 50% -10%, rgb(var(--primary)/0.25), transparent), radial-gradient(500px 500px at 20% 100%, rgb(var(--primary)/0.1), transparent)",
        }}
      />
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 px-4 py-24 text-center md:px-6 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          className="inline-flex items-center gap-2 rounded-full border border-[rgb(var(--border))] bg-[rgb(var(--card))] px-3 py-1 text-xs"
        >
          <Sparkles className="h-3.5 w-3.5 text-[rgb(var(--primary))]" />
          Digital Twin • Real-time navigation
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.05 }}
          className="text-4xl font-semibold tracking-tight md:text-6xl"
        >
          Google Maps <span className="text-[rgb(var(--primary))]">for your campus</span>.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          className="max-w-2xl text-lg text-[rgb(var(--muted-fg))]"
        >
          Search a room, walk to it. Outdoor GPS flows straight into multi-floor
          indoor routing — no manual switch. Powered by a graph-based Digital
          Twin.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.15 }}
          className="flex flex-wrap justify-center gap-3"
        >
          <Link href="/navigate">
            <Button size="lg">
              Start Navigating
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
          <Link href="/admin">
            <Button size="lg" variant="outline">
              Explore Admin Studio
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
