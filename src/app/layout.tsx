import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Silkscreen, Unbounded } from "next/font/google";
import "./globals.css";
import { cn } from "@/lib/utils";
import { GameProvider } from "@/components/game/game-provider";
import { SmoothScroll } from "@/components/providers/smooth-scroll";
import { HudHeader } from "@/components/hud/hud-header";
import { SiteFooter } from "@/components/site-footer";
import { Cursor } from "@/components/hud/cursor";
import { BootScreen } from "@/components/game/boot-screen";
import { CommandPalette } from "@/components/game/command-palette";
import { AchievementsPanel } from "@/components/game/achievements-panel";

const geist = Geist({ subsets: ["latin"], variable: "--font-geist" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });
const unbounded = Unbounded({ subsets: ["latin"], variable: "--font-unbounded", weight: ["400", "500", "700", "800", "900"] });
const silkscreen = Silkscreen({ subsets: ["latin"], variable: "--font-silkscreen", weight: ["400", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL("https://zdann.me"),
  title: {
    default: "Muhammad Zaidan · Full-Stack Developer & Product Owner",
    template: "%s · Zaidan",
  },
  description:
    "Portfolio of Muhammad Zaidan Zhafiz Satrianto: games people play, apps that teach, and products people buy. Love Quest, ADIBASA, Navika, Batik Firda MotifLab, Cleanova, TonePal and more.",
  openGraph: {
    title: "Muhammad Zaidan · Player 01",
    description: "Full-stack developer and product owner from Surabaya. Pick a level.",
    url: "https://zdann.me",
    siteName: "zdann",
    images: [{ url: "/work/love-quest/cover.webp", width: 1440, height: 900 }],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#07070B",
  colorScheme: "dark",
};

// Skip the intro on repeat visits (and for reduced motion) before first paint.
const bootScript = `try{if(sessionStorage.getItem('zdann.booted')||matchMedia('(prefers-reduced-motion: reduce)').matches){document.documentElement.classList.add('booted')}}catch(e){document.documentElement.classList.add('booted')}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <noscript>
          <style>{`.boot-screen{display:none!important}`}</style>
        </noscript>
      </head>
      <body className={cn(geist.variable, geistMono.variable, unbounded.variable, silkscreen.variable)} suppressHydrationWarning>
        <GameProvider>
          <SmoothScroll>
            <a
              href="#main"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-md focus:bg-xp focus:px-3 focus:py-2 focus:text-ink"
            >
              Skip to content
            </a>
            <BootScreen />
            <Cursor />
            <HudHeader />
            <main id="main" className="relative">
              {children}
            </main>
            <SiteFooter />
            <CommandPalette />
            <AchievementsPanel />
            <div className="crt-overlay" aria-hidden />
            <div className="grain" aria-hidden />
          </SmoothScroll>
        </GameProvider>
      </body>
    </html>
  );
}
