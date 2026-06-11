import type { Metadata } from "next";
import { Archivo, Space_Grotesk } from "next/font/google";
import { site } from "@/content/site";
import SmoothScroll from "@/components/providers/SmoothScroll";
import Preloader from "@/components/ui/Preloader";
import Cursor from "@/components/ui/Cursor";
import "./globals.css";

/*
 * next/font downloads at build time and self-hosts the subsetted woff2 —
 * zero runtime requests to any CDN.
 *
 * Archivo: variable display face. The `wdth` axis is loaded so headlines
 * can animate width (the kinetic-type effect) — see `.display-expanded`.
 * Space Grotesk: body face; its tabular figures keep count-ups steady.
 */
const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-archivo",
  display: "swap",
});

const grotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.meta.url),
  title: site.meta.title,
  description: site.meta.description,
  openGraph: {
    title: site.meta.title,
    description: site.meta.description,
    type: "website",
    locale: "en_CA",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${archivo.variable} ${grotesk.variable} bg-bg font-body text-fg antialiased`}
      >
        <SmoothScroll>
          <Preloader />
          <Cursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
