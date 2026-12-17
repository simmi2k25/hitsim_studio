"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ArrowLeft, Check, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { Field, fieldAria } from "@/components/app/field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { cn } from "@/lib/utils";
import { formatPrice, getTemplate, sampleFor, templates } from "@/lib/templates";
import { createWedding, formatDateLabel, newWeddingSchema, type NewWeddingInput } from "../model";
import { StorageError } from "../repository";
import { getRepository } from "../use-weddings";

export function NewWeddingForm() {
  const params = useSearchParams();
  const router = useRouter();
  const preselected = getTemplate(params.get("template") ?? "")?.slug;
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    control,
    formState: { errors },
  } = useForm<NewWeddingInput>({
    resolver: zodResolver(newWeddingSchema),
    defaultValues: {
      templateSlug: preselected ?? "",
      partnerOne: "",
      partnerTwo: "",
      weddingDate: "",
      venueCity: "",
    },
  });
  const values = useWatch({ control });
  const selected = getTemplate(values.templateSlug ?? "");

  const onSubmit = handleSubmit((input) => {
    setSubmitting(true);
    try {
      const wedding = createWedding(input, { id: crypto.randomUUID(), now: new Date() });
      getRepository().save(wedding);
      toast.success("Invitation created", { description: "Next, add your families and functions." });
      router.push(`/dashboard/weddings/${wedding.id}`);
    } catch (err) {
      setSubmitting(false);
      toast.error(err instanceof StorageError ? err.message : "Something went wrong creating your invitation.");
    }
  });

  return (
    <div className="mx-auto max-w-[1100px] px-4 py-8 sm:px-6 sm:py-10">
      <Link href="/dashboard" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-rose-dark">
        <ArrowLeft className="size-4" aria-hidden /> My invitations
      </Link>
      <h1 className="mt-3 font-display text-4xl font-medium">New invitation</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Start with the basics — you can change everything, including the design, later.
      </p>

      <form onSubmit={onSubmit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_340px]">
        <div className="space-y-10">
          <fieldset>
            <legend className="font-display text-2xl font-medium">1. Choose a design</legend>
            {errors.templateSlug && (
              <p className="mt-1 text-sm text-destructive" role="alert">
                Pick a design to start with.
              </p>
            )}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {templates.map((t) => {
                const checked = values.templateSlug === t.slug;
                return (
                  <label
                    key={t.slug}
                    className={cn(
                      "relative cursor-pointer rounded-xl border bg-surface p-2 transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                      checked ? "border-rose-dark ring-1 ring-rose-dark" : "border-line hover:border-rose",
                    )}
                  >
                    <input
                      type="radio"
                      value={t.slug}
                      className="sr-only"
                      {...register("templateSlug")}
                      onChange={() => setValue("templateSlug", t.slug, { shouldValidate: true })}
                      checked={checked}
                    />
                    <InvitationCard
                      template={t}
                      content={{
                        ...sampleFor(t),
                        partnerOne: values.partnerOne || sampleFor(t).partnerOne,
                        partnerTwo: values.partnerTwo || sampleFor(t).partnerTwo,
                      }}
                      className="rounded-lg"
                    />
                    <span className="mt-2 block truncate text-sm font-medium">{t.name}</span>
                    <span className="block text-xs text-muted-foreground">{formatPrice(t.pricePaise)}</span>
                    {checked && (
                      <span className="absolute right-3 top-3 flex size-6 items-center justify-center rounded-full bg-rose-dark text-white">
                        <Check className="size-4" aria-hidden />
                      </span>
                    )}
                  </label>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-5">
            <legend className="font-display text-2xl font-medium">2. The couple</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field id="partnerOne" label="First name" error={errors.partnerOne?.message}>
                <Input {...fieldAria("partnerOne", errors.partnerOne?.message)} autoComplete="off" {...register("partnerOne")} />
              </Field>
              <Field id="partnerTwo" label="Second name" error={errors.partnerTwo?.message}>
                <Input {...fieldAria("partnerTwo", errors.partnerTwo?.message)} autoComplete="off" {...register("partnerTwo")} />
              </Field>
              <Field id="weddingDate" label="Wedding date" optional error={errors.weddingDate?.message}>
                <Input type="date" {...fieldAria("weddingDate", errors.weddingDate?.message)} {...register("weddingDate")} />
              </Field>
              <Field id="venueCity" label="City" optional error={errors.venueCity?.message}>
                <Input
                  placeholder="e.g. Udaipur"
                  {...fieldAria("venueCity", errors.venueCity?.message)}
                  {...register("venueCity")}
                />
              </Field>
            </div>
          </fieldset>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">Preview</p>
            {selected ? (
              <>
                <InvitationCard
                  template={selected}
                  content={{
                    ...sampleFor(selected),
                    partnerOne: values.partnerOne || "Your name",
                    partnerTwo: values.partnerTwo || "Partner",
                    dateLabel: formatDateLabel(values.weddingDate ?? "") || "Your wedding date",
                    timeLabel: "",
                    venueName: "Your venue",
                    venueCity: values.venueCity || "City",
                  }}
                  className="mt-3 rounded-xl shadow-[0_20px_40px_-25px_rgb(0_0_0/0.5)]"
                />
                <p className="mt-3 text-sm">
                  <span className="font-medium">{selected.name}</span>{" "}
                  <span className="text-muted-foreground">· {formatPrice(selected.pricePaise)}</span>
                </p>
              </>
            ) : (
              <p className="mt-3 rounded-xl border border-dashed border-line px-4 py-16 text-center text-sm text-muted-foreground">
                Choose a design to see it here.
              </p>
            )}
            <Button type="submit" size="lg" className="mt-5 w-full" disabled={submitting}>
              {submitting && <Loader2 className="animate-spin" aria-hidden />}
              Create invitation
            </Button>
            <p className="mt-2 text-center text-xs text-muted-foreground">Free to design. You pay only when you publish.</p>
          </div>
        </aside>
      </form>
    </div>
  );
}
