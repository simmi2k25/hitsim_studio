"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { CheckCircle2, Circle, ChevronRight, Lock, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/app/confirm-dialog";
import { Button, buttonVariants } from "@/components/ui/button";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { formatPrice, getTemplate } from "@/lib/templates";
import { formatShortDate, formatTimeLabel, sortEvents, toInvitationContent, toRenderTemplate, weddingChecklist } from "../model";
import { StorageError } from "../repository";
import { getRepository } from "../use-weddings";
import { useWorkspace } from "./wedding-workspace";

export function WeddingOverview() {
  const { wedding } = useWorkspace();
  const router = useRouter();
  const [confirmDelete, setConfirmDelete] = useState(false);
  const base = `/dashboard/weddings/${wedding.id}`;
  const checklist = weddingChecklist(wedding);
  const essentialsDone = checklist.filter((c) => !c.optional).every((c) => c.done);
  const template = getTemplate(wedding.design.templateSlug)!;
  const events = sortEvents(wedding.events);

  const remove = () => {
    try {
      getRepository().remove(wedding.id);
      toast.success(`Deleted “${wedding.title}”`);
      router.replace("/dashboard");
    } catch (err) {
      toast.error(err instanceof StorageError ? err.message : "Couldn't delete this invitation.");
    }
    setConfirmDelete(false);
  };

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_360px]">
      <div className="space-y-6">
        <section aria-labelledby="checklist-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
          <h2 id="checklist-title" className="font-display text-2xl font-medium">
            Getting ready
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">
            {essentialsDone
              ? "All the essentials are in. Polish the design whenever you like."
              : "Add these so guests know where and when to be."}
          </p>
          <ul className="mt-4 divide-y divide-line">
            {checklist.map((item) => (
              <li key={item.id}>
                <Link
                  href={`${base}/${item.href}`}
                  className="flex items-center gap-3 py-3 text-sm hover:text-rose-dark"
                >
                  {item.done ? (
                    <CheckCircle2 className="size-5 shrink-0 text-sage" aria-label="Done" />
                  ) : (
                    <Circle className="size-5 shrink-0 text-line" aria-label="To do" />
                  )}
                  <span className={item.done ? "text-muted-foreground" : "font-medium"}>{item.label}</span>
                  {item.optional && <span className="text-xs text-muted-foreground">optional</span>}
                  <ChevronRight className="ml-auto size-4 text-muted-foreground" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="events-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
          <div className="flex items-center justify-between gap-4">
            <h2 id="events-title" className="font-display text-2xl font-medium">
              Functions
            </h2>
            <Link href={`${base}/events`} className={buttonVariants({ variant: "outline", size: "sm" })}>
              {events.length ? "Manage" : "Add functions"}
            </Link>
          </div>
          {events.length === 0 ? (
            <p className="mt-3 text-sm text-muted-foreground">No functions yet — add Haldi, Mehendi, Sangeet, the wedding and more.</p>
          ) : (
            <ol className="mt-4 grid gap-3 sm:grid-cols-2">
              {events.map((e) => (
                <li key={e.id} className="rounded-xl bg-cream/60 p-4">
                  <p className="font-display text-xl">{e.name}</p>
                  <p className="text-sm text-muted-foreground">
                    {formatShortDate(e.date)} · {formatTimeLabel(e.time)} · {e.venue}
                  </p>
                </li>
              ))}
            </ol>
          )}
        </section>

        <section aria-labelledby="publish-title" className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
          <h2 id="publish-title" className="flex items-center gap-2 font-display text-2xl font-medium">
            <Lock className="size-5 text-muted-foreground" aria-hidden /> Publishing
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Your invitation is a private draft. Publishing — a shareable link, guest RSVPs and WhatsApp sharing — opens
            once accounts and payments launch. This design is{" "}
            <strong className="font-medium text-charcoal">{template.pricePaise === 0 ? "free" : formatPrice(template.pricePaise)}</strong>
            {template.pricePaise > 0 && " (added to your package when you publish)"}.
          </p>
        </section>

        <section aria-labelledby="danger-title" className="rounded-[var(--radius-card)] border border-destructive/30 bg-surface p-5 sm:p-6">
          <h2 id="danger-title" className="font-display text-2xl font-medium">
            Delete invitation
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Removes this draft and everything in it from this browser.</p>
          <Button variant="outline" className="mt-4 border-destructive/40 text-destructive hover:bg-destructive/5" onClick={() => setConfirmDelete(true)}>
            <Trash2 aria-hidden /> Delete
          </Button>
        </section>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
          <InvitationCard
            template={toRenderTemplate(wedding)}
            content={toInvitationContent(wedding)}
            className="rounded-xl shadow-[0_20px_40px_-25px_rgb(0_0_0/0.5)]"
          />
          <p className="mt-3 text-sm">
            <span className="font-medium">{template.name}</span>
          </p>
          <Link href={`${base}/design`} className={buttonVariants({ className: "mt-4 w-full" })}>
            Customise design
          </Link>
        </div>
      </aside>

      <ConfirmDialog
        open={confirmDelete}
        title="Delete this invitation?"
        description={
          <>
            “{wedding.title}” and its details, functions and design will be removed from this browser. This can&apos;t be
            undone.
          </>
        }
        confirmLabel="Delete invitation"
        destructive
        onConfirm={remove}
        onCancel={() => setConfirmDelete(false)}
      />
    </div>
  );
}
