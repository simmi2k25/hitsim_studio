import Link from "next/link";
import { Clock } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

/** Phase 1 placeholder: sign-in and sign-up are built in Phase 2. */
export function AccountsComingSoon({ title }: { title: string }) {
  return (
    <div>
      <h1 className="font-display text-4xl font-medium">{title}</h1>
      <div className="mt-6 rounded-[var(--radius-card)] border border-line bg-surface p-6" role="status">
        <Clock className="size-6 text-rose-dark" aria-hidden />
        <p className="mt-3 font-medium">Accounts are opening soon</p>
        <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
          Sign-up and sign-in are being finished. Until then you can browse every design and start customising one —
          your drafts are saved in this browser.
        </p>
      </div>
      <Link href="/dashboard" className={buttonVariants({ size: "lg", className: "mt-6 w-full" })}>
        Try the editor in preview mode
      </Link>
      <Link href="/explore" className={buttonVariants({ size: "lg", variant: "outline", className: "mt-3 w-full" })}>
        Browse designs
      </Link>
      <Link href="/" className="mt-4 block text-center text-sm text-muted-foreground hover:text-rose-dark">
        Back to home
      </Link>
    </div>
  );
}
