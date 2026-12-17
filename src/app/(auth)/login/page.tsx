import type { Metadata } from "next";
import { AccountsComingSoon } from "@/components/site/accounts-coming-soon";

export const metadata: Metadata = { title: "Sign in", robots: { index: false } };

export default function LoginPage() {
  return <AccountsComingSoon title="Welcome back" />;
}
