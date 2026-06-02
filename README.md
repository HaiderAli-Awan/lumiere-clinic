# Lumière Clinic
# Live demo : lumiere-clinic-chi.vercel.app/
A production-ready, luxurious Next.js 15 website for a premium healthcare clinic offering advanced dentistry and aesthetic medicine. Built with the App Router, React 19, TypeScript, Tailwind CSS, Shadcn UI primitives, Framer Motion, React Hook Form, and Zod.

> Refined typography, generous whitespace, gold accents on an ivory canvas — designed to feel like a private members club, not a clinic waiting room.

---

## ✨ Features

- **10 fully-built pages** — Home, About, Services overview, Dentistry, Aesthetic, Doctors, Gallery (with drag-to-reveal before/after slider), Testimonials, Blog (with search + filter + detail pages), Book Appointment, Contact, plus Privacy / Terms / Accessibility / 404.
- **Luxury design system** — Custom palette (ivory, beige, sand, gold, navy), Playfair Display × Inter typography, three custom shadow tiers, gold gradient, full responsive grid.
- **Advanced UI** — Mega-menu nav, sticky scroll CTA, mobile drawer, drag-to-reveal before/after slider, framer-motion entrance animations, hover-triggered service cards, custom toast system.
- **Forms** — Booking form (React Hook Form + Zod) with server action, contact form, success/error states, animated validation messages.
- **SEO complete** — Per-page metadata, OG/Twitter cards, JSON-LD `MedicalBusiness`/`Dentist` structured data, dynamic `sitemap.ts`, `robots.ts`, and PWA `manifest.ts`.
- **Accessible** — Semantic HTML, keyboard navigation, focus rings, ARIA labels, `prefers-reduced-motion` support, skip-friendly heading hierarchy.
- **Graceful image fallbacks** — All `SmartImage` components show a tasteful gold gradient placeholder if a source asset is missing. The site renders beautifully even before you add your real photos.

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Set up environment variables (optional — defaults work for development)
cp .env.example .env.local

# 3. Run the dev server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start dev server with hot-reload |
| `npm run build` | Production build |
| `npm run start` | Run production build locally |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Run TypeScript type-check (no emit) |

---

## ☁️ Deploy to Vercel

### Option A — One-Click

1. Push this repo to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repo.
3. Vercel auto-detects Next.js — no build configuration needed.
4. Click **Deploy**.

### Option B — CLI

```bash
npm i -g vercel
vercel        # follow prompts, link or create project
vercel --prod # deploy to production
```

### Environment variables to set on Vercel

In the Vercel dashboard → Project → Settings → Environment Variables:

| Key | Example value | Notes |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://your-domain.com` | Used for canonical URLs, sitemap, OG |
| `NEXT_PUBLIC_PHONE_NUMBER` | `+1 (555) 123-4567` | Optional — overrides `siteConfig` |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | `15551234567` | E.164 without `+`, for `wa.me` links |
| `NEXT_PUBLIC_CLINIC_EMAIL` | `hello@your-domain.com` | Optional |

After first deploy, add your custom domain under **Settings → Domains**. Vercel handles SSL automatically.

---

## 🖼️ Adding Your Own Images

Drop image files into `/public/images/` matching the names referenced in `lib/data.ts`:

```
public/images/
├── hero-main.jpg
├── about-clinic.jpg
├── doctor-1.jpg … doctor-4.jpg
├── blog-1.jpg … blog-6.jpg
└── case-1-before.jpg, case-1-after.jpg … case-6-…
```

Until you do, the `SmartImage` component renders an elegant gold-gradient fallback — the site looks finished out of the box.

For remote images (e.g. an image CDN), add the hostname to `next.config.ts` → `images.remotePatterns`.

---

## 📁 Project Structure

