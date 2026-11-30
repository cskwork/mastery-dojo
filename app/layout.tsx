import type { Metadata, Viewport } from "next";
import { defaultDomain, learningDomains } from "@/data/dojoDomain";
import { withBasePath } from "@/lib/basePath";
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

const subjectList = learningDomains.map((domain) => domain.subject.name).join(", ");

const title = `MasteryDojo - 기술 도메인 ${learningDomains.length}종 학습 도장`;
const description = `KanaDojo에서 영감을 받은 ${subjectList} 훈련 도장. 짧은 드릴과 타이핑 연습으로 초급부터 숙련까지.`;

export const metadata: Metadata = {
  metadataBase: new URL("https://python-tutorial-pi.vercel.app"),
  // Korean is the default language, so the static document title/description ship in Korean.
  title,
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
  "try{var t=localStorage.getItem('dojo-theme');if(t==='light'||t==='dark'){document.documentElement.dataset.theme=t;var m=document.querySelector('meta[name=\"color-scheme\"]');if(m)m.content=t;}var l=localStorage.getItem('dojo-language');if(l==='ko'||l==='en')document.documentElement.lang=l;}catch(e){}";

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
