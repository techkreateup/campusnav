import Link from "next/link";
import { Compass } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[rgb(var(--muted))]">
        <Compass className="h-6 w-6 text-[rgb(var(--muted-fg))]" />
      </div>
      <h1 className="text-3xl font-semibold tracking-tight">Off the map</h1>
      <p className="max-w-md text-sm text-[rgb(var(--muted-fg))]">
        This page isn't in the campus graph. Let's get you back on route.
      </p>
      <Link href="/">
        <Button>Return home</Button>
      </Link>
    </div>
  );
}
