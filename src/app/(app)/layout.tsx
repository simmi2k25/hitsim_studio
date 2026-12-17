import type { Metadata } from "next";
import { AppHeader } from "@/components/app/app-header";
import { PreviewModeBanner } from "@/components/app/preview-mode-banner";
import { Toaster } from "@/components/ui/sonner";

export const metadata: Metadata = {
  title: { default: "My invitations", template: "%s · Hitsim Studio" },
  robots: { index: false, follow: false },
};

/** The signed-in workspace. Functional and quiet — the invitation is the star. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col bg-ivory">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2"
      >
        Skip to content
      </a>
      <AppHeader />
      <PreviewModeBanner />
      <main id="main" className="flex-1">
        {children}
      </main>
      <Toaster position="bottom-center" richColors closeButton />
    </div>
  );
}
