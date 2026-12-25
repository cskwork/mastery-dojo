import type { Metadata, Viewport } from "next";
import { defaultDomain } from "@/data/dojoDomain";
import { withBasePath } from "@/lib/basePath";
import { siteDescription as description, siteTitle } from "@/lib/site";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  // Dark is the default theme. The inline script below and the theme toggle keep this
  // <meta name="color-scheme"> in sync with the stored override.
  colorScheme: "dark",
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0f1114" },
    { media: "(prefers-color-scheme: light)", color: "#f2f3f0" }
  ]
};

const title = siteTitle("ko");

export const metadata: Metadata = {
  metadataBase: new URL("https://python-tutorial-pi.vercel.app"),
  // Korean is the default language, so the static description ships in Korean. The document
  // title is rendered by each page, because it follows the open subject.
  description,
  openGraph: {
    type: "website",
    title,
    description,
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "MasteryDojo — Drill 12 technical domains from beginner to expertise" }]
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og.jpg"]
  },
  icons: {
    icon: [{ url: withBasePath(defaultDomain.metadata.iconPath), type: "image/svg+xml" }]
  }
};

// Google Fonts CSS is generated per user agent, so it cannot carry an SRI hash.
const FONT_STYLESHEET =
  "https://fonts.googleapis.com/css2?family=Gothic+A1:wght@400;500;700;800&family=Nanum+Gothic+Coding:wght@400;700&display=swap";

// Constant, first-party script (no user input) that applies the stored theme and language
// before first paint to avoid a flash of the wrong scheme.
const PREPAINT_SCRIPT =
  "try{var t=localStorage.getItem('dojo-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name=\"color-scheme\"]');if(m)m.content=t;}var l=localStorage.getItem('dojo-language');document.documentElement.lang=l==='ko'||l==='en'?l:/^ko\\b/i.test(navigator.language)?'ko':'en';}catch(e){}";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href={FONT_STYLESHEET} referrerPolicy="no-referrer" />
        <script dangerouslySetInnerHTML={{ __html: PREPAINT_SCRIPT }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
