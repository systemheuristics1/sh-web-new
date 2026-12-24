# 🚀 System Heuristics – Modern AI & Software Solutions Platform

> A production‑grade, animation‑rich, SEO‑optimized React + Next.js (App Router) web platform powering **System Heuristics** — designed for scalability, reusability, and high‑end UX.

---

## ✨ Overview

**System Heuristics** is a modern front‑end platform built with **React + Next.js (App Router)**, focused on:

* AI & Automation services
* Healthcare & enterprise solutions
* High‑performance animations (GSAP + Lenis)
* SEO‑friendly architecture
* Client‑side PDF generation
* Strong design system & component reuse

The project follows **strict separation of concerns**:

* UI ≠ Data ≠ Logic ≠ Assets
* Every page, section, and component is modular

---

## 🧠 Architecture Philosophy

* **Component‑driven UI** (atomic + page‑level)
* **Data‑driven pages** (no hardcoded content)
* **Scroll‑based storytelling** using GSAP + Lenis
* **Server‑rendered pages** with per‑route metadata and JSON‑LD
* **PDF generation fully client‑side**

---

## 🗂️ Project Structure (High Level)

```txt
public/        # Static assets, SEO, fonts, images
src/           # Application source
│
├── app        # Next.js routes (App Router)
│   ├── layout.jsx          # <html>, global CSS, fonts, MUI, toasts
│   └── (website)/          # Route group: same URLs as before
│       ├── layout.jsx      # Nav, footer, smooth scroll, booking button
│       ├── page.jsx        # Home (/)
│       └── about-us/, services/[id]/, ...
├── components # UI & page‑level components (components/website = pages)
├── data       # Page + component data (JSON/JS)
├── page-files # Page entry components the routes render
├── utils      # Shared utilities (GSAP, PDF, layout)
├── hooks      # Custom React hooks
│
next.config.mjs # Redirects (/book, /home) and dev settings
```

---

## 📁 `public/` – Static Assets & SEO

### Key Responsibilities

* Favicons, fonts, OG images
* Preloaded hero images
* SEO files (`robots.txt`, `sitemap.xml`)

### Notable Paths

```txt
public/
├── favicon/           # All favicon formats
├── fonts/             # Quicksand font family
├── images/
│   ├── og/            # Open Graph images
│   ├── pages/         # Page‑specific images
│   ├── pdf-images/    # PDF logo & watermark
│   └── tech-icons/    # Tech stack icons
├── robots.txt
├── sitemap.xml
└── manifest.json
```

📌 **Important**

* All images that must load early are **preloaded in `index.html`**
* All other images are lazy‑loaded via `LazyImage.jsx`

---

## 🧩 `src/components/` – Component System

### 1️⃣ `components/website`

Page‑specific building blocks (Hero, Sections, Forms, etc.)

```txt
components/website/home/
├── hero/
│   ├── Hero.jsx
│   ├── hero.module.css
│   └── HeroUtils.jsx
├── faq-section/
├── portfolio-section/
└── HomeMain.jsx  # Page entry component
```

🧠 **Pattern**

* Every section lives in its own folder
* CSS is scoped via `.module.css`
* Extra logic is isolated in `Utils` files

---

### 2️⃣ `components/ui`

Reusable, design‑system‑level components

```txt
components/ui/
├── button/
├── page-hero/
├── section-intro/
├── animated-text/
├── gradient-reveal-animation/
├── gradient-scroll-animation/
├── slider/
├── splash-cursor/
└── footer/
```

📌 **Rules**

* No page‑specific logic
* Fully reusable
* Styled via CSS Modules

---

## 📊 `src/data/` – Content & Configuration

All textual + structural content lives here.

```txt
data/
├── pages/
│   ├── home/HomePageData.jsx
│   ├── services/ServicesPageData.jsx
│   ├── portfolio/PortfolioData.jsx
│   └── industries/
├── components/
│   ├── nav/
│   └── footer/
├── seo/              # SEO meta configs
└── under-maintenance/
```

✅ Pages never hardcode content

---

## 🧭 Routing System

```txt
src/app/(website)/
```

