import { PageLoader } from "@/components/layout/PageLoader";
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AMDIS | ASEAN Mineral Database & Geospatial Information System",
  description:
    "ASEAN Mineral Database and Geospatial Information System (AMDIS) — a regional platform for mineral resource information, geospatial intelligence, and sustainable investment across Southeast Asia.",
  keywords: [
    "AMDIS",
    "ASEAN",
    "mineral database",
    "geospatial",
    "GIS",
    "mineral resources",
    "Southeast Asia",
    "mining investment",
    "geological survey",
  ],
  authors: [{ name: "ASEAN Minerals Cooperation / GSJ / CCOP" }],
  openGraph: {
    title: "AMDIS | ASEAN Mineral Database & Geospatial Information System",
    description:
      "Regional platform for mineral resource information and geospatial intelligence across ASEAN member states.",
    type: "website",
    locale: "en_US",
    siteName: "AMDIS",
  },
  twitter: {
    card: "summary_large_image",
    title: "AMDIS | ASEAN Mineral Database & Geospatial Information System",
    description:
      "Access integrated geological and mineral resource information across Southeast Asia.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[200] focus:px-4 focus:py-2 focus:bg-white focus:text-primary focus:rounded-lg focus:font-semibold"
        >
          Skip to main content
        </a>
        <PageLoader />
        {children}
      </body>
    </html>
  );
}
