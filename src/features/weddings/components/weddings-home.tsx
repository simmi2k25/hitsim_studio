"use client";

import Link from "next/link";
import { Plus, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { getTemplate } from "@/lib/templates";
import { toInvitationContent, toRenderTemplate, weddingChecklist, type Wedding } from "../model";
import { useWeddings } from "../use-weddings";
import { relativeTime } from "./relative-time";

export function WeddingsHome() {
  const state = useWeddings();

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-4xl font-medium">My invitations</h1>
          <p className="mt-1 text-sm text-muted-foreground">Each invitation is its own wedding website.</p>
        </div>
        {state.status === "ready" && state.weddings.length > 0 && (
          <Link href="/explore" className={buttonVariants()}>
            <Plus aria-hidden /> New invitation
          </Link>
        )}
      </div>

      <div className="mt-8" aria-live="polite" aria-busy={state.status === "loading"}>
        {state.status === "loading" ? (
          <Skeleton />
        ) : state.weddings.length === 0 ? (
          <EmptyState />
        ) : (
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {state.weddings.map((w) => (
              <li key={w.id}>
                <WeddingCard wedding={w} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

function WeddingCard({ wedding }: { wedding: Wedding }) {
  const template = toRenderTemplate(wedding);
  const essentials = weddingChecklist(wedding).filter((c) => !c.optional);
  const done = essentials.filter((c) => c.done).length;

  return (
    <article className="group relative overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface transition-shadow hover:shadow-lg">
      <div className="bg-cream/60 px-10 pt-6">
        <InvitationCard
          template={template}
          content={toInvitationContent(wedding)}
          className="rounded-t-xl shadow-[0_20px_40px_-25px_rgb(0_0_0/0.5)]"
        />
      </div>
      <div className="border-t border-line p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="font-display text-xl font-medium leading-tight">
            <Link
              href={`/dashboard/weddings/${wedding.id}`}
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              {wedding.title}
            </Link>
          </h2>
          <Badge variant="secondary" className="shrink-0">
            Draft
          </Badge>
        </div>
        <p className="mt-1 text-xs text-muted-foreground">
          {getTemplate(wedding.design.templateSlug)?.name} · Edited {relativeTime(wedding.updatedAt)}
        </p>
        <div className="mt-3">
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>Essentials</span>
            <span>
              {done} of {essentials.length}
            </span>
          </div>
          <div
            className="mt-1 h-1.5 overflow-hidden rounded-full bg-cream"
            role="progressbar"
            aria-label="Essentials complete"
            aria-valuemin={0}
            aria-valuemax={essentials.length}
            aria-valuenow={done}
          >
            <div className="h-full rounded-full bg-sage" style={{ width: `${(done / essentials.length) * 100}%` }} />
          </div>
        </div>
      </div>
    </article>
  );
}

function EmptyState() {
  return (
    <div className="mx-auto max-w-lg rounded-[var(--radius-card)] border border-dashed border-line bg-surface px-6 py-14 text-center">
      <span className="mx-auto flex size-14 items-center justify-center rounded-full bg-blush text-rose-dark">
        <Sparkles className="size-6" aria-hidden />
      </span>
      <h2 className="mt-4 font-display text-3xl font-medium">Start your first invitation</h2>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        Pick a design you love, add your names and functions, and see it come alive on phone and desktop.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-2 sm:flex-row">
        <Link href="/explore" className={buttonVariants({ size: "lg" })}>
          Browse designs
        </Link>
        <Link href="/dashboard/weddings/new" className={buttonVariants({ size: "lg", variant: "outline" })}>
          Choose here
        </Link>
      </div>
    </div>
  );
}

function Skeleton() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4" aria-label="Loading your invitations">
      {Array.from({ length: 3 }, (_, i) => (
        <div key={i} className="overflow-hidden rounded-[var(--radius-card)] border border-line bg-surface">
          <div className="aspect-[9/12] animate-pulse bg-cream" />
          <div className="space-y-2 p-4">
            <div className="h-5 w-2/3 animate-pulse rounded bg-cream" />
            <div className="h-3 w-1/2 animate-pulse rounded bg-cream" />
          </div>
        </div>
      ))}
    </div>
  );
}
