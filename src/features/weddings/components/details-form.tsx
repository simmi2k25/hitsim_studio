"use client";

import { useEffect, type ReactNode } from "react";
import { useFieldArray, useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Field, fieldAria } from "@/components/app/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { detailsSchema, toInvitationContent, toRenderTemplate, weddingSchema } from "../model";
import { useWorkspace } from "./wedding-workspace";

const formSchema = detailsSchema.extend({ title: weddingSchema.shape.title });
type FormValues = z.infer<typeof formSchema>;

export function DetailsForm() {
  const { wedding, save } = useWorkspace();
  const defaults: FormValues = { ...wedding.details, title: wedding.title };

  const form = useForm<FormValues>({ resolver: zodResolver(formSchema), defaultValues: defaults, mode: "onTouched" });
  const {
    register,
    handleSubmit,
    control,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = form;
  const families = useFieldArray({ control, name: "families" });
  const contacts = useFieldArray({ control, name: "contacts" });
  const live = useWatch({ control }) as FormValues;

  // Warn before leaving with unsaved edits.
  useEffect(() => {
    if (!isDirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", onBeforeUnload);
    return () => window.removeEventListener("beforeunload", onBeforeUnload);
  }, [isDirty]);

  const onSubmit = handleSubmit(
    ({ title, ...details }) => {
      const result = save((w) => ({ ...w, title, details }));
      if (result.ok) {
        reset({ ...result.wedding.details, title: result.wedding.title });
        toast.success("Details saved");
      } else {
        toast.error(result.message);
      }
    },
    // react-hook-form moves focus to the first invalid field.
    () => toast.error("Please fix the highlighted fields."),
  );

  const e = errors;
  const preview = { ...wedding, title: live.title ?? "", details: { ...wedding.details, ...live } };

  return (
    <form onSubmit={onSubmit} noValidate className="mx-auto grid max-w-[1400px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-6">
        <Card title="Invitation name" description="Only you see this — it labels the invitation in your dashboard.">
          <Field id="title" label="Name" error={e.title?.message}>
            <Input {...fieldAria("title", e.title?.message)} {...register("title")} />
          </Field>
        </Card>

        <Card title="The couple">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="partnerOne" label="First name" error={e.partnerOne?.message}>
              <Input {...fieldAria("partnerOne", e.partnerOne?.message)} {...register("partnerOne")} />
            </Field>
            <Field id="partnerTwo" label="Second name" error={e.partnerTwo?.message}>
              <Input {...fieldAria("partnerTwo", e.partnerTwo?.message)} {...register("partnerTwo")} />
            </Field>
            <Field id="partnerOneBio" label={`About ${live.partnerOne || "them"}`} optional error={e.partnerOneBio?.message}>
              <Textarea rows={3} {...fieldAria("partnerOneBio", e.partnerOneBio?.message)} {...register("partnerOneBio")} />
            </Field>
            <Field id="partnerTwoBio" label={`About ${live.partnerTwo || "them"}`} optional error={e.partnerTwoBio?.message}>
              <Textarea rows={3} {...fieldAria("partnerTwoBio", e.partnerTwoBio?.message)} {...register("partnerTwoBio")} />
            </Field>
          </div>
        </Card>

        <Card title="Invitation wording" description="The lines printed on your invitation card.">
          <div className="grid gap-5 sm:grid-cols-[1fr_140px]">
            <Field id="heading" label="Opening line" error={e.heading?.message} hint="e.g. Together with their families">
              <Input {...fieldAria("heading", e.heading?.message, true)} {...register("heading")} />
            </Field>
            <Field id="joiner" label="Joining word" error={e.joiner?.message} hint="& or weds">
              <Input {...fieldAria("joiner", e.joiner?.message, true)} {...register("joiner")} />
            </Field>
            <div className="sm:col-span-2">
              <Field id="blessing" label="Blessing" optional error={e.blessing?.message} hint="Shown above the names, e.g. ॥ श्री गणेशाय नमः ॥">
                <Input {...fieldAria("blessing", e.blessing?.message, true)} {...register("blessing")} />
              </Field>
            </div>
          </div>
        </Card>

        <Card title="Date and venue" description="The main ceremony. Add every function on the Events tab.">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field id="weddingDate" label="Wedding date" optional error={e.weddingDate?.message}>
              <Input type="date" {...fieldAria("weddingDate", e.weddingDate?.message)} {...register("weddingDate")} />
            </Field>
            <Field id="timeLabel" label="Time" optional error={e.timeLabel?.message} hint="e.g. 7 PM onwards">
              <Input {...fieldAria("timeLabel", e.timeLabel?.message, true)} {...register("timeLabel")} />
            </Field>
            <Field id="venueName" label="Venue" optional error={e.venueName?.message}>
              <Input placeholder="e.g. The Lakeside Palace" {...fieldAria("venueName", e.venueName?.message)} {...register("venueName")} />
            </Field>
            <Field id="venueCity" label="City" optional error={e.venueCity?.message}>
              <Input placeholder="e.g. Udaipur" {...fieldAria("venueCity", e.venueCity?.message)} {...register("venueCity")} />
            </Field>
          </div>
        </Card>

        <Card title="Families" description="Shown under “With the blessings of”.">
          {families.fields.length === 0 && <p className="text-sm text-muted-foreground">No families added yet.</p>}
          <ul className="space-y-4">
            {families.fields.map((f, i) => (
              <li key={f.id} className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-[180px_1fr_auto] sm:items-start">
                <Field id={`families.${i}.side`} label="Label" error={e.families?.[i]?.side?.message}>
                  <Input
                    placeholder="Groom's family"
                    {...fieldAria(`families.${i}.side`, e.families?.[i]?.side?.message)}
                    {...register(`families.${i}.side`)}
                  />
                </Field>
                <Field id={`families.${i}.names`} label="Names" error={e.families?.[i]?.names?.message}>
                  <Input
                    placeholder="Mr. & Mrs. Rajesh Sharma"
                    {...fieldAria(`families.${i}.names`, e.families?.[i]?.names?.message)}
                    {...register(`families.${i}.names`)}
                  />
                </Field>
                <RemoveButton label={`Remove family ${i + 1}`} onClick={() => families.remove(i)} />
              </li>
            ))}
          </ul>
          {families.fields.length < 4 && (
            <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => families.append({ side: "", names: "" })}>
              <Plus aria-hidden /> Add family
            </Button>
          )}
        </Card>

        <Card title="Our story" description="A few lines about how you met. Optional, but guests love it.">
          <Field id="story" label="Story" optional error={e.story?.message}>
            <Textarea rows={5} {...fieldAria("story", e.story?.message)} {...register("story")} />
          </Field>
        </Card>

        <Card title="Contacts" description="Family members guests can call with questions.">
          {contacts.fields.length === 0 && <p className="text-sm text-muted-foreground">No contacts added yet.</p>}
          <ul className="space-y-4">
            {contacts.fields.map((c, i) => (
              <li key={c.id} className="grid gap-3 rounded-xl border border-line p-4 sm:grid-cols-[1fr_1fr_auto] sm:items-start">
                <Field id={`contacts.${i}.name`} label="Name" error={e.contacts?.[i]?.name?.message}>
                  <Input {...fieldAria(`contacts.${i}.name`, e.contacts?.[i]?.name?.message)} {...register(`contacts.${i}.name`)} />
                </Field>
                <Field id={`contacts.${i}.phone`} label="Phone" error={e.contacts?.[i]?.phone?.message}>
                  <Input
                    type="tel"
                    inputMode="tel"
                    placeholder="+91 98765 43210"
                    {...fieldAria(`contacts.${i}.phone`, e.contacts?.[i]?.phone?.message)}
                    {...register(`contacts.${i}.phone`)}
                  />
                </Field>
                <RemoveButton label={`Remove contact ${i + 1}`} onClick={() => contacts.remove(i)} />
              </li>
            ))}
          </ul>
          {contacts.fields.length < 4 && (
            <Button type="button" variant="outline" size="sm" className="mt-4" onClick={() => contacts.append({ name: "", phone: "" })}>
              <Plus aria-hidden /> Add contact
            </Button>
          )}
        </Card>
      </div>

      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Live preview</p>
          <InvitationCard
            template={toRenderTemplate(wedding)}
            content={toInvitationContent(preview)}
            className="mt-3 hidden rounded-xl shadow-[0_20px_40px_-25px_rgb(0_0_0/0.5)] lg:block"
          />
          <p className="mt-3 text-sm text-muted-foreground" aria-live="polite">
            {isDirty ? "You have unsaved changes." : "All changes saved."}
          </p>
          <div className="mt-3 flex gap-2">
            <Button type="submit" className="flex-1" disabled={!isDirty || isSubmitting}>
              Save changes
            </Button>
            <Button type="button" variant="outline" disabled={!isDirty} onClick={() => reset(defaults)}>
              Discard
            </Button>
          </div>
        </div>
      </aside>
    </form>
  );
}

function Card({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5 sm:p-6">
      <h2 className="font-display text-2xl font-medium">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-5">{children}</div>
    </section>
  );
}

function RemoveButton({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <Button type="button" variant="ghost" size="icon" aria-label={label} onClick={onClick} className="text-muted-foreground hover:text-destructive sm:mt-7">
      <Trash2 aria-hidden />
    </Button>
  );
}
