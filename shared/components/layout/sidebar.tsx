"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/shared/lib/utils";
import {
  LayoutDashboard,
  Building2,
  Layers,
  DoorOpen,
  Waypoints,
  GitFork,
  Search,
  BarChart3,
  ShieldCheck,
  Settings,
  Play,
  History,
  MapPinned,
  Compass,
  ChevronLeft,
  type LucideIcon,
} from "lucide-react";

type NavItem = { href: string; label: string; icon: LucideIcon; badge?: string };

export const adminNavGroups: { title: string; items: NavItem[] }[] = [
  {
    title: "Overview",
    items: [
      { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
      { href: "/admin/analytics", label: "Analytics", icon: BarChart3 },
    ],
  },
  {
    title: "Digital Twin",
    items: [
      { href: "/admin/campuses", label: "Campuses", icon: MapPinned },
      { href: "/admin/buildings", label: "Buildings", icon: Building2 },
      { href: "/admin/floors", label: "Floors", icon: Layers },
      { href: "/admin/rooms", label: "Rooms", icon: DoorOpen },
      { href: "/admin/nodes", label: "Nodes", icon: Waypoints },
      { href: "/admin/edges", label: "Edges", icon: GitFork },
    ],
  },
  {
    title: "Navigation",
    items: [
      { href: "/admin/simulator", label: "Route Simulator", icon: Play, badge: "Live" },
      { href: "/admin/search", label: "Search Manager", icon: Search },
      { href: "/admin/audit", label: "Audit Log", icon: History },
    ],
  },
  {
    title: "System",
    items: [
      { href: "/admin/permissions", label: "Permissions", icon: ShieldCheck },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];

export function SidebarNav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav className="flex flex-col gap-6">
      {adminNavGroups.map((g) => (
        <div key={g.title}>
          <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[rgb(var(--muted-fg))]">
            {g.title}
          </div>
          <div className="flex flex-col gap-0.5">
            {g.items.map((item) => {
              const active =
                pathname === item.href ||
                (item.href !== "/admin" && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onNavigate}
                  className={cn(
                    "group relative flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition-all",
                    active
                      ? "bg-[rgb(var(--primary)/0.1)] text-[rgb(var(--primary))]"
                      : "text-[rgb(var(--muted-fg))] hover:bg-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]",
                  )}
                >
                  {active && (
                    <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[rgb(var(--primary))]" />
                  )}
                  <Icon
                    className={cn(
                      "h-4 w-4 transition-colors",
                      active
                        ? "text-[rgb(var(--primary))]"
                        : "text-[rgb(var(--muted-fg))] group-hover:text-[rgb(var(--fg))]",
                    )}
                  />
                  <span className="flex-1">{item.label}</span>
                  {item.badge && (
                    <span className="inline-flex items-center gap-1 rounded-full bg-[rgb(var(--success)/0.12)] px-1.5 py-0.5 text-[10px] font-semibold text-[rgb(var(--success))]">
                      <span className="h-1 w-1 rounded-full bg-[rgb(var(--success))] pulse-dot" />
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

export function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r bg-[rgb(var(--bg-elev))]/60 lg:block">
      <div className="scrollbar-thin sticky top-0 flex h-screen flex-col overflow-y-auto">
        {/* Brand */}
        <div className="flex h-16 items-center gap-2.5 border-b px-4">
          <Link href="/" className="group flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary text-white shadow-[var(--shadow-sm)]">
              <Compass className="h-4.5 w-4.5" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-[15px] font-semibold tracking-tight">
                CampusNav
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-[rgb(var(--muted-fg))]">
                Studio
              </span>
            </div>
          </Link>
        </div>

        <div className="flex-1 p-4">
          <SidebarNav />
        </div>

        {/* Footer */}
        <div className="border-t p-4">
          <Link
            href="/"
            className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-[rgb(var(--muted-fg))] transition-colors hover:bg-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]"
          >
            <ChevronLeft className="h-4 w-4" />
            Back to site
          </Link>
          <div className="mt-2 flex items-center gap-2 rounded-lg bg-[rgb(var(--muted))]/70 px-3 py-2 text-xs text-[rgb(var(--muted-fg))]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500 opacity-70" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Map v1.0 · Published
          </div>
        </div>
      </div>
    </aside>
  );
}
