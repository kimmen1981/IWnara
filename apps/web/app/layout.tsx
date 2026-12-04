import type { Metadata } from "next";
import localFont from "next/font/local";
import { siteConfig } from "@/lib/site-config";
import { pageMetadata, publicIndexing } from "@/lib/seo";
import "./globals.css";

const montserrat = localFont({
  src: "../public/brand/montserrat.woff2", variable: "--font-montserrat",
  weight: "100 900", style: "normal", display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  ...pageMetadata("/", siteConfig.title, siteConfig.description),
  robots: { index: publicIndexing, follow: publicIndexing },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sv" className={montserrat.variable}><body>{children}</body></html>;
}
