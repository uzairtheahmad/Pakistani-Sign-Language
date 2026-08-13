"use client";

import { FaMoon, FaSun } from "react-icons/fa";
import { useAppTheme } from "@/components/theme/ThemeContext";

export default function AppearanceToggle({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { resolvedMode, toggleMode } = useAppTheme();

  const next = resolvedMode === "dark" ? "light" : "dark";
  const Icon = next === "dark" ? FaMoon : FaSun;

  return (
    <button
      type="button"
      suppressHydrationWarning
      onClick={toggleMode}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="btn btn-sm"
    >
      <Icon aria-hidden="true" />
      {!compact && <span>{next === "dark" ? "Dark" : "Light"}</span>}
    </button>
  );
}
