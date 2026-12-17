import { Logo } from "@/components/site/logo";
import { InvitationCard } from "@/features/invitation-renderer/invitation-card";
import { getTemplate, sampleFor } from "@/lib/templates";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  const t = getTemplate("ivory-whisper")!;
  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <Logo />
        <main id="main" className="flex flex-1 items-center justify-center py-12">
          <div className="w-full max-w-sm">{children}</div>
        </main>
      </div>
      <div
        className="relative hidden items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,var(--hs-blush),var(--hs-cream))] lg:flex"
        aria-hidden="true"
      >
        <div className="w-[300px] -rotate-3 overflow-hidden rounded-2xl shadow-[0_40px_80px_-40px_rgb(52_49_47/0.6)]">
          <InvitationCard template={t} content={sampleFor(t)} />
        </div>
      </div>
    </div>
  );
}
