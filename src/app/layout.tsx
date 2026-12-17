import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"] });
const script = Great_Vibes({ variable: "--font-script", subsets: ["latin"], weight: "400" });

const appUrl = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "Hitsim Studio — Digital wedding invitations & wedding websites",
    template: "%s · Hitsim Studio",
  },
  description:
    "Every love story deserves a beautiful invitation. Choose a design, personalise it, and share one elegant link with RSVP for every function.",
  openGraph: { siteName: "Hitsim Studio", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={cn("h-full antialiased", inter.variable, cormorant.variable, playfair.variable, script.variable)}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
