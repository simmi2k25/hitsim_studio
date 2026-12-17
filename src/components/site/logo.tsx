import Link from "next/link";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" className={`group inline-flex items-baseline gap-2 ${className}`} aria-label="Hitsim Studio home">
      <span className="font-display text-2xl font-semibold tracking-[0.06em] text-charcoal">Hitsim</span>
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.35em] text-rose-dark">Studio</span>
    </Link>
  );
}
