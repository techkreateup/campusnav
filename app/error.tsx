"use client";

import { AlertTriangle } from "lucide-react";
import { Button } from "@/shared/components/ui/button";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <div className="rounded-xl bg-[rgb(var(--danger)/0.12)] p-3">
        <AlertTriangle className="h-6 w-6 text-[rgb(var(--danger))]" />
      </div>
      <h1 className="text-2xl font-semibold">Something went wrong</h1>
      <p className="max-w-md text-sm text-[rgb(var(--muted-fg))]">
        {error.message || "An unexpected error occurred."}
      </p>
      <Button onClick={reset}>Try again</Button>
    </div>
  );
}
