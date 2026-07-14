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
  type LucideIcon,
} from "lucide-react";

type NavItem = { href: string; label: string; icon: LucideIcon };

const groups: { title: string; items: NavItem[] }[] = [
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
      { href: "/admin/simulator", label: "Route Simulator", icon: Play },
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

export function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 border-r lg:block">
      <div className="scrollbar-thin sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto p-4">
        <nav className="flex flex-col gap-6">
          {groups.map((g) => (
            <div key={g.title}>
              <div className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-widest text-[rgb(var(--muted-fg))]">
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
                      className={cn(
                        "flex items-center gap-2.5 rounded-md px-3 py-2 text-sm transition-colors",
                        active
                          ? "bg-[rgb(var(--primary)/0.1)] text-[rgb(var(--primary))]"
                          : "text-[rgb(var(--muted-fg))] hover:bg-[rgb(var(--muted))] hover:text-[rgb(var(--fg))]",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      {item.label}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>
    </aside>
  );
}
