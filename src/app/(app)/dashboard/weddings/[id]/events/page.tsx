import type { Metadata } from "next";
import { WeddingRoute } from "@/features/weddings/components/wedding-workspace";
import { EventsManager } from "@/features/weddings/components/events-manager";

export const metadata: Metadata = { title: "Events" };

export default function WeddingEventsPage() {
  return (
    <WeddingRoute>
      <EventsManager />
    </WeddingRoute>
  );
}
