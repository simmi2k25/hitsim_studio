import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Phone bezel; children scroll inside the screen */
export function PhoneFrame({
  children,
  className,
  scroll = false,
  label,
}: {
  children: ReactNode;
  className?: string;
  scroll?: boolean;
  label?: string;
}) {
  return (
    <div
      className={cn(
        "relative mx-auto w-full max-w-[320px] rounded-[2.6rem] border-[10px] border-charcoal bg-charcoal shadow-[0_40px_80px_-40px_rgb(52_49_47/0.6)]",
        className,
      )}
    >
      <div className="absolute left-1/2 top-2 z-20 h-5 w-24 -translate-x-1/2 rounded-full bg-charcoal" aria-hidden />
      {scroll ? (
        <div className="overflow-hidden rounded-[2rem] bg-charcoal pt-7">
          <div className="h-[580px] overflow-y-auto overscroll-contain bg-white" tabIndex={0} role="region" aria-label={label}>
            {children}
          </div>
        </div>
      ) : (
        <div className="overflow-hidden rounded-[2rem] bg-white">{children}</div>
      )}
    </div>
  );
}

/** Desktop browser window; children scroll inside */
export function BrowserFrame({ children, url, label }: { children: ReactNode; url: string; label: string }) {
  return (
    <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-[0_40px_80px_-40px_rgb(52_49_47/0.5)]">
      <div className="flex items-center gap-2 border-b border-line bg-cream/60 px-4 py-2.5" aria-hidden>
        <span className="size-2.5 rounded-full bg-[#e5a59f]" />
        <span className="size-2.5 rounded-full bg-[#e8cf98]" />
        <span className="size-2.5 rounded-full bg-[#b5c8a6]" />
        <span className="ml-3 flex-1 truncate rounded-md bg-surface px-3 py-1 text-xs text-muted-foreground">{url}</span>
      </div>
      <div className="h-[620px] overflow-y-auto overscroll-contain" tabIndex={0} role="region" aria-label={label}>
        {children}
      </div>
    </div>
  );
}
