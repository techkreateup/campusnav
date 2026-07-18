import Link from "next/link";
import {
  Compass,
  MapPin,
  Building2,
  Zap,
  Accessibility,
  Radio,
  ArrowRight,
  Check,
  Sparkles,
  Search,
  Route,
  Layers,
  Shield,
  Smartphone,
  Star,
} from "lucide-react";
import { Navbar } from "@/shared/components/layout/navbar";
import { Footer } from "@/shared/components/layout/footer";
import { Button } from "@/shared/components/ui/button";
import { Card } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { HomeHero } from "@/features/landing/home-hero";

const features = [
  {
    icon: MapPin,
    title: "GPS to Room",
    text: "Start from outside the gate and get guided all the way to Room 305 — no manual mode switch.",
    tint: "from-emerald-500/15 to-transparent",
    iconColor: "text-emerald-500",
  },
  {
    icon: Building2,
    title: "Multi-floor Indoor",
    text: "Handles stairs, lifts, and building transitions automatically — always the fastest route.",
    tint: "from-indigo-500/15 to-transparent",
    iconColor: "text-indigo-500",
  },
  {
    icon: Zap,
    title: "Sub-300 ms Routing",
    text: "A* over a cached campus graph — instant re-routing as you move across the campus.",
    tint: "from-amber-500/15 to-transparent",
    iconColor: "text-amber-500",
  },
  {
    icon: Accessibility,
    title: "Accessibility Aware",
    text: "Toggle wheelchair mode to prefer ramps and lifts. Every path respects your needs.",
    tint: "from-sky-500/15 to-transparent",
    iconColor: "text-sky-500",
  },
  {
    icon: Radio,
    title: "Real-time Updates",
    text: "Server-sent live position stream keeps navigation always fresh — no polling, no lag.",
    tint: "from-pink-500/15 to-transparent",
    iconColor: "text-pink-500",
  },
  {
    icon: Compass,
    title: "Digital Twin Studio",
    text: "Non-technical admins draw the campus graph visually — no code, no CAD, no headaches.",
    tint: "from-violet-500/15 to-transparent",
    iconColor: "text-violet-500",
  },
];

const steps = [
  {
    icon: Search,
    title: "Search anything",
    text: "Rooms, offices, cafeterias, labs — full-text with instant suggestions.",
  },
  {
    icon: Route,
    title: "Get a route",
    text: "Outdoor + indoor stitched together with turn-by-turn cues.",
  },
  {
    icon: Layers,
    title: "Follow floor-by-floor",
    text: "Watch your live position as it moves across levels and buildings.",
  },
];

