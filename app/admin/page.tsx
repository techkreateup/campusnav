import Link from "next/link";
import {
  Building2,
  Layers,
  DoorOpen,
  Waypoints,
  GitFork,
  MapPinned,
  ArrowRight,
  Activity,
  Users,
  Search,
} from "lucide-react";
import { PageHeader } from "@/features/admin/components/page-header";
import { Card, CardDescription, CardTitle } from "@/shared/components/ui/card";
import { Badge } from "@/shared/components/ui/badge";
import { LiveActivity } from "@/features/admin/components/live-activity";
import {
  buildings,
  campus,
  destinations,
  edges,
  floors,
  nodes,
} from "@/shared/data/campus";

const stats = [
  { label: "Campuses", value: 1, icon: MapPinned, href: "/admin/campuses" },
  { label: "Buildings", value: buildings.length, icon: Building2, href: "/admin/buildings" },
  { label: "Floors", value: floors.length, icon: Layers, href: "/admin/floors" },
  { label: "Nodes", value: nodes.length, icon: Waypoints, href: "/admin/nodes" },
  { label: "Edges", value: edges.length, icon: GitFork, href: "/admin/edges" },
  { label: "Destinations", value: destinations.length, icon: DoorOpen, href: "/admin/search" },
];

export default function AdminHome() {
  return (
    <>
      <PageHeader
        eyebrow="Digital Twin Overview"
        title={campus.name}
        description="Live overview of the campus graph. Everything here is data-driven — nothing is hardcoded."
        action={
          <Badge variant="success">
            <span className="mr-1.5 inline-flex h-1.5 w-1.5 rounded-full bg-[rgb(var(--success))] pulse-dot" />
            Published · v1.0
          </Badge>
        }
      />

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <Link key={s.label} href={s.href}>
              <Card hover className="group p-5">
                <div className="mb-3 inline-flex rounded-lg bg-[rgb(var(--primary)/0.08)] p-2 text-[rgb(var(--primary))] transition-colors group-hover:bg-[rgb(var(--primary)/0.15)]">
                  <Icon className="h-4 w-4" />
                </div>
                <div className="text-2xl font-semibold tracking-tight">{s.value}</div>
                <div className="mt-0.5 text-xs text-[rgb(var(--muted-fg))]">
                  {s.label}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <Card>
            <div className="mb-4 flex items-center justify-between">
              <div>
                <CardTitle>Live activity</CardTitle>
                <CardDescription>
                  Navigation events stream in real time.
                </CardDescription>
              </div>
              <Activity className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
            </div>
            <LiveActivity />
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <CardTitle>Popular destinations</CardTitle>
              <Search className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
            </div>
            <div className="space-y-2">
              {destinations
                .slice()
                .sort((a, b) => b.popularity - a.popularity)
                .slice(0, 5)
                .map((d) => (
                  <div
                    key={d.id}
                    className="flex items-center justify-between rounded-md px-1 py-1.5"
                  >
                    <div>
                      <div className="text-sm">{d.name}</div>
                      <div className="text-xs text-[rgb(var(--muted-fg))]">
                        {d.category}
                      </div>
                    </div>
                    <Badge>{d.popularity}%</Badge>
                  </div>
                ))}
            </div>
          </Card>

          <Card>
            <CardTitle>Quick actions</CardTitle>
            <div className="mt-3 space-y-2 text-sm">
              {[
                ["/admin/nodes", "Add a node"],
                ["/admin/edges", "Draw an edge"],
                ["/admin/simulator", "Simulate a route"],
                ["/admin/search", "Manage aliases"],
              ].map(([href, label]) => (
                <Link
                  key={href}
                  href={href}
                  className="flex items-center justify-between rounded-md px-2 py-2 hover:bg-[rgb(var(--muted))]"
                >
                  <span>{label}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              ))}
            </div>
          </Card>

          <Card>
            <div className="mb-2 flex items-center gap-2">
              <Users className="h-4 w-4 text-[rgb(var(--muted-fg))]" />
              <CardTitle>Team roles</CardTitle>
            </div>
            <div className="flex flex-wrap gap-2">
              {["Super Admin", "Admin", "Faculty", "Student", "Guest"].map((r) => (
                <Badge key={r}>{r}</Badge>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </>
  );
}
