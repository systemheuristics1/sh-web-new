// Root layout: the <html> document, global styles, fonts and site-wide
// providers. The website's own chrome (nav, footer, smooth scroll) is in
// app/(website)/layout.jsx.

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import RootProviders from "../utils/layout/RootProviders";
import { SAVED_STYLE_SCRIPT } from "../utils/global/siteStyle";
import "../globals.css";

const SITE_URL = "https://www.systemheuristics.com";
const TITLE = "System Heuristics | Custom Software, AI Agents & Automation";
const DESCRIPTION =
  "System Heuristics builds custom software, AI agents, workflow automation, web platforms, and data-driven systems for growing businesses.";
const OG_IMAGE = `${SITE_URL}/images/og/system-heuristics-og.png`;

// Defaults for every page; each route sets its own title, canonical and
// social tags (components/seo/Seo.jsx)
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "System Heuristics, custom software development, AI agents, AI automation, generative AI, workflow automation, web development, healthcare software, fintech software, data analytics, web scraping, web automation",
  authors: [{ name: "System Heuristics" }],
  robots: "index,follow",
  verification: { google: "br2IDEsEOGnMfp-l0IQVJXuunr5q-mGucJ4vQtHhhGs" },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent" },
  icons: {
    icon: [
      { url: "/favicon/favicon-96x96.png", type: "image/png", sizes: "96x96" },
      { url: "/favicon/favicon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon/favicon.ico",
    apple: { url: "/favicon/apple-touch-icon.png", sizes: "180x180" },
  },
  openGraph: {
    type: "website",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    siteName: "System Heuristics",
    locale: "en_US",
    images: [
      {
        url: OG_IMAGE,
        secureUrl: OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "System Heuristics",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [OG_IMAGE],
    site: "@systemheuristics",
    creator: "@systemheuristics",
  },
  other: {
    title: TITLE,
    language: "English",
    "revisit-after": "7 days",
    distribution: "global",
    rating: "general",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#eef2f8",
};

export default function RootLayout({ children }) {
  return (
    // The saved-style script sets inline CSS variables on <html> before React loads
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: SAVED_STYLE_SCRIPT }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* Quicksand, the site font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Quicksand:wght@300..700&display=swap"
          rel="stylesheet"
        />
        <link
          rel="preconnect"
          href="https://res.cloudinary.com"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AppRouterCacheProvider>
          <RootProviders>
            <div className="app">{children}</div>
          </RootProviders>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
