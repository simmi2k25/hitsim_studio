import Link from "next/link";
import { LayoutGrid, Sparkles } from "lucide-react";
import { Logo } from "@/components/site/logo";

export function AppHeader() {
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-surface/95 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-[1400px] items-center justify-between gap-4 px-4 sm:px-6">
        <Logo className="[&>span:first-child]:text-xl" />
        <nav aria-label="Workspace" className="flex items-center gap-1 text-sm">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground hover:bg-cream hover:text-charcoal"
          >
            <LayoutGrid className="size-4" aria-hidden />
            <span className="hidden sm:inline">My invitations</span>
            <span className="sm:hidden">Mine</span>
          </Link>
          <Link
            href="/explore"
            className="flex items-center gap-2 rounded-md px-3 py-2 text-muted-foreground hover:bg-cream hover:text-charcoal"
          >
            <Sparkles className="size-4" aria-hidden />
            <span className="hidden sm:inline">Browse designs</span>
            <span className="sm:hidden">Designs</span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
