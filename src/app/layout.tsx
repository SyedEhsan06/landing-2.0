import type { Metadata } from "next";
import { Geist, Geist_Mono, Bricolage_Grotesque, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { CustomCursor } from "@/components/common/custom-cursor";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://sydinnovations.com"),
  title: {
    default: "SYD Innovations — Product Engineering Studio",
    template: "%s | SYD Innovations",
  },
  description:
    "We Build Software Companies, Not Just Software. We partner with founders and business leaders to engineer, launch, and scale market-ready SaaS products.",
  keywords: [
    "Product Engineering Studio",
    "MVP Development",
    "SaaS Product Development",
    "Custom Software Development",
    "AI Solutions",
    "TraviDesk",
    "PlotCRM",
    "PropertyCRM",
    "ShopOnline",
    "SydLeads",
  ],
  authors: [{ name: "SYD Innovations" }],
  alternates: {
    canonical: "https://sydinnovations.com",
  },
  openGraph: {
    title: "SYD Innovations — Product Engineering Studio",
    description: "We Build Software Companies, Not Just Software.",
    url: "https://sydinnovations.com",
    siteName: "SYD Innovations",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "SYD Innovations Product Engineering Studio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SYD Innovations — Product Engineering Studio",
    description: "We Build Software Companies, Not Just Software.",
    images: ["/og-image.png"],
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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${bricolage.variable} ${jetbrainsMono.variable} h-full antialiased selection:bg-[#FF4A26] selection:text-white`}
    >
      <body className="min-h-full flex flex-col bg-[#F7F6F3] text-[#0A0A0A] font-sans relative overflow-x-hidden">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
