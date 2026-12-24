// Root layout: the <html> document, global styles, fonts and site-wide
// providers. The website's own chrome (nav, footer, smooth scroll) is in
// app/(website)/layout.jsx.

import { AppRouterCacheProvider } from "@mui/material-nextjs/v16-appRouter";
import RootProviders from "../utils/layout/RootProviders";
import Analytics from "../components/seo/Analytics";
import { SAVED_STYLE_SCRIPT } from "../utils/global/siteStyle";
import "../globals.css";

const SITE_URL = "https://www.systemheuristics.com";
const TITLE = "System Heuristics | Your External Tech Team for Software & AI";
const DESCRIPTION =
  "We take over the software your business runs on and build the tools, automations, and AI systems you need next. You keep your code, accounts, and final say.";
const OG_IMAGE = `${SITE_URL}/images/og/system-heuristics-og.png`;

// Defaults for every page; each route sets its own title, canonical and
// social tags (components/seo/Seo.jsx)
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  keywords:
    "System Heuristics, external tech team, software maintenance, take over existing software, custom software development, internal tools, business automation, AI systems",
  authors: [{ name: "System Heuristics" }],
  robots: "index,follow",
  // Google Search Console; Bing Webmaster Tools when BING_SITE_VERIFICATION is set
  verification: {
    google: "br2IDEsEOGnMfp-l0IQVJXuunr5q-mGucJ4vQtHhhGs",
    ...(process.env.BING_SITE_VERIFICATION
      ? { other: { "msvalidate.01": process.env.BING_SITE_VERIFICATION } }
      : {}),
  },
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
        <Analytics />
      </body>
    </html>
  );
}
