import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/data/portfolio";
import "./globals.css";

const display = localFont({ src: "./fonts/space-grotesk.woff2", weight: "300 700", variable: "--display", display: "swap" });
const body = localFont({ src: "./fonts/manrope.woff2", weight: "200 800", variable: "--body", display: "swap" });
const mono = localFont({ src: "./fonts/ibm-plex-mono.woff2", weight: "400", variable: "--mono", display: "swap", preload: false });
const title = `${profile.name} | ${profile.role}`;
const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
const description = "Explore Nguyen Van Quang’s fullstack engineering portfolio, from Java and Spring Boot services to React and Next.js interfaces.";
export const metadata: Metadata = {
  title, description,
  icons: { icon: "/nq.svg" },
  metadataBase: origin ? new URL(origin) : null,
  alternates: origin ? { canonical: origin } : undefined,
  openGraph: { title, description, type: "profile", url: origin, images: origin ? [{ url: new URL("/portfolio-preview.png", origin), width: 1200, height: 630, alt: "Nguyen Van Quang and the four-layer Architecture Core" }] : undefined },
};
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
    <head><link rel="preload" as="image" href="/core/poster.svg" fetchPriority="high"/></head>
    <body>{children}</body>
  </html>;
}
