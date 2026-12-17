import type { Metadata } from "next";
import { Suspense } from "react";
import { NewWeddingForm } from "@/features/weddings/components/new-wedding-form";

export const metadata: Metadata = { title: "New invitation" };

export default function NewWeddingPage() {
  return (
    <Suspense fallback={<div className="mx-auto h-[70vh] max-w-[1100px] animate-pulse px-6 py-10" aria-busy="true" />}>
      <NewWeddingForm />
    </Suspense>
  );
}
