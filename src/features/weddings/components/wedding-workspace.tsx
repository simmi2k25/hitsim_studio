"use client";

import Link from "next/link";
import { useParams, usePathname } from "next/navigation";
import { Suspense, createContext, use, useCallback, useMemo, type ReactNode } from "react";
import { ArrowLeft, SearchX } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Wedding } from "../model";
import { useSaveWedding, useWedding, type SaveResult } from "../use-weddings";

interface WorkspaceValue {
  wedding: Wedding;
  /** Apply a change to the latest saved wedding and persist it. */
  save: (change: (w: Wedding) => Wedding) => SaveResult;
}

const WorkspaceContext = createContext<WorkspaceValue | null>(null);

export function useWorkspace() {
  const v = use(WorkspaceContext);
  if (!v) throw new Error("useWorkspace must be used inside <WeddingWorkspace>");
  return v;
}

/** Reads the wedding for the current /dashboard/weddings/[id] route. */
function useRouteWedding() {
  const { id } = useParams<{ id: string }>();
  return useWedding(id);
}

/**
 * Wraps each tab page: shows loading / not-found states, otherwise provides the
 * wedding to the page. (Layouts must always render their pages, so this gating
 * lives at page level.)
 */
export function WeddingRoute({ children }: { children: ReactNode }) {
  return (
    <Suspense fallback={<BodySkeleton />}>
      <WeddingGate>{children}</WeddingGate>
    </Suspense>
  );
}

function WeddingGate({ children }: { children: ReactNode }) {
  const state = useRouteWedding();
  const saveWedding = useSaveWedding();
  const wedding = state.status === "ready" ? state.wedding : null;

  const save = useCallback(
    (change: (w: Wedding) => Wedding): SaveResult =>
      wedding ? saveWedding(wedding, change) : { ok: false, message: "This invitation is still loading." },
    [wedding, saveWedding],
  );
  const value = useMemo(() => (wedding ? { wedding, save } : null), [wedding, save]);

  if (state.status === "loading") return <BodySkeleton />;
  if (!value) return <MissingWedding />;
  return <WorkspaceContext value={value}>{children}</WorkspaceContext>;
}

/** Title + tabs, rendered by the [id] layout. */
export function WorkspaceHeader() {
  return (
    <Suspense fallback={<HeaderSkeleton />}>
      <RouteHeader />
    </Suspense>
  );
}

function RouteHeader() {
  const state = useRouteWedding();
  if (state.status === "loading") return <HeaderSkeleton />;
  if (state.status === "missing") return null;
  return <HeaderBar wedding={state.wedding} />;
}

const tabs = [
  { segment: "", label: "Overview" },
  { segment: "details", label: "Details" },
  { segment: "events", label: "Events" },
  { segment: "design", label: "Design" },
] as const;

function HeaderBar({ wedding }: { wedding: Wedding }) {
  const pathname = usePathname();
  const base = `/dashboard/weddings/${wedding.id}`;

  return (
    <div className="border-b border-line bg-surface">
      <div className="mx-auto max-w-[1400px] px-4 pt-5 sm:px-6">
        <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-rose-dark">
          <ArrowLeft className="size-4" aria-hidden /> My invitations
        </Link>
        <h1 className="mt-2 truncate font-display text-3xl font-medium sm:text-4xl">{wedding.title}</h1>
        <nav aria-label="Invitation sections" className="-mb-px mt-4 flex gap-1 overflow-x-auto [scrollbar-width:none]">
          {tabs.map((t) => {
            const href = t.segment ? `${base}/${t.segment}` : base;
            const active = pathname === href;
            return (
              <Link
                key={t.label}
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "whitespace-nowrap border-b-2 px-3 pb-3 pt-1 text-sm transition-colors",
                  active
                    ? "border-rose-dark font-medium text-charcoal"
                    : "border-transparent text-muted-foreground hover:text-charcoal",
                )}
              >
                {t.label}
              </Link>
            );
          })}
        </nav>
      </div>
    </div>
  );
}

function HeaderSkeleton() {
  return (
    <div className="border-b border-line bg-surface" aria-hidden>
      <div className="mx-auto max-w-[1400px] space-y-3 px-4 py-5 sm:px-6">
        <div className="h-4 w-28 animate-pulse rounded bg-cream" />
        <div className="h-9 w-72 animate-pulse rounded bg-cream" />
        <div className="h-6 w-80 animate-pulse rounded bg-cream" />
      </div>
    </div>
  );
}

function BodySkeleton() {
  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6" aria-busy="true" aria-label="Loading invitation">
      <div className="h-96 animate-pulse rounded-[var(--radius-card)] bg-cream" />
    </div>
  );
}

function MissingWedding() {
  return (
    <div className="mx-auto max-w-lg px-6 py-20 text-center">
      <SearchX className="mx-auto size-10 text-rose-dark" aria-hidden />
      <h1 className="mt-4 font-display text-3xl font-medium">We couldn&apos;t find this invitation</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        In preview mode invitations are saved in the browser they were made in. It may have been deleted, or created in
        another browser or device.
      </p>
      <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "mt-6" })}>
        Go to my invitations
      </Link>
    </div>
  );
}
