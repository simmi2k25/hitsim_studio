import type { Metadata } from "next";
import { AccountsComingSoon } from "@/components/site/accounts-coming-soon";

export const metadata: Metadata = { title: "Create your account", robots: { index: false } };

export default function RegisterPage() {
  return <AccountsComingSoon title="Create your invitation" />;
}
