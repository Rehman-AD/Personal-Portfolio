import type { Metadata, Viewport } from "next";
import { Inter, Inter_Tight } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import Footer from "@/components/Footer";
import { site } from "@/content/site";
import { palette, paletteVars } from "@/content/theme";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const interTight = Inter_Tight({ variable: "--font-inter-tight", subsets: ["latin"], weight: ["300", "500", "700"] });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name} | ${site.title}`, template: `%s | ${site.name}` },
  description: site.intro,
  openGraph: { title: `${site.name} | ${site.title}`, description: site.intro, images: ["/images/rehman-hero-studio.webp"], type: "website" },
};

export const viewport: Viewport = {
  themeColor: [
    // browser toolbar colour on phones — follows the palette
    { media: "(prefers-color-scheme: light)", color: palette.paper },
    { media: "(prefers-color-scheme: dark)", color: palette.forest },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // the palette from content/theme.ts is set here as CSS variables, server-rendered so there's no colour flash
    <html lang="en" className={`${inter.variable} ${interTight.variable}`} style={paletteVars}>
      <body>
        <SmoothScroll>
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
