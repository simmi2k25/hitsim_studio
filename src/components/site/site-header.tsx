import Link from "next/link";
import { Menu } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "./logo";

export const marketingNav = [
  { href: "/explore", label: "Explore" },
  { href: "/how-it-works", label: "How It Works" },
  { href: "/pricing", label: "Pricing" },
  { href: "/faq", label: "FAQ" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-ivory/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-content items-center justify-between gap-4 px-5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 md:flex">
          {marketingNav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Link href="/login" className={buttonVariants({ variant: "ghost", size: "sm" })}>
            Sign In
          </Link>
          <Link href="/explore" className={buttonVariants({ size: "sm" })}>
            Create Invitation
          </Link>
        </div>

        {/* Mobile drawer: <details> works without client JavaScript */}
        <details className="group relative md:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer list-none items-center justify-center rounded-md hover:bg-blush/50 [&::-webkit-details-marker]:hidden"
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" aria-hidden />
          </summary>
          <div className="absolute right-0 top-12 w-64 rounded-[var(--radius-card)] border border-line bg-surface p-3 shadow-xl">
            <nav aria-label="Mobile" className="flex flex-col">
              {marketingNav.map((item) => (
                <Link key={item.href} href={item.href} className="rounded-md px-3 py-2.5 text-sm hover:bg-blush/40">
                  {item.label}
                </Link>
              ))}
              <Link href="/login" className="rounded-md px-3 py-2.5 text-sm hover:bg-blush/40">
                Sign In
              </Link>
            </nav>
            <Link href="/explore" className={buttonVariants({ className: "mt-2 w-full" })}>
              Create Invitation
            </Link>
          </div>
        </details>
      </div>
    </header>
  );
}
