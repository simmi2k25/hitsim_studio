"use client";

import { useId, useState, type ReactNode } from "react";
import { ArrowDown, ArrowUp, Check, Lock, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { BrowserFrame, PhoneFrame } from "@/components/site/device-frames";
import { PreviewSwitcher } from "@/components/site/preview-switcher";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { WeddingSite } from "@/features/invitation-renderer/wedding-site";
import { cn } from "@/lib/utils";
import { SECTION_LABELS, formatPrice, getTemplate, templates, type SectionType } from "@/lib/templates";
import {
  isPinned,
  moveSection,
  sectionsForTemplate,
  toInvitationContent,
  toRenderTemplate,
  type Wedding,
} from "../model";
import { useWorkspace } from "./wedding-workspace";

const ACCENTS = [
  { value: "#9e6664", name: "Rose" },
  { value: "#b08a3e", name: "Antique gold" },
  { value: "#8a2f3a", name: "Maroon" },
  { value: "#2f5d50", name: "Emerald" },
  { value: "#34466b", name: "Navy" },
  { value: "#a0522d", name: "Terracotta" },
] as const;

export function DesignEditor() {
  const { wedding, save } = useWorkspace();
  const [savedAt, setSavedAt] = useState<string | null>(null);
  const template = getTemplate(wedding.design.templateSlug)!;
  const renderTemplate = toRenderTemplate(wedding);
  const content = toInvitationContent(wedding);

  const apply = (change: (w: Wedding) => Wedding) => {
    const r = save(change);
    if (r.ok) setSavedAt(r.wedding.updatedAt);
    else toast.error(r.message);
  };

  const setDesign = (patch: Partial<Wedding["design"]>) => apply((w) => ({ ...w, design: { ...w.design, ...patch } }));

  return (
    <div className="mx-auto grid max-w-[1400px] gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[360px_1fr]">
      <div className="space-y-6">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground" aria-live="polite">
            {savedAt ? "Changes saved automatically." : "Changes save automatically."}
          </p>
          <a href="#design-preview" className="text-sm font-medium text-rose-dark underline-offset-4 hover:underline lg:hidden">
            See preview ↓
          </a>
        </div>

        <TemplatePicker
          current={template.slug}
          onPick={(slug) => {
            const next = getTemplate(slug)!;
            setDesign({ templateSlug: slug, sections: sectionsForTemplate(next, wedding.design.sections) });
            toast.success(`Switched to ${next.name}`, { description: "Your names, functions and story came with you." });
          }}
        />

        <AccentPicker
          value={wedding.design.accent}
          templateAccent={template.theme.accent}
          onChange={(accent) => setDesign({ accent })}
        />

        <SectionList
          sections={wedding.design.sections}
          onToggle={(type, visible) =>
            setDesign({ sections: wedding.design.sections.map((s) => (s.type === type ? { ...s, visible } : s)) })
          }
          onMove={(type, dir) => setDesign({ sections: moveSection(wedding.design.sections, type, dir) })}
        />
      </div>

      <div id="design-preview" className="min-w-0 scroll-mt-20 lg:sticky lg:top-20 lg:self-start">
        <PreviewSwitcher
          card={
            <div className="mx-auto max-w-[360px]">
              <InvitationCard template={renderTemplate} content={content} className="rounded-2xl shadow-[0_30px_60px_-30px_rgb(0_0_0/0.45)]" />
            </div>
          }
          mobile={
            <PhoneFrame scroll label="Mobile website preview">
              <WeddingSite template={renderTemplate} content={content} idPrefix="em" />
            </PhoneFrame>
          }
          desktop={
            <BrowserFrame url="hitsim.studio/wedding/your-link" label="Desktop website preview">
              <WeddingSite template={renderTemplate} content={content} idPrefix="ed" />
            </BrowserFrame>
          }
        />
      </div>
    </div>
  );
}

function Panel({ title, description, children }: { title: string; description?: string; children: ReactNode }) {
  return (
    <section className="rounded-[var(--radius-card)] border border-line bg-surface p-5">
      <h2 className="font-display text-2xl font-medium">{title}</h2>
      {description && <p className="mt-1 text-sm text-muted-foreground">{description}</p>}
      <div className="mt-4">{children}</div>
    </section>
  );
}

function TemplatePicker({ current, onPick }: { current: string; onPick: (slug: string) => void }) {
  const name = useId();
  return (
    <Panel title="Design" description="Switch any time — your content stays.">
      <fieldset>
        <legend className="sr-only">Choose a design</legend>
        <div className="grid grid-cols-4 gap-2">
          {templates.map((t) => {
            const checked = t.slug === current;
            return (
              <label
                key={t.slug}
                title={`${t.name} · ${formatPrice(t.pricePaise)}`}
                className={cn(
                  "relative cursor-pointer overflow-hidden rounded-lg border-2 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring",
                  checked ? "border-rose-dark" : "border-transparent hover:border-rose",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  value={t.slug}
                  checked={checked}
                  onChange={() => onPick(t.slug)}
                  className="sr-only"
                  aria-label={`${t.name}, ${formatPrice(t.pricePaise)}`}
                />
                <InvitationCard template={t} content={{ ...placeholderContent }} />
                {checked && (
                  <span className="absolute right-1 top-1 flex size-5 items-center justify-center rounded-full bg-rose-dark text-white">
                    <Check className="size-3" aria-hidden />
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </fieldset>
      <p className="mt-3 text-sm">
        <span className="font-medium">{getTemplate(current)?.name}</span>{" "}
        <span className="text-muted-foreground">· {formatPrice(getTemplate(current)?.pricePaise ?? 0)}</span>
      </p>
    </Panel>
  );
}

/** Tiny thumbnails don't need real names — keep them light and uniform. */
const placeholderContent = {
  heading: "",
  partnerOne: "R",
  partnerTwo: "D",
  joiner: "&",
  dateLabel: "",
  timeLabel: "",
  venueName: "",
  venueCity: "",
  story: "",
  families: [],
  events: [],
};

function AccentPicker({
  value,
  templateAccent,
  onChange,
}: {
  value: string;
  templateAccent: string;
  onChange: (v: string) => void;
}) {
  const custom = useId();
  const effective = value || templateAccent;
  return (
    <Panel title="Accent colour" description="Used for names’ ornaments, buttons and highlights.">
      <div role="radiogroup" aria-label="Accent colour" className="flex flex-wrap gap-2">
        <Swatch color={templateAccent} label="Design default" selected={!value} onSelect={() => onChange("")} />
        {ACCENTS.filter((a) => a.value.toLowerCase() !== templateAccent.toLowerCase()).map((a) => (
          <Swatch
            key={a.value}
            color={a.value}
            label={a.name}
            selected={value.toLowerCase() === a.value}
            onSelect={() => onChange(a.value)}
          />
        ))}
      </div>
      <div className="mt-4 flex items-center gap-3">
        <label htmlFor={custom} className="text-sm text-muted-foreground">
          Custom
        </label>
        <input
          id={custom}
          type="color"
          value={effective}
          onChange={(e) => onChange(e.target.value)}
          className="h-9 w-14 cursor-pointer rounded-md border border-line bg-surface p-1"
        />
        {value && (
          <Button variant="ghost" size="sm" onClick={() => onChange("")}>
            <RotateCcw aria-hidden /> Reset
          </Button>
        )}
      </div>
    </Panel>
  );
}

function Swatch({ color, label, selected, onSelect }: { color: string; label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      aria-label={label}
      title={label}
      onClick={onSelect}
      className={cn(
        "flex size-9 items-center justify-center rounded-full ring-offset-2 ring-offset-surface transition-shadow",
        selected ? "ring-2 ring-charcoal" : "hover:ring-2 hover:ring-line",
      )}
      style={{ background: color }}
    >
      {selected && <Check className="size-4 text-white drop-shadow" aria-hidden />}
    </button>
  );
}

function SectionList({
  sections,
  onToggle,
  onMove,
}: {
  sections: Wedding["design"]["sections"];
  onToggle: (type: SectionType, visible: boolean) => void;
  onMove: (type: SectionType, dir: -1 | 1) => void;
}) {
  const movable = sections.filter((s) => !isPinned(s.type));
  return (
    <Panel title="Sections" description="Show, hide and reorder what guests see.">
      <ol className="divide-y divide-line">
        {sections.map((s) => {
          const pinned = isPinned(s.type);
          const idx = movable.findIndex((m) => m.type === s.type);
          const label = SECTION_LABELS[s.type];
          return (
            <li key={s.type} className="flex items-center gap-2 py-2.5">
              {pinned ? (
                <Lock className="size-4 text-muted-foreground" aria-label="Always shown" />
              ) : (
                <Switch
                  checked={s.visible}
                  onCheckedChange={(v) => onToggle(s.type, v)}
                  aria-label={`Show ${label}`}
                />
              )}
              <span className={cn("flex-1 text-sm", !s.visible && "text-muted-foreground line-through")}>{label}</span>
              {!pinned && (
                <span className="flex">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    aria-label={`Move ${label} up`}
                    disabled={idx <= 0}
                    onClick={() => onMove(s.type, -1)}
                  >
                    <ArrowUp aria-hidden />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="size-8"
                    aria-label={`Move ${label} down`}
                    disabled={idx === movable.length - 1}
                    onClick={() => onMove(s.type, 1)}
                  >
                    <ArrowDown aria-hidden />
                  </Button>
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </Panel>
  );
}
