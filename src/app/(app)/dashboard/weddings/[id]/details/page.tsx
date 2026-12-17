import type { Metadata } from "next";
import { WeddingRoute } from "@/features/weddings/components/wedding-workspace";
import { DetailsForm } from "@/features/weddings/components/details-form";

export const metadata: Metadata = { title: "Details" };

export default function WeddingDetailsPage() {
  return (
    <WeddingRoute>
      <DetailsForm />
    </WeddingRoute>
  );
}
