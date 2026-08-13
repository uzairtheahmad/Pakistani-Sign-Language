"use client";

import PageHeader from "@/components/common/PageHeader";
import AppearanceToggle from "@/components/theme/AppearanceToggle";
import { useAppTheme } from "@/components/theme/ThemeContext";
import { colorThemes } from "@/data/colorThemes";

export default function AppearancePage() {
  const { theme, resolvedMode, setThemeId } = useAppTheme();

  return (
    <>
      <PageHeader
        title="Appearance"
        description="The interface is deliberately plain. Signs are the thing being learned, so nothing else on the screen competes with them for attention."
      />

      <section className="card">
        <h2 className="section-title">Light and dark</h2>
        <p className="lede mt-2">
          Dark mode keeps the same quiet layout on a near-black background, which
          some learners find easier during longer sessions.
        </p>

        <div className="mt-5 flex items-center gap-3">
          <AppearanceToggle />
          <span className="faint text-sm">
            Currently using {resolvedMode} mode.
          </span>
        </div>
      </section>

      <section className="mt-6">
        <h2 className="section-title">Accent colour</h2>
        <p className="lede mt-2 max-w-2xl">
          The accent is the one colour the interface uses on its own: progress
          bars, the current page in the menu, and the tick when a sign is
          recognised. Pick whichever is easiest for the student to notice.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {colorThemes.map((option) => {
            const selected = option.id === theme.id;
            const swatch =
              resolvedMode === "dark" ? option.accentDark : option.accent;

            return (
              <button
                key={option.id}
                type="button"
                suppressHydrationWarning
                aria-pressed={selected}
                onClick={() => setThemeId(option.id)}
                className="card-interactive text-left"
                style={
                  selected ? { borderColor: swatch } : undefined
                }
              >
                <div className="flex items-center gap-3">
                  <span
                    aria-hidden="true"
                    className="h-8 w-8 shrink-0 rounded-full border border-[var(--border)]"
                    style={{ background: swatch }}
                  />
                  <div className="min-w-0">
                    <h3 className="section-title text-base">{option.name}</h3>
                    <p className="muted mt-1 text-sm">{option.description}</p>
                  </div>
                  {selected && (
                    <span
                      className="ml-auto text-sm font-semibold"
                      style={{ color: swatch }}
                    >
                      Selected
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );
}
