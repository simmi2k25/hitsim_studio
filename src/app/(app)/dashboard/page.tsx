import type { Metadata } from "next";
import { WeddingsHome } from "@/features/weddings/components/weddings-home";

export const metadata: Metadata = { title: "My invitations" };

export default function DashboardPage() {
  return <WeddingsHome />;
}
