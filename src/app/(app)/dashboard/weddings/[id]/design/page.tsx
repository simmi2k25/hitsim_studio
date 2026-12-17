import type { Metadata } from "next";
import { WeddingRoute } from "@/features/weddings/components/wedding-workspace";
import { DesignEditor } from "@/features/weddings/components/design-editor";

export const metadata: Metadata = { title: "Design" };

export default function WeddingDesignPage() {
  return (
    <WeddingRoute>
      <DesignEditor />
    </WeddingRoute>
  );
}
