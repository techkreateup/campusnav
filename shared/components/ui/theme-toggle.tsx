"use client";

import { Moon, Sun, Monitor } from "lucide-react";
import { useTheme } from "@/shared/providers/theme-provider";
import { Button } from "./button";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : theme === "dark" ? "system" : "light";
  const Icon = theme === "light" ? Sun : theme === "dark" ? Moon : Monitor;
  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={() => setTheme(next)}
      aria-label={`Theme: ${theme}. Click to switch.`}
    >
      <Icon className="h-4 w-4" />
    </Button>
  );
}
