import { Besley, Figtree } from "next/font/google";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { Providers } from "./providers";
import { JsonLd } from "@/components/seo/json-ld";
import { SITE_DESCRIPTION, organizationLd, websiteLd } from "@/lib/seo";
import { site } from "@/lib/site";

// Harvest pairs Besley (display serif) with Muoto (grotesk). Figtree is the closest free grotesk.
const serif = Besley({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-serif", display: "swap" });
const sans = Figtree({ subsets: ["latin"], weight: ["400", "500", "600", "700", "800"], variable: "--font-sans", display: "swap" });

const defaultTitle = "BlightScan: tomato blight detection";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: defaultTitle, template: "%s · BlightScan" },
  description: SITE_DESCRIPTION,
  applicationName: site.name,
  authors: [{ name: "BlightScan project team", url: site.url }],
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/", title: defaultTitle, description: SITE_DESCRIPTION },
  twitter: { card: "summary_large_image", title: defaultTitle, description: SITE_DESCRIPTION },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
};

export const viewport = { themeColor: [{ media: "(prefers-color-scheme: light)", color: "#fcfaf9" }, { media: "(prefers-color-scheme: dark)", color: "#031c17" }] };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${serif.variable} ${sans.variable}`}>
      <head>
        {/* Lets globals.css hide first-screen elements until the GSAP entrance runs (components/motion/page-motion.tsx).
            If the animation code never starts, everything is shown after 4 s. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var d=document.documentElement;d.classList.add("motion");setTimeout(function(){if(!window.__motionReady)d.classList.remove("motion")},4000)})()`,
          }}
        />
      </head>
      <body>
        <JsonLd data={[organizationLd(), websiteLd()]} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
