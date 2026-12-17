import type { ReactNode } from "react";

export function PageHeader({ eyebrow, title, children }: { eyebrow: string; title: ReactNode; children?: ReactNode }) {
  return (
    <header className="bg-[radial-gradient(ellipse_at_top,var(--hs-blush),transparent_65%)]">
      <div className="mx-auto max-w-3xl px-5 pb-12 pt-16 text-center md:pb-16 md:pt-24">
        <p className="text-xs font-medium uppercase tracking-[0.25em] text-rose-dark">{eyebrow}</p>
        <h1 className="mt-4 font-display text-5xl font-medium leading-tight md:text-6xl">{title}</h1>
        {children && <div className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-muted-foreground">{children}</div>}
      </div>
    </header>
  );
}

export function FaqList({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] border border-line bg-surface">
      {items.map((item) => (
        <details key={item.q} className="group px-6 py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
            {item.q}
            <span
              className="flex size-7 shrink-0 items-center justify-center rounded-full border border-line text-rose-dark transition-transform group-open:rotate-45"
              aria-hidden
            >
              +
            </span>
          </summary>
          <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
        </details>
      ))}
    </div>
  );
}
