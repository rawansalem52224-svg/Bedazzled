import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Ticker } from "@/components/Ticker";
import { CursorAurora } from "@/components/CursorAurora";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
});

// TODO: replace with the real production domain once this site is deployed —
// required for social-share previews (Open Graph / Twitter cards) to resolve
// correctly. Using a placeholder for now so metadata is well-formed.
const siteUrl = "https://bedazzled.org";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Bedazzled | South Riding, VA",
  description:
    "A nonprofit raising awareness for humanitarian and civil rights causes through handcrafted rhinestone art donations and community advocacy.",
  openGraph: {
    title: "Bedazzled",
    description:
      "Stitching awareness, one rhinestone at a time — handcrafted art donations for humanitarian and civil rights causes.",
    url: siteUrl,
    siteName: "Bedazzled",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Bedazzled",
    description:
      "Stitching awareness, one rhinestone at a time — handcrafted art donations for humanitarian and civil rights causes.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${montserrat.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-ivory text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-plum-900 focus:px-4 focus:py-2 focus:text-ivory"
        >
          Skip to main content
        </a>
        <CursorAurora />
        <Ticker />
        <Nav />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
