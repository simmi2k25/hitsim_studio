"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CalendarDays, Clock, MapPin, Pencil, Plus, Shirt, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { ConfirmDialog } from "@/components/app/confirm-dialog";
import { Field, fieldAria } from "@/components/app/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  EVENT_SUGGESTIONS,
  MAX_EVENTS,
  addEvent,
  eventInputSchema,
  formatDateLabel,
  formatTimeLabel,
  removeEvent,
  sortEvents,
  updateEvent,
  type WeddingEvent,
  type WeddingEventInput,
} from "../model";
import { useWorkspace } from "./wedding-workspace";

type Editing = { mode: "new"; preset?: string } | { mode: "edit"; event: WeddingEvent } | null;

export function EventsManager() {
  const { wedding, save } = useWorkspace();
  const [editing, setEditing] = useState<Editing>(null);
  const [deleting, setDeleting] = useState<WeddingEvent | null>(null);
  const events = sortEvents(wedding.events);
  const full = wedding.events.length >= MAX_EVENTS;
  const existingNames = new Set(wedding.events.map((e) => e.name.toLowerCase()));

  const submit = (input: WeddingEventInput) => {
    const result = save((w) =>
      editing?.mode === "edit" ? updateEvent(w, editing.event.id, input) : addEvent(w, input, crypto.randomUUID()),
    );
    if (!result.ok) return toast.error(result.message);
    toast.success(editing?.mode === "edit" ? `${input.name} updated` : `${input.name} added`);
    setEditing(null);
  };

  const confirmDelete = () => {
    if (!deleting) return;
    const result = save((w) => removeEvent(w, deleting.id));
    if (result.ok) toast.success(`${deleting.name} removed`);
    else toast.error(result.message);
    setDeleting(null);
  };

  return (
    <div className="mx-auto max-w-[900px] px-4 py-8 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl font-medium">Functions</h2>
          <p className="mt-1 text-sm text-muted-foreground">
            Every function appears on your wedding website in date order. {wedding.events.length}/{MAX_EVENTS} added.
          </p>
        </div>
        {!editing && !full && (
          <Button onClick={() => setEditing({ mode: "new" })}>
            <Plus aria-hidden /> Add function
          </Button>
        )}
      </div>

      {!editing && !full && (
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <span className="text-xs uppercase tracking-[0.18em] text-muted-foreground">Quick add</span>
          {EVENT_SUGGESTIONS.filter((s) => !existingNames.has(s.toLowerCase())).map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setEditing({ mode: "new", preset: s })}
              className="rounded-full border border-line bg-surface px-3 py-1.5 text-sm hover:border-rose hover:text-rose-dark"
            >
              + {s}
            </button>
          ))}
        </div>
      )}

      {editing && (
        <EventForm
          key={editing.mode === "edit" ? editing.event.id : `new-${editing.preset ?? ""}`}
          initial={
            editing.mode === "edit"
              ? editing.event
              : {
                  name: editing.preset ?? "",
                  date: wedding.details.weddingDate,
                  time: "",
                  venue: wedding.details.venueName,
                  dressCode: "",
                }
          }
          heading={editing.mode === "edit" ? `Edit ${editing.event.name}` : "New function"}
          onSubmit={submit}
          onCancel={() => setEditing(null)}
        />
      )}

      {events.length === 0 && !editing ? (
        <div className="mt-8 rounded-[var(--radius-card)] border border-dashed border-line bg-surface px-6 py-12 text-center">
          <CalendarDays className="mx-auto size-8 text-rose-dark" aria-hidden />
          <p className="mt-3 font-display text-2xl">No functions yet</p>
          <p className="mt-1 text-sm text-muted-foreground">Use quick add above, or add your own.</p>
        </div>
      ) : (
        <ol className="mt-8 space-y-3">
          {events.map((e) => (
            <li key={e.id} className="flex flex-wrap items-start gap-4 rounded-[var(--radius-card)] border border-line bg-surface p-5">
              <div className="min-w-0 flex-1">
                <h3 className="font-display text-2xl">{e.name}</h3>
                <dl className="mt-2 grid gap-1 text-sm text-muted-foreground sm:grid-cols-2">
                  <Detail icon={CalendarDays} label="Date">{formatDateLabel(e.date)}</Detail>
                  <Detail icon={Clock} label="Time">{formatTimeLabel(e.time)}</Detail>
                  <Detail icon={MapPin} label="Venue">{e.venue}</Detail>
                  {e.dressCode && <Detail icon={Shirt} label="Dress code">{e.dressCode}</Detail>}
                </dl>
              </div>
              <div className="flex gap-1">
                <Button variant="ghost" size="icon" aria-label={`Edit ${e.name}`} onClick={() => setEditing({ mode: "edit", event: e })}>
                  <Pencil aria-hidden />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={`Delete ${e.name}`}
                  className="hover:text-destructive"
                  onClick={() => setDeleting(e)}
                >
                  <Trash2 aria-hidden />
                </Button>
              </div>
            </li>
          ))}
        </ol>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title={`Delete ${deleting?.name ?? "function"}?`}
        description="It will be removed from your invitation and wedding website."
        confirmLabel="Delete function"
        destructive
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}

function Detail({ icon: Icon, label, children }: { icon: typeof Clock; label: string; children: ReactNode }) {
  return (
    <div className="flex items-center gap-1.5">
      <dt>
        <Icon className="size-4 text-rose-dark" aria-hidden />
        <span className="sr-only">{label}</span>
      </dt>
      <dd>{children}</dd>
    </div>
  );
}

function EventForm({
  initial,
  heading,
  onSubmit,
  onCancel,
}: {
  initial: WeddingEventInput;
  heading: string;
  onSubmit: (v: WeddingEventInput) => void;
  onCancel: () => void;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<WeddingEventInput>({ resolver: zodResolver(eventInputSchema), defaultValues: initial });

  // Bring the form into view and focus its first field when it opens.
  useEffect(() => {
    ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    ref.current?.querySelector<HTMLInputElement>("input")?.focus({ preventScroll: true });
  }, []);

  const e = errors;
  return (
    <form
      ref={ref}
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      aria-label={heading}
      className="mt-6 rounded-[var(--radius-card)] border border-rose/50 bg-surface p-5 shadow-sm sm:p-6"
    >
      <h3 className="font-display text-2xl font-medium">{heading}</h3>
      <div className="mt-4 grid gap-5 sm:grid-cols-2">
        <Field id="ev-name" label="Name" error={e.name?.message}>
          <Input placeholder="e.g. Sangeet" {...fieldAria("ev-name", e.name?.message)} {...register("name")} />
        </Field>
        <Field id="ev-venue" label="Venue" error={e.venue?.message}>
          <Input placeholder="e.g. Poolside Lawns" {...fieldAria("ev-venue", e.venue?.message)} {...register("venue")} />
        </Field>
        <Field id="ev-date" label="Date" error={e.date?.message}>
          <Input type="date" {...fieldAria("ev-date", e.date?.message)} {...register("date")} />
        </Field>
        <Field id="ev-time" label="Start time" error={e.time?.message}>
          <Input type="time" {...fieldAria("ev-time", e.time?.message)} {...register("time")} />
        </Field>
        <div className="sm:col-span-2">
          <Field id="ev-dress" label="Dress code" optional error={e.dressCode?.message}>
            <Input placeholder="e.g. Shades of yellow" {...fieldAria("ev-dress", e.dressCode?.message)} {...register("dressCode")} />
          </Field>
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <Button type="button" variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button type="submit">Save function</Button>
      </div>
    </form>
  );
}
