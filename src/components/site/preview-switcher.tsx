"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Monitor, Smartphone, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type View = "card" | "mobile" | "desktop";

const tabs: { id: View; label: string; Icon: typeof Monitor }[] = [
  { id: "card", label: "Invitation", Icon: Sparkles },
  { id: "mobile", label: "Mobile", Icon: Smartphone },
  { id: "desktop", label: "Desktop", Icon: Monitor },
];

/**
 * Accessible tabs that switch between server-rendered previews.
 * All three panels are rendered on the server; only visibility changes here.
 */
export function PreviewSwitcher({ card, mobile, desktop }: Record<View, ReactNode>) {
  const [view, setView] = useState<View>("card");
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: KeyboardEvent, index: number) {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (index + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setView(tabs[next].id);
    refs.current[next]?.focus();
  }

  const panels: Record<View, ReactNode> = { card, mobile, desktop };

  return (
    <div>
      <div role="tablist" aria-label="Preview type" className="mx-auto mb-6 flex w-fit rounded-full border border-line bg-surface p-1">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            role="tab"
            id={`${base}-tab-${t.id}`}
            aria-selected={view === t.id}
            aria-controls={`${base}-panel-${t.id}`}
            tabIndex={view === t.id ? 0 : -1}
            onClick={() => setView(t.id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={cn(
              "flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-3 text-sm transition-colors sm:px-4",
              view === t.id ? "bg-charcoal text-white" : "text-muted-foreground hover:text-charcoal",
            )}
          >
            <t.Icon className="size-4" aria-hidden />
            <span>
              {t.label}
              {t.id !== "card" && <span className="sr-only sm:not-sr-only"> site</span>}
            </span>
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          role="tabpanel"
          id={`${base}-panel-${t.id}`}
          aria-labelledby={`${base}-tab-${t.id}`}
          hidden={view !== t.id}
        >
          {panels[t.id]}
        </div>
      ))}
    </div>
  );
}