* Uses the **Next.js App Router**; each folder with a `page.jsx` is a URL
* Each route renders a page from `src/page-files/` and sets its metadata
* Pages delegate rendering to `components/website/*Main.jsx`
* Links inside the site use `components/ui/app-link/AppLink` (Next `<Link>`)

```txt
/app/(website)/about-us/page.jsx
 → /page-files/about-us/AboutUs.jsx
 → /components/website/about-us/AboutUsMain.jsx
```

---

## 🎞️ Animation & Scroll System (GSAP)

### Key Concepts

#### 🔹 ScrollSection

* Defines scroll‑aware sections
* Used for animation triggers

#### 🔹 LenisScrollSync

* Smooth scrolling engine
* Syncs GSAP with Lenis

#### 🔹 PageSectionsWrapper

* Wraps pages
* Injects Lenis instance
* Manages scroll context

📁 Location

```txt
src/utils/gsap/
```

---

## 🎨 Styling Strategy

* **CSS Modules** everywhere
* No global overrides
* Design tokens via `variables.css`

```txt
src/globals.css
src/variables.css
```

---

## 🖨️ PDF Generation System

Client‑side PDF generation using **jsPDF**.

📁 Location

```txt
src/utils/pdf/
├── PDFPage.jsx
└── pdf-gen-utils/
```

### Features

* On‑click PDF generation
* Hero, sections, FAQs
* Logo + watermark
* Footer on every page
* Auto‑download

📌 PDF is generated **only when user clicks**

---

## 🔐 Global Configuration

### `Colors.jsx`

* All colors used across JS files

### `Constants.jsx`

* Company name
* Email
* Phone
* Social links

📁 Location

```txt
src/utils/global/
```

---

## 🔍 SEO Strategy

* Pages are rendered to HTML on the server (static at build time)
* Site‑wide defaults: `src/app/layout.jsx` (`metadata`)
* Per page: `getPageMetadata(path)` and `<StructuredData path>` from
  `src/components/seo/Seo.jsx` (title, description, canonical, OG, Twitter,
  JSON‑LD)

📌 OG images live in:

```txt
public/images/og/system-heuristics-og.png
```

---

## 🧪 Utilities & Helpers

```txt
src/utils/
├── layout/            # Website layout and root providers
├── pdf/               # PDF generation
├── temp/              # Experimental utilities
└── gsap/              # Scroll & animation logic
```

---

## 🚀 Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

Build and serve:

```bash
npm run build
npm run start    # http://localhost:5000
```

Environment variables go in `.env.local` (not committed). Copy
`.env.example` and fill it in: booking link (`BOOKING_CALENDAR_LINK`, the only
place it is set), Google SMTP (`SMTP_*`, a Gmail app password), the addresses
that receive form emails, and the Cloudflare Turnstile keys. Optional:
Google Analytics 4 (`NEXT_PUBLIC_GA_MEASUREMENT_ID`), Microsoft Clarity
(`NEXT_PUBLIC_CLARITY_PROJECT_ID`) and Bing Webmaster Tools verification
(`BING_SITE_VERIFICATION`); each loads only when its value is set.

SEO and AI visibility: page titles, descriptions and JSON-LD come from
`src/components/seo/Seo.jsx`; `sitemap.xml` and `llms-full.txt` are built from
the page data (`src/app/sitemap.js`, `src/app/llms-full.txt/route.js`);
`public/robots.txt` and `public/llms.txt` are edited by hand. The Guides
(`/guides`) are in `src/data/pages/guides/GuidesData.jsx`.

Forms send email through Google SMTP from the server (`src/app/api/contact`,
`src/app/api/newsletter`), with an automatic reply to the visitor. The email
templates are in `src/utils/email/templates/`.

---

## 📦 Tech Stack

* **React + Next.js (App Router)**
* **GSAP + Lenis**
* **Material UI**
* **jsPDF**
* **Lucide Icons**

---

## 🏁 Final Notes

This codebase is built to:

* Scale cleanly
* Stay maintainable
* Deliver premium UX

> Designed & engineered by **System Heuristics**

---

📩 Questions or improvements? Reach out to the core team.
