import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Sora, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { site, profile } from "@/lib/data";
import { Grain } from "@/components/background/Grain";
import { CustomCursor } from "@/components/ui/CustomCursor";

// Display: distinctive geometric grotesk for headings.
const display = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});
// Body: clean, modern sans.
const sans = Sora({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
  weight: ["300", "400", "500", "600"],
});
// Mono: labels, code, captions.
const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s · Abdelrahman Ahmed",
  },
  description: site.description,
  keywords: [
    "Abdelrahman Ahmed",
    "AI Engineer",
    "Machine Learning",
    "Quantitative Finance",
    "Quant",
    "University of Leeds",
    "Computer Science",
    "Abu Dhabi",
    "RAG",
    "LangChain",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: site.url }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "en_US",
    url: site.url,
    title: site.title,
    description: site.description,
    siteName: profile.name,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  alternates: { canonical: site.url },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body className="min-h-screen antialiased">
        {/* Decorative layers (below content) */}
        <Grain />
        {/* Custom cursor (pointer + non-reduced-motion only) */}
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