```
lumiere-clinic/
├── app/
│   ├── layout.tsx                  # Root layout, fonts, providers, JSON-LD
│   ├── page.tsx                    # Home
│   ├── globals.css                 # Tailwind + design tokens
│   ├── not-found.tsx               # 404
│   ├── sitemap.ts, robots.ts       # SEO
│   ├── manifest.ts                 # PWA
│   ├── icon.svg, apple-icon.svg    # Favicons
│   ├── actions.ts                  # Server actions (booking + contact)
│   ├── about/                      # /about
│   ├── services/                   # /services + /dentistry + /aesthetic
│   ├── doctors/                    # /doctors
│   ├── gallery/                    # /gallery (client-side filterable)
│   ├── testimonials/               # /testimonials
│   ├── blog/                       # /blog + /blog/[slug]
│   ├── book/                       # /book (with ?service= prefill)
│   ├── contact/                    # /contact
│   ├── privacy/, terms/, accessibility/
│
├── components/
│   ├── cards/                      # Service, Doctor, Testimonial, Blog, Gallery
│   ├── forms/                      # BookingForm, ContactForm
│   ├── layout/                     # Navbar, Footer, Logo, StickyCta
│   ├── sections/                   # Hero, FAQ, CTA banner, Testimonials, etc.
│   ├── shared/                     # Container, SectionHeading, AnimatedSection, SmartImage, BeforeAfterSlider
│   └── ui/                         # Shadcn-style primitives (Button, Input, etc.)
│
├── lib/
│   ├── site-config.ts              # Brand, contact, nav structure
│   ├── data.ts                     # Services, doctors, testimonials, blog posts, gallery
│   ├── schemas.ts                  # Zod schemas for forms
│   └── utils.ts                    # cn, formatDate, slugify
│
├── hooks/use-media-query.ts
├── public/                         # Static assets
├── tailwind.config.ts              # Brand palette, fonts, animations
├── next.config.ts
└── tsconfig.json
```

---

## 🎨 Customization

### Brand colors
Edit `tailwind.config.ts` → `theme.extend.colors`. Update HSL tokens in `app/globals.css` to match.

### Site content
- **Clinic info / hours / address / phone** — `lib/site-config.ts`
- **Services, doctors, testimonials, blog posts, gallery cases, FAQs** — `lib/data.ts`

### Typography
The site uses Playfair Display for display text and Inter for body. To swap:
```ts
// app/layout.tsx
const customFont = Custom_Font({ subsets: ["latin"], variable: "--font-playfair" });
```

### Form submissions
Server actions in `app/actions.ts` currently log to console. Wire them up to your real backend:

```ts
// app/actions.ts
import { Resend } from "resend";

export async function submitBooking(formData: unknown) {
  // ... validation ...
  await new Resend(process.env.RESEND_API_KEY)
    .emails.send({ /* … */ });
  // or push to HubSpot, Salesforce, Calendly, etc.
}
```

Recommended integrations:
- **Email** — [Resend](https://resend.com/) or [SendGrid](https://sendgrid.com/)
- **CRM** — HubSpot, Salesforce, Pipedrive
- **Scheduling** — Calendly, SavvyCal, Cal.com
- **Notifications** — Slack incoming webhook

---

## 🔍 SEO Checklist

- [x] Per-page `<title>` and `<meta name="description">`
- [x] OpenGraph + Twitter card tags
- [x] Canonical URLs
- [x] `MedicalBusiness` / `Dentist` JSON-LD on every page (via root layout)
- [x] Dynamic `sitemap.xml` (auto-generated from `lib/data.ts`)
- [x] `robots.txt`
- [x] Web manifest
- [x] Semantic HTML headings (one `<h1>` per page)
- [x] Descriptive `alt` text on every image

After deploying, submit your sitemap to:
- [Google Search Console](https://search.google.com/search-console)
- [Bing Webmaster Tools](https://www.bing.com/webmasters)

---

## ♿ Accessibility

- WCAG 2.1 AA targeting
- Focus-visible rings on every interactive element
- `prefers-reduced-motion` respected (see `app/globals.css`)
- Keyboard-navigable mega menu, accordion, and tab controls (Radix primitives)
- ARIA labels on icon-only buttons
- Color contrast ≥ 4.5:1 for body text

---

## 📜 License

This template is yours to use, modify, and deploy. Built with care.

---

## 🤝 Tech Stack

Next.js 15 · React 19 · TypeScript · Tailwind CSS 3 · Shadcn UI (Radix) · Framer Motion 11 · React Hook Form 7 · Zod 3 · Lucide React
