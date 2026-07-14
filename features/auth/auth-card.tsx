"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Compass, Github, Mail } from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { useToast } from "@/shared/components/ui/toast";
import { useState } from "react";

export function AuthCard({ mode }: { mode: "sign-in" | "sign-up" }) {
  const isSignIn = mode === "sign-in";
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  return (
    <div className="flex min-h-screen items-center justify-center p-6">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
        className="card w-full max-w-md p-8"
      >
        <Link href="/" className="mb-6 flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[rgb(var(--primary))] text-[rgb(var(--primary-fg))]">
            <Compass className="h-4 w-4" />
          </div>
          <span className="font-semibold">CampusNav</span>
        </Link>
        <h1 className="text-2xl font-semibold tracking-tight">
          {isSignIn ? "Welcome back" : "Create your account"}
        </h1>
        <p className="mt-1 text-sm text-[rgb(var(--muted-fg))]">
          {isSignIn
            ? "Sign in to continue managing the campus."
            : "Get started in seconds — no credit card."}
        </p>

        <form
          className="mt-6 space-y-3"
          onSubmit={(e) => {
            e.preventDefault();
            setLoading(true);
            setTimeout(() => {
              setLoading(false);
              toast({
                type: "success",
                title: isSignIn ? "Signed in" : "Account created",
                description: "Demo flow — connect Better Auth to enable.",
              });
            }, 800);
          }}
        >
          {!isSignIn && (
            <Field label="Full name">
              <Input placeholder="Ada Lovelace" required />
            </Field>
          )}
          <Field label="Email">
            <Input type="email" placeholder="you@campus.edu" required />
          </Field>
          <Field label="Password">
            <Input type="password" placeholder="••••••••" required />
          </Field>
          <Button type="submit" loading={loading} className="w-full">
            <Mail className="h-4 w-4" />
            {isSignIn ? "Sign in" : "Create account"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs text-[rgb(var(--muted-fg))]">
          <div className="h-px flex-1 bg-[rgb(var(--border))]" />
          or
          <div className="h-px flex-1 bg-[rgb(var(--border))]" />
        </div>

        <Button variant="outline" className="w-full">
          <Github className="h-4 w-4" /> Continue with GitHub
        </Button>

        <p className="mt-6 text-center text-sm text-[rgb(var(--muted-fg))]">
          {isSignIn ? "New here?" : "Already have an account?"}{" "}
          <Link
            href={isSignIn ? "/sign-up" : "/sign-in"}
            className="font-medium text-[rgb(var(--primary))] hover:underline"
          >
            {isSignIn ? "Create an account" : "Sign in"}
          </Link>
        </p>
      </motion.div>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1 block text-xs font-medium text-[rgb(var(--muted-fg))]">
        {label}
      </span>
      {children}
    </label>
  );
}
