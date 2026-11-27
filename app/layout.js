import { Inter } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import Cursor from "@/components/Cursor";
import OjdznCredit from "@/components/OjdznCredit";
import Preloader, { preloadScript } from "@/components/Preloader";
import { artist } from "@/data/site";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata = {
  title: { default: `${artist.name} — ${artist.role}`, template: `%s — ${artist.name}` },
  description: `${artist.fullName} (@${artist.handle}) is a Nigerian painter working in impasto with the palette knife. ${artist.tagline}: identity, womanhood, strength and transformation.`,
  openGraph: {
    title: `${artist.name} — ${artist.role}`,
    description: artist.tagline,
    images: ["/works/unwritten-chapters.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: preloadScript }} />
      </head>
      <body className="font-sans antialiased">
        <div className="scroll-progress fixed inset-x-0 top-0 z-[55] h-[3px] bg-accent" aria-hidden />
        <Preloader />
        <SiteHeader />
        <Cursor />
        {children}
        <OjdznCredit from="sadiqabimbola" />
      </body>
    </html>
  );
}
