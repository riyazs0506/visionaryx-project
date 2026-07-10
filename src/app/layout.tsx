import type { Metadata } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import SpaceCursor from "@/components/SpaceCursor";
import GalaxyBackground from "@/components/GalaxyBackground";
import Preloader from "@/components/Preloader";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const interTight = Inter_Tight({
  variable: "--font-inter-tight",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  title: "Projects — Visionary X",
  description:
    "The Visionary X mission log — cinematic real-estate reels, 6M-view content engines, Gen-AI ad labs, AI films and 3D immersive web. Proof, not promises.",
  keywords: [
    "Visionary X projects",
    "portfolio",
    "gen ai ads",
    "ai films",
    "performance marketing case studies",
    "3d websites",
  ],
  openGraph: {
    title: "Projects — Visionary X",
    description:
      "Missions that left orbit: the work behind the numbers.",
    type: "website",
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
      className={`${inter.variable} ${interTight.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-carbon text-ivory">
        <div className="vx-scroll-progress" aria-hidden />
        <Preloader />
        <GalaxyBackground />
        <SmoothScroll>
          <SpaceCursor />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
