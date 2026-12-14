import type { Metadata, Viewport } from "next";
import {
  Baloo_2,
  Bungee,
  Caveat,
  Fraunces,
  Inter,
  Lobster,
} from "next/font/google";
import { siteConfig } from "@/lib/site";
import "./globals.css";
import "./interactive.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-caveat",
  display: "swap",
});

const baloo = Baloo_2({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const bungee = Bungee({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-title",
  display: "swap",
});

const lobster = Lobster({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-script",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: siteConfig.title,
    template: "%s — Lucky Immanuel Sitanggang",
  },
  description: siteConfig.description,
  applicationName: "Lucky Immanuel Sitanggang — Interactive Resume",
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  creator: siteConfig.name,
  publisher: siteConfig.name,
  keywords: [
    "Lucky Immanuel Sitanggang",
    "software engineer",
    "AI engineer",
    "full-stack developer",
    "React Native",
    "Next.js",
    "computer vision",
    "accessibility",
    "ITERA",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: "/",
    title: siteConfig.title,
    description: siteConfig.description,
    siteName: "Lucky Immanuel Sitanggang",
    locale: "en_US",
    images: [
      {
        url: siteConfig.ogImage,
        width: 1200,
        height: 630,
        alt: "Lucky Immanuel Sitanggang — illustrated interactive resume",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteConfig.title,
    description: siteConfig.description,
    images: [siteConfig.ogImage],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: "/icon.svg",
    shortcut: "/icon.svg",
  },
  manifest: "/manifest.webmanifest",
  category: "technology",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBF0DD",
  colorScheme: "light",
};

const modeScript = `
(function () {
  try {
    var params = new URLSearchParams(window.location.search);
    var forced = params.get('mode');
    var stored = window.localStorage.getItem('pq-mode');
    var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var weak = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2) ||
      (navigator.deviceMemory && navigator.deviceMemory <= 2);
    var mode = 'game';
    if (forced === 'classic' || forced === 'game') {
      mode = forced;
      window.localStorage.setItem('pq-mode', forced);
    } else if (stored === 'classic' || stored === 'game') {
      mode = stored;
    } else if (reduced || weak) {
      mode = 'classic';
    }
    document.documentElement.dataset.mode = mode;
  } catch (error) {
    document.documentElement.dataset.mode = 'classic';
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${fraunces.variable} ${caveat.variable} ${baloo.variable} ${bungee.variable} ${lobster.variable}`}
      >
        <script dangerouslySetInnerHTML={{ __html: modeScript }} />
        {children}
      </body>
    </html>
  );
}
