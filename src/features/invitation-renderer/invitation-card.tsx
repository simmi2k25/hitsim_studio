import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { InvitationContent, TemplateDefinition } from "@/lib/templates";
import { TemplateArt } from "./art";

/**
 * Name styles. `size` is the preferred size in cqw (card-width units); `charWidth`
 * is the font's average glyph width in em, used to shrink long names to fit.
 */
const nameStyles: Record<TemplateDefinition["theme"]["nameFont"], { className: string; size: number; charWidth: number }> = {
  display: { className: "font-display font-semibold uppercase tracking-[0.08em]", size: 10, charWidth: 0.78 },
  script: { className: "font-script", size: 14, charWidth: 0.5 },
  editorial: { className: "font-editorial italic", size: 10.5, charWidth: 0.55 },
};

/**
 * Largest size (cqw) at which the longer name fits on one line of the text area,
 * never above the design's preferred size and never below a legible minimum.
 */
export function fitNameSize(names: string[], style: { size: number; charWidth: number }, inset: number) {
  const available = (100 - 2 * inset) * 0.94; // small safety margin
  const longest = Math.max(1, ...names.map((n) => n.trim().length));
  return Math.max(style.size * 0.55, Math.min(style.size, available / (longest * style.charWidth)));
}

/**
 * The 9:16 invitation "card" — the cover a guest sees first.
 * Pure and server-renderable: used for gallery thumbnails, template previews,
 * the editor preview and the published page.
 */
export function InvitationCard({
  template,
  content,
  className,
  as: Tag = "div",
}: {
  template: TemplateDefinition;
  content: InvitationContent;
  className?: string;
  as?: "div" | "section";
}) {
  const { theme, textArea } = template;
  const names = nameStyles[theme.nameFont];
  const nameSize = `${fitNameSize([content.partnerOne, content.partnerTwo], names, textArea.inset).toFixed(2)}cqw`;
  const area: CSSProperties = {
    top: `${textArea.top}%`,
    bottom: `${100 - textArea.bottom}%`,
    left: `${textArea.inset}%`,
    right: `${textArea.inset}%`,
    color: theme.ink,
  };

  return (
    <Tag className={cn("invite-card relative aspect-[9/16] w-full overflow-hidden", className)}>
      <TemplateArt art={template.art} />
      <div className="absolute flex flex-col items-center justify-center text-center" style={area}>
        {content.blessing && (
          <p className="mb-[2.5cqw] font-display" style={{ fontSize: "3.6cqw", color: theme.accent }}>
            {content.blessing}
          </p>
        )}
        <p
          className="font-sans uppercase"
          style={{ fontSize: "2.7cqw", letterSpacing: "0.22em", color: theme.soft }}
        >
          {content.heading}
        </p>
        <p className={cn("mt-[3cqw] leading-[1.05]", names.className)} style={{ fontSize: nameSize }}>
          {content.partnerOne}
        </p>
        <p className="font-script leading-none" style={{ fontSize: "7.5cqw", color: theme.accent }}>
          {content.joiner}
        </p>
        <p className={cn("leading-[1.05]", names.className)} style={{ fontSize: nameSize }}>
          {content.partnerTwo}
        </p>
        <svg viewBox="0 0 120 10" className="my-[3cqw] w-[34cqw]" aria-hidden="true">
          <line x1="0" y1="5" x2="48" y2="5" stroke={theme.accent} strokeWidth="0.8" />
          <path d="M60 1 L64 5 L60 9 L56 5 Z" fill={theme.accent} />
          <line x1="72" y1="5" x2="120" y2="5" stroke={theme.accent} strokeWidth="0.8" />
        </svg>
        <p className="font-display font-semibold" style={{ fontSize: "4.6cqw" }}>
          {content.dateLabel}
        </p>
        <p className="mt-[1cqw] font-sans" style={{ fontSize: "3cqw", color: theme.soft }}>
          {content.timeLabel}
        </p>
        <p className="mt-[2.5cqw] font-display font-medium" style={{ fontSize: "4.2cqw" }}>
          {content.venueName}
        </p>
        <p className="font-sans uppercase" style={{ fontSize: "2.6cqw", letterSpacing: "0.2em", color: theme.soft }}>
          {content.venueCity}
        </p>
      </div>
    </Tag>
  );
}
