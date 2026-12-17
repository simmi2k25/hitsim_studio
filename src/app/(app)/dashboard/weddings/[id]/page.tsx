import type { Metadata } from "next";
import { WeddingRoute } from "@/features/weddings/components/wedding-workspace";
import { WeddingOverview } from "@/features/weddings/components/wedding-overview";

export const metadata: Metadata = { title: "Overview" };

export default function WeddingOverviewPage() {
  return (
    <WeddingRoute>
      <WeddingOverview />
    </WeddingRoute>
  );
}
