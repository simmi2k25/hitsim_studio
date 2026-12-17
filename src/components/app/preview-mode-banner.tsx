import { Info } from "lucide-react";

/**
 * Honest notice while accounts aren't live: work is saved in this browser only.
 * Removed in Phase 2 when weddings are stored in the database per account.
 */
export function PreviewModeBanner() {
  return (
    <div role="note" className="border-b border-[#e9d9b8] bg-[#fbf4e4] text-[#6b5326]">
      <p className="mx-auto flex max-w-[1400px] items-start gap-2 px-4 py-2 text-xs leading-relaxed sm:items-center sm:px-6 sm:text-sm">
        <Info className="mt-0.5 size-4 shrink-0 sm:mt-0" aria-hidden />
        <span>
          <strong className="font-semibold">Preview mode:</strong> your invitations are saved in this browser only.
          Accounts are coming soon — then your work syncs to your account and you can publish.
        </span>
      </p>
    </div>
  );
}
