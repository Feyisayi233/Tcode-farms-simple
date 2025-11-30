import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { WhatsAppButton } from "@/components/whatsapp-button";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Tcode Farms | Layer Farm Lagos | Buy Eggs Lagos | Point of Lay Birds Imota",
  description:
    "Tcode Farms - One of the largest layer farms in Lagos State. We supply 110 crates of fresh eggs daily to Lagos. Located in Oriokuta, Imota. Buy table eggs, point-of-lay birds, and farm consulting services.",
  keywords: [
    "layer farm Lagos",
    "buy eggs Lagos",
    "point of lay birds Imota",
    "Tcode Farms",
    "poultry farm Lagos",
    "fresh eggs Nigeria",
    "layer birds Lagos",
    "farm consulting Lagos",
  ],
  openGraph: {
    title: "Tcode Farms | From Hatch to Harvest – We Deliver Excellence",
    description:
      "One of the largest layer farms in Lagos State. Supplying 110 crates daily to Lagos. 15 years in business.",
    type: "website",
    locale: "en_NG",
    siteName: "Tcode Farms",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tcode Farms | Layer Farm Lagos",
    description:
      "One of the largest layer farms in Lagos State. Supplying fresh eggs daily.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <Navigation />
        <main className="min-h-screen">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}

