import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Logo } from "@/components/site/logo";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <Logo />
      <p className="mt-12 font-display text-8xl text-rose">404</p>
      <h1 className="mt-2 font-display text-4xl font-medium">This page has wandered off</h1>
      <p className="mt-3 max-w-md text-muted-foreground">
        The page you&apos;re looking for doesn&apos;t exist, or the invitation is no longer published.
      </p>
      <div className="mt-8 flex gap-3">
        <Link href="/" className={buttonVariants()}>
          Go home
        </Link>
        <Link href="/explore" className={buttonVariants({ variant: "outline" })}>
          Explore designs
        </Link>
      </div>
    </main>
  );
}
