import { Suspense } from "react";
import { Navbar } from "@/shared/components/layout/navbar";
import { NavigateShell } from "@/features/navigation/components/navigate-shell";

export const metadata = { title: "Navigate · CampusNav" };

export default function NavigatePage() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <Suspense fallback={<div className="flex-1 p-6 text-sm text-[rgb(var(--muted-fg))]">Loading map…</div>}>
        <NavigateShell />
      </Suspense>
    </div>
  );
}
