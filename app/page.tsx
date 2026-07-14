import Link from "next/link";
import {
  Compass,
  MapPin,
  Building2,
  Zap,
  Accessibility,
  Radio,
  ArrowRight,
} from "lucide-react";
import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { HomeHero } from "@/features/landing/home-hero";

const features = [
  {
    icon: MapPin,
    title: "GPS to Room",
    text: "Start from outside the gate and get guided all the way to Room 305.",
  },
  {
    icon: Building2,
    title: "Multi-floor Indoor",
    text: "Handles stairs, lifts, and building transitions without user input.",
  },
  {
    icon: Zap,
    title: "Sub-300 ms Routing",
    text: "A* over a cached campus graph — instant re-routing as you move.",
  },
  {
    icon: Accessibility,
    title: "Accessibility Aware",
    text: "Toggle wheelchair mode to prefer ramps and lifts over stairs.",
  },
  {
    icon: Radio,
    title: "Real-time Updates",
    text: "Server-sent live position stream keeps navigation always fresh.",
  },
  {
    icon: Compass,
    title: "Digital Twin Studio",
    text: "Non-technical admins draw the campus graph visually — no code.",
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HomeHero />

        <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <div className="mb-12 text-center">
            <div className="mb-3 text-xs font-semibold uppercase tracking-widest text-[rgb(var(--primary))]">
              What makes it different
            </div>
            <h2 className="text-3xl font-semibold tracking-tight md:text-4xl">
              Google Maps stops at the gate. We keep going.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[rgb(var(--muted-fg))]">
              CampusNav is a full Digital Twin of the campus — roads, walkways,
              buildings, floors, corridors, and rooms. Search anything, we route
              anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Card key={f.title} className="transition-shadow hover:shadow-md">
                  <div className="mb-3 inline-flex rounded-lg bg-[rgb(var(--primary)/0.1)] p-2.5">
                    <Icon className="h-5 w-5 text-[rgb(var(--primary))]" />
                  </div>
                  <h3 className="text-base font-semibold">{f.title}</h3>
                  <p className="mt-1 text-sm text-[rgb(var(--muted-fg))]">
                    {f.text}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>

        <section className="border-y bg-[rgb(var(--muted))]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 py-14 md:grid-cols-4 md:px-6">
            {[
              ["4", "Buildings mapped"],
              ["9", "Destinations"],
              ["<300 ms", "Route time"],
              ["95%+", "Success rate"],
            ].map(([v, l]) => (
              <div key={l} className="text-center">
                <div className="text-3xl font-semibold tracking-tight md:text-4xl">
                  {v}
                </div>
                <div className="mt-1 text-xs uppercase tracking-widest text-[rgb(var(--muted-fg))]">
                  {l}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <Card className="flex flex-col items-center gap-4 bg-gradient-to-br from-[rgb(var(--primary)/0.08)] to-transparent p-10 text-center md:p-14">
            <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
              Ready to navigate the campus?
            </h2>
            <p className="max-w-lg text-[rgb(var(--muted-fg))]">
              Try the live demo — search a destination and watch the real-time
              route unfold.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <Link href="/navigate">
                <Button size="lg">
                  Open Navigator
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/admin">
                <Button size="lg" variant="outline">
                  Admin Studio
                </Button>
              </Link>
            </div>
          </Card>
        </section>
      </main>
      <Footer />
    </div>
  );
}