const pricing = [
  {
    name: "Starter",
    price: "Free",
    period: "forever",
    tagline: "Perfect for evaluating on one campus.",
    features: [
      "Up to 2 buildings",
      "Public search & navigation",
      "Basic analytics",
      "Community support",
    ],
    cta: "Get started",
    variant: "outline" as const,
  },
  {
    name: "Campus",
    price: "$299",
    period: "/ month",
    tagline: "For institutions ready to go live.",
    features: [
      "Unlimited buildings & floors",
      "Real-time position streaming",
      "Accessibility routing",
      "Admin Studio full access",
      "Priority support",
    ],
    cta: "Start free trial",
    variant: "gradient" as const,
    highlight: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    tagline: "For universities & multi-campus systems.",
    features: [
      "SLA + dedicated infra",
      "SSO / SAML / SCIM",
      "Custom integrations",
      "White-label branding",
      "On-site training",
    ],
    cta: "Contact sales",
    variant: "outline" as const,
  },
];

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <HomeHero />

        {/* Trust bar / logos */}
        <section className="border-y bg-[rgb(var(--muted))]/40">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-10 gap-y-3 px-4 py-8 text-xs uppercase tracking-[0.2em] text-[rgb(var(--muted-fg))] md:px-6">
            <span>Trusted at</span>
            {["Nova University", "IIT Meridian", "Cambridge West", "Zenith Institute", "Delta College"].map((n) => (
              <span key={n} className="font-medium text-[rgb(var(--fg-soft))]">
                {n}
              </span>
            ))}
          </div>
        </section>

        {/* Features */}
        <section id="features" className="mx-auto max-w-7xl px-4 py-24 md:px-6">
          <div className="mb-14 text-center">
            <Badge variant="primary" className="mb-3">
              <Sparkles className="mr-1 h-3 w-3" /> What makes it different
            </Badge>
            <h2 className="h-display text-3xl font-semibold md:text-5xl">
              Google Maps stops at the gate.{" "}
              <span className="gradient-text">We keep going.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[rgb(var(--muted-fg))] md:text-lg">
              CampusNav is a full Digital Twin — roads, walkways, buildings,
              floors, corridors, and rooms. Search anything. Route anywhere.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f) => {
              const Icon = f.icon;
              return (
                <Card
                  key={f.title}
                  hover
                  className="group relative overflow-hidden"
                >
                  <div
                    className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${f.tint} opacity-0 transition-opacity duration-300 group-hover:opacity-100`}
                    aria-hidden
                  />
                  <div className="mb-4 inline-flex rounded-xl bg-[rgb(var(--muted))] p-3 ring-1 ring-[rgb(var(--border))]">
                    <Icon className={`h-5 w-5 ${f.iconColor}`} />
                  </div>
                  <h3 className="text-base font-semibold tracking-tight">
                    {f.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[rgb(var(--muted-fg))]">
                    {f.text}
                  </p>
                </Card>
              );
            })}
          </div>
        </section>

        {/* How it works */}
        <section className="border-y bg-[rgb(var(--muted))]/50">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-6">
            <div className="mb-14 text-center">
              <Badge className="mb-3">How it works</Badge>
              <h2 className="h-display text-3xl font-semibold md:text-4xl">
                From search to arrival in three steps.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {steps.map((s, i) => {
                const Icon = s.icon;
                return (
                  <div key={s.title} className="relative">
                    <Card className="h-full">
                      <div className="mb-4 flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl gradient-primary text-white shadow-[var(--shadow-sm)]">
                          <Icon className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-xs font-semibold uppercase tracking-widest text-[rgb(var(--muted-fg))]">
                          Step {i + 1}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-1.5 text-sm text-[rgb(var(--muted-fg))]">
                        {s.text}
                      </p>
                    </Card>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="mx-auto max-w-7xl px-4 py-20 md:px-6">
          <div className="grid grid-cols-2 gap-6 md:grid-cols-4">
            {[
              ["4", "Buildings mapped"],
              ["9+", "Destinations"],
              ["<300ms", "Route time"],
              ["95%+", "Success rate"],
            ].map(([v, l]) => (
              <Card key={l} className="text-center">
                <div className="gradient-text text-3xl font-semibold tracking-tight md:text-4xl">
                  {v}
                </div>
                <div className="mt-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[rgb(var(--muted-fg))]">
                  {l}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Pricing / Premium */}
        <section id="pricing" className="mx-auto max-w-7xl px-4 py-24 md:px-6">
          <div className="mb-14 text-center">
            <Badge variant="primary" className="mb-3">
              <Star className="mr-1 h-3 w-3" /> Premium plans
            </Badge>
            <h2 className="h-display text-3xl font-semibold md:text-5xl">
              Built for scale.{" "}
              <span className="gradient-text">Priced for every campus.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-[rgb(var(--muted-fg))] md:text-lg">
              Start free. Upgrade when you're ready to go live campus-wide.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {pricing.map((p) => (
              <div key={p.name} className="relative">
                {p.highlight && (
                  <div className="absolute -top-3 left-1/2 z-10 -translate-x-1/2">
                    <span className="rounded-full gradient-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white shadow-[var(--shadow-sm)]">
                      Most popular
                    </span>
                  </div>
                )}
                <Card
                  className={`flex h-full flex-col ${p.highlight ? "gradient-border ring-1 ring-[rgb(var(--primary)/0.3)] shadow-[var(--shadow-lg)]" : ""}`}
                >
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">
                      {p.name}
                    </h3>
                    <p className="mt-1 text-sm text-[rgb(var(--muted-fg))]">
                      {p.tagline}
                    </p>
                  </div>
                  <div className="mt-6 flex items-baseline gap-1">
                    <span className={`text-4xl font-semibold tracking-tight ${p.highlight ? "gradient-text" : ""}`}>
                      {p.price}
                    </span>
                    <span className="text-sm text-[rgb(var(--muted-fg))]">
                      {p.period}
                    </span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-2.5">
                    {p.features.map((f) => (
                      <li
                        key={f}
                        className="flex items-start gap-2 text-sm"
                      >
                        <span className="mt-0.5 flex h-4 w-4 flex-shrink-0 items-center justify-center rounded-full bg-[rgb(var(--primary)/0.15)]">
                          <Check className="h-3 w-3 text-[rgb(var(--primary))]" />
                        </span>
                        <span className="text-[rgb(var(--fg-soft))]">{f}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href="/navigate" className="mt-8">
                    <Button variant={p.variant} className="w-full">
                      {p.cta}
                    </Button>
                  </Link>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Testimonials */}
        <section className="border-y bg-[rgb(var(--muted))]/40">
          <div className="mx-auto max-w-7xl px-4 py-24 md:px-6">
            <div className="mb-14 text-center">
              <Badge className="mb-3">Loved by campuses</Badge>
              <h2 className="h-display text-3xl font-semibold md:text-4xl">
                What operators say.
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {[
                {
                  q: "First-year students stopped asking directions. Our helpdesk tickets dropped ~40%.",
                  n: "R. Menon",
                  r: "Facilities Head, Nova University",
                },
                {
                  q: "Setting up the campus graph took an afternoon. It felt like drawing on a whiteboard.",
                  n: "A. Fernandes",
                  r: "IT Lead, Delta College",
                },
                {
                  q: "Accessibility routing alone made this worth it. Our compliance team was thrilled.",
                  n: "S. Iyer",
                  r: "Dean of Students, IIT Meridian",
                },
              ].map((t) => (
                <Card key={t.n} className="flex h-full flex-col">
                  <div className="mb-3 flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className="h-4 w-4 fill-amber-400 text-amber-400"
                      />
                    ))}
                  </div>
                  <p className="flex-1 text-[15px] leading-relaxed text-[rgb(var(--fg-soft))]">
                    &ldquo;{t.q}&rdquo;
                  </p>
                  <div className="mt-5 flex items-center gap-3 border-t pt-4">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full gradient-primary text-sm font-semibold text-white">
                      {t.n.split(" ")[0][0]}
                    </div>
                    <div>
                      <div className="text-sm font-semibold">{t.n}</div>
                      <div className="text-xs text-[rgb(var(--muted-fg))]">
                        {t.r}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Mobile ready */}
        <section className="mx-auto max-w-7xl px-4 py-24 md:px-6">
          <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2">
            <div>
              <Badge variant="primary" className="mb-3">
                <Smartphone className="mr-1 h-3 w-3" /> Any device
              </Badge>
              <h2 className="h-display text-3xl font-semibold md:text-4xl">
                Works everywhere.{" "}
                <span className="gradient-text">No app install.</span>
              </h2>
              <p className="mt-4 max-w-lg text-[rgb(var(--muted-fg))] md:text-lg">
                CampusNav is a fully responsive web app — one URL, every screen.
                Add to Home Screen for a native-app feel with offline map cache
                on repeat visits.
              </p>
              <ul className="mt-6 space-y-2.5">
                {[
                  "Optimized for phones, tablets, kiosks & desktops",
                  "PWA — installable in one tap",
                  "Works over slow 3G with cached tiles",
                  "Full keyboard + screen-reader accessible",
                ].map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Shield className="h-4 w-4 text-[rgb(var(--primary))]" />
                    <span className="text-[rgb(var(--fg-soft))]">{f}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex gap-3">
                <Link href="/navigate">
                  <Button variant="gradient" size="lg">
                    Try on this device <ArrowRight className="h-4 w-4" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* Phone mockup */}
            <div className="relative mx-auto w-full max-w-sm">
              <div className="absolute -inset-4 gradient-primary rounded-[3rem] opacity-20 blur-2xl animate-glow" aria-hidden />
              <div className="relative rounded-[2.5rem] border-8 border-[rgb(var(--fg))] bg-[rgb(var(--card))] shadow-[var(--shadow-lg)]">
                <div className="rounded-[2rem] overflow-hidden bg-[rgb(var(--muted))]">
                  <div className="flex items-center justify-between px-5 py-3 text-[10px] font-semibold">
                    <span>9:41</span>
                    <span>●●●</span>
                  </div>
                  <div className="mx-4 mb-4 rounded-2xl bg-[rgb(var(--card))] p-4 shadow-[var(--shadow-sm)]">
                    <div className="mb-3 flex items-center gap-2">
                      <div className="flex h-7 w-7 items-center justify-center rounded-lg gradient-primary text-white">
                        <Compass className="h-3.5 w-3.5" />
                      </div>
                      <span className="text-xs font-semibold">CampusNav</span>
                    </div>
                    <div className="flex items-center gap-2 rounded-lg bg-[rgb(var(--muted))] px-3 py-2 text-xs">
                      <Search className="h-3 w-3 text-[rgb(var(--muted-fg))]" />
                      <span className="text-[rgb(var(--muted-fg))]">Room 305, Block B…</span>
                    </div>
                  </div>
                  <div className="mx-4 mb-4 aspect-[4/5] overflow-hidden rounded-2xl bg-[rgb(var(--card))] shadow-[var(--shadow-sm)] relative">
                    <div className="absolute inset-0 grid-pattern opacity-70" />
                    <svg viewBox="0 0 200 250" className="absolute inset-0 h-full w-full" aria-hidden>
                      <path d="M30 220 Q 60 180 90 150 T 150 90 T 175 40" stroke="rgb(var(--primary))" strokeWidth="3" fill="none" strokeLinecap="round" />
                      <circle cx="30" cy="220" r="6" fill="rgb(var(--success))" />
                      <circle cx="175" cy="40" r="6" fill="rgb(var(--accent))" />
                    </svg>
                    <div className="absolute bottom-3 left-3 right-3 rounded-xl glass-strong border p-3 text-xs">
                      <div className="font-semibold">4 min · Floor 3</div>
                      <div className="text-[rgb(var(--muted-fg))]">via Central Corridor</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="mx-auto max-w-7xl px-4 pb-24 md:px-6">
          <div className="relative overflow-hidden rounded-3xl border border-[rgb(var(--border))] mesh-bg p-10 md:p-16">
            <div className="grid-pattern absolute inset-0 opacity-40" aria-hidden />
            <div className="relative flex flex-col items-center gap-5 text-center">
              <Badge variant="primary">
                <Sparkles className="mr-1 h-3 w-3" /> Try it now
              </Badge>
              <h2 className="h-display text-3xl font-semibold md:text-5xl">
                Ready to navigate the campus?
              </h2>
              <p className="max-w-xl text-[rgb(var(--muted-fg))] md:text-lg">
                Try the live demo — search a destination and watch the real-time
                route unfold. No sign-up required.
              </p>
              <div className="mt-2 flex flex-wrap justify-center gap-3">
                <Link href="/navigate">
                  <Button size="lg" variant="gradient">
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
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
