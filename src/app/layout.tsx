import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { RevealEngine } from "@/components/RevealEngine";
import { SmoothScroll } from "@/components/motion/SmoothScroll";
import { ToneEngine } from "@/components/motion/ToneEngine";
import { site } from "@/content/site";
import "./globals.css";

/**
 * Fonts are self-hosted from src/fonts (see the README there). No build-time
 * request to Google, no third-party request from the visitor's browser.
 */
const instrument = localFont({
  src: "../fonts/InstrumentSans-Variable.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-instrument",
  fallback: ["Helvetica Neue", "Arial", "sans-serif"],
});

const dmMono = localFont({
  src: [
    { path: "../fonts/DMMono-300.woff2", weight: "300", style: "normal" },
    { path: "../fonts/DMMono-400.woff2", weight: "400", style: "normal" },
    { path: "../fonts/DMMono-500.woff2", weight: "500", style: "normal" },
  ],
  display: "swap",
  variable: "--font-dm-mono",
  preload: false,
  fallback: ["ui-monospace", "SFMono-Regular", "Menlo", "monospace"],
});

const sinhala = localFont({
  src: "../fonts/NotoSansSinhala-Variable.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-noto-sinhala",
  fallback: ["sans-serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.roleLine}`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
  keywords: [
    "Software Engineer",
    "Full-Stack Software Engineer",
    "Remote Software Engineer",
    "TypeScript",
    "React",
    "React Native",
    "Next.js",
    "Node.js",
    "JavaScript",
    "Redux Toolkit",
    "React Query",
    "REST APIs",
    "AWS",
    "Firebase",
    "PostgreSQL",
    "Web development",
    "Mobile development",
  ],
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.roleLine}`,
    description: site.description,
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.roleLine}`,
    description: site.description,
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfd" },
    { media: "(prefers-color-scheme: dark)", color: "#08080a" },
  ],
  colorScheme: "light dark",
};

/** Structured data so search engines read this as a person, not a blog post. */
const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: site.name,
  jobTitle: site.role,
  description: site.description,
  email: `mailto:${site.email}`,
  url: site.url,
  address: { "@type": "PostalAddress", addressCountry: "LK" },
  sameAs: [site.links.linkedin, site.links.github],
  knowsLanguage: ["en", "si", "ru"],
  knowsAbout: [
    "TypeScript",
    "React",
    "React Native",
    "Next.js",
    "Node.js",
    "REST API design",
    "AWS",
    "Firebase",
    "PostgreSQL",
  ],
  alumniOf: [
    {
      "@type": "CollegeOrUniversity",
      name: "National Research University Higher School of Economics (HSE University)",
    },
    {
      "@type": "CollegeOrUniversity",
      name: "Moscow Automobile and Road Construction State Technical University (MADI)",
    },
  ],
  worksFor: { "@type": "Organization", name: "CodeScale (Pvt) Ltd." },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${instrument.variable} ${dmMono.variable} ${sinhala.variable}`}>
      <head>
        {/*
          Arms the reveal animations before first paint, and disarms them if the
          bundle has not reported in within 2.5s. A blocked or failed bundle
          therefore costs the animation, never the content.
        */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              'var r=document.documentElement;' +
              // Theme first, and synchronously: anything later flashes.
              'try{var t=localStorage.getItem("theme");' +
              'if(t==="light"||t==="dark")r.setAttribute("data-theme",t);}catch(e){}' +
              // Arm the reveal animations, and disarm them if React never loads.
              'r.setAttribute("data-anim","");' +
              'setTimeout(function(){if(r.hasAttribute("data-anim-ready"))return;' +
              'r.removeAttribute("data-anim");r.setAttribute("data-anim-off","");},2500);',
          }}
        />
        <noscript>
          <style>{`[data-reveal],[data-rise]{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
      </head>
      <body>
        {/* One fixed layer the whole page shares; ToneEngine cross-fades it as
            the section under the middle of the viewport changes. */}
        <div className="tone-layer" data-tone-layer aria-hidden />
        {children}
        <RevealEngine />
        <SmoothScroll />
        <ToneEngine />
      </body>
    </html>
  );
}
