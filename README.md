# Lawn Systems, Inc. — Website Rebuild

Static HTML/CSS/JS website for Lawn Systems, Inc. (Fenton, MO). Designed for handoff to Lovable for Next.js migration.

---

## Design System

### Brand Colors

| Token              | Hex       | Usage                                        |
|--------------------|-----------|----------------------------------------------|
| `--navy`           | `#1e3a5f` | Primary brand color, headers, nav, buttons   |
| `--navy-dark`      | `#152c4a` | Footer backgrounds, dark sections            |
| `--navy-mid`       | `#2a4a7a` | Secondary navy for hover states              |
| `--green`          | `#4a8b3a` | CTA buttons, accent, overline highlights     |
| `--green-light`    | `#5aa348` | Hover state for green                        |
| `--droplet`        | `#5b9bd5` | Irrigation/water accent, hero SVG accents    |
| `--droplet-light`  | `#7ab5e5` | On-dark overline text, trust strip accents   |
| `--white`          | `#ffffff` | Backgrounds, card surfaces                   |
| `--off-white`      | `#f8f9fb` | Page background tint                         |
| `--cool-50`        | `#f0f4f8` | Section backgrounds, sidebar widgets         |
| `--cool-100`       | `#e2e8f0` | Card borders, dividers                       |

### Typography

```
Display / Headings: Source Serif 4 (Google Fonts)
  Weights used: 400 (italic), 600, 700, 700 italic
  
Body / UI: Source Sans 3 (Google Fonts)
  Weights used: 300, 400, 500, 600, 700

Loaded via Google Fonts CDN — replace with locally hosted fonts in Lovable if preferred.
```

**Type Scale** (CSS variables in `styles.css`):
- `--text-xs` → `0.75rem`
- `--text-sm` → `0.875rem`
- `--text-base` → `1rem`
- `--text-lg` → `1.125rem`
- `--text-xl` → `1.25rem`
- `--text-2xl` → `1.5rem`
- `--text-3xl` → `1.875rem`
- `--text-4xl` → `2.25rem`
- `--text-5xl` → `3rem`
- `--text-6xl` → `3.75rem`

### Spacing Scale

All spacing is defined via CSS variables `--s1` through `--s24` (0.25rem → 6rem).

### Component Classes

Key reusable classes:

| Class               | Purpose                                      |
|---------------------|----------------------------------------------|
| `.container`        | Max-width 1280px, centered, padded           |
| `.section`          | Vertical padding block (responsive)          |
| `.btn-primary`      | Green filled CTA button                      |
| `.btn-secondary`    | Navy outlined button                         |
| `.btn-white`        | White button (for dark backgrounds)          |
| `.btn-outline-white`| White-outlined (for dark backgrounds)        |
| `.btn-lg`           | Large button modifier                        |
| `.link-arrow`       | Inline arrow link with hover animation       |
| `.overline`         | Small caps label above headings              |
| `.on-dark`          | Apply to dark sections to invert text colors |
| `.reveal`           | Scroll-reveal target (fades in on scroll)    |
| `.reveal-delay-1/2/3/4` | Staggered delays for reveal animation   |
| `.grid-2/3/4`       | Simple responsive CSS Grid layouts           |

### Form System

All lead forms:
- Must have `data-lead` attribute to be picked up by JS handler
- On submit: default prevented, button disabled, 800ms delay, `.form-thanks` shown
- `.form-thanks` needs `role="alert"` and `aria-live="polite"`
- Wire to a real backend (Lovable actions, Formspree, etc.) by replacing the handler in `main.js`

---

## File Structure

```
/
├── index.html                          Homepage
├── css/
│   └── styles.css                      All styles (design system + components)
├── js/
│   └── main.js                         Interactivity (menu, forms, scroll-reveal, gallery filter)
├── pages/
│   ├── drainage.html                   SERVICE TEMPLATE — reference implementation
│   ├── sprinkler-systems.html
│   ├── landscaping.html
│   ├── lighting.html
│   ├── outdoor-living.html
│   ├── water-features.html
│   ├── fertilization.html
│   ├── retaining-walls.html
│   ├── paver-patios.html
│   ├── gallery.html                    Gallery with filter tabs
│   ├── about.html
│   ├── contact.html                    Full contact form + contact details
│   ├── blog.html                       Blog index with sidebar
│   └── areas/
│       └── chesterfield.html           SERVICE AREA TEMPLATE — replicate for each city
└── README.md
```

### Service Area Pages (to create)

Copy `chesterfield.html` and update these values for each city:

| Variable to change          | Instruction                                           |
|-----------------------------|-------------------------------------------------------|
| `<title>`                   | Update city name                                      |
| `<meta name="description">` | Update city name                                      |
| `<link rel="canonical">`    | Update slug                                           |
| JSON-LD `areaServed.name`   | Update city name                                      |
| Hero H1 + lead paragraph    | Update city name, add local context (2–3 sentences)   |
| Breadcrumb `aria-current`   | Update city name                                      |
| Stats stat-label col 1      | "Years serving [City]"                                |
| Stats stat col 2            | Update project count estimate for that city           |
| Local context section       | Write 2–3 paragraphs specific to that city's yards    |
| Gallery items               | Update labels and captions with that city             |
| Testimonials                | Use real testimonials from that city when available   |
| ZIP prefill in form         | Update to primary ZIP for that city                   |
| "Other service areas" strip | Remove the current city, keep all others              |

Cities needing area pages: Ballwin, Clayton, Fenton, Ladue, Kirkwood, St. Charles, Lake St. Louis, Webster Groves, St. Louis City.

---

## SEO Implementation

### What's already in place

**Every page:**
- Unique `<title>` tag
- `<meta name="description">` (under 160 chars)
- `<link rel="canonical">`
- `<meta property="og:*">` Open Graph tags
- Semantic HTML5 landmark roles (`<header>`, `<nav>`, `<main>`, `<footer>`, `<article>`, `<aside>`, `<section>`, `<address>`)
- Single H1 per page, logical heading hierarchy
- `aria-label` on all nav elements
- Skip link (`<a class="skip-link">`) for keyboard navigation

**Homepage:**
- `LocalBusiness` JSON-LD schema with full address, phone, email, hours, and service catalog

**Service pages:**
- `FAQPage` JSON-LD schema with 6 Q&A pairs per page

**Service area pages:**
- `LocalBusiness` + `areaServed` JSON-LD schema

### What to add in Lovable / production

- `sitemap.xml` — auto-generated is fine
- `robots.txt` — allow all initially
- Google Analytics / GA4 script
- Google Search Console verification meta tag
- Real reviews pulled from Google (structured data)
- Actual `canonical` domain once decided (`lawnsystem.com` vs `lawnsystems.com` — confirm with client)

---

## Accessibility

- Color contrast: all text on backgrounds meets WCAG AA (navy on white, white on navy, green on white for buttons all checked)
- All SVG icons have `aria-hidden="true"`
- All interactive elements are focusable and keyboard-operable
- `<details>`/`<summary>` FAQ items work with keyboard
- Gallery items have `tabindex="0"` and `role="img"` with `aria-label`
- Form inputs all have associated `<label>` elements with `for` attribute
- Required fields have `aria-hidden` asterisk (actual required enforced via HTML `required` attribute)
- Mobile menu has `aria-expanded` state management
- `role="alert"` + `aria-live="polite"` on form thank-you states

---

## Lovable Handoff Notes

### Component mapping

Each section of the service page maps naturally to a Lovable component:

| Section              | Suggested Component Name     | Notes                                      |
|----------------------|------------------------------|--------------------------------------------|
| Sticky header        | `SiteHeader`                 | Include mobile nav state                   |
| Service hero         | `ServiceHero`                | Props: title, lead, overline, form options |
| Stats band           | `StatsBand`                  | Props: array of {num, suffix, label}       |
| Problem cards        | `ProblemSection`             | Props: array of {icon, title, body}        |
| Solution cards       | `SolutionSection`            | Props: array of {tag, title, body}         |
| Process steps        | `ProcessSection`             | Props: array of {num, title, body}         |
| Gallery grid         | `GalleryGrid`                | Replace SVGs with `<Image>` from Next.js   |
| Testimonials         | `TestimonialsSection`        | Props: array of testimonial objects        |
| FAQ accordion        | `FaqSection`                 | Use `<details>` or Radix Accordion         |
| Areas strip          | `AreasStrip`                 | Link array to area page routes             |
| CTA band             | `CtaBand`                    | Props: headline, subtext, primaryUrl       |
| Footer               | `SiteFooter`                 | Single instance site-wide                  |
| Lead form            | `LeadForm`                   | Wire to server action or form endpoint     |
| Mobile CTA bar       | `MobileCtaBar`               | Fixed, bottom — hide on desktop            |

### Form wiring

In Lovable, replace the JS mock handler with a server action:

```tsx
// app/actions/lead.ts
'use server'
export async function submitLead(formData: FormData) {
  // Send to CRM, email provider, or database
}
```

### Image replacement

All `<svg class="gallery-img-placeholder">` blocks should be replaced with:
```tsx
import Image from 'next/image'
<Image
  src="/images/projects/[slug].jpg"
  alt="[descriptive alt text]"
  fill
  className="object-cover"
/>
```

### Fonts in Next.js

```tsx
// app/layout.tsx
import { Source_Serif_4, Source_Sans_3 } from 'next/font/google'

const sourceSerif = Source_Serif_4({
  subsets: ['latin'],
  weight: ['400', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-display',
})

const sourceSans = Source_Sans_3({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-body',
})
```

### CSS Variables in Tailwind

The design system is implemented as CSS custom properties. In Lovable/Tailwind, extend the config:

```js
// tailwind.config.ts
theme: {
  extend: {
    colors: {
      navy: { DEFAULT: '#1e3a5f', dark: '#152c4a', mid: '#2a4a7a' },
      green: { DEFAULT: '#4a8b3a', light: '#5aa348', dark: '#3a6e2d' },
      droplet: { DEFAULT: '#5b9bd5', light: '#7ab5e5', dark: '#4a82bb' },
    },
    fontFamily: {
      display: ['var(--font-display)', 'Georgia', 'serif'],
      body: ['var(--font-body)', 'system-ui', 'sans-serif'],
    },
  }
}
```

---

## Development Notes

### Running locally

No build step required. Open `index.html` directly in a browser, or serve with any static file server:

```bash
# Python
python3 -m http.server 3000

# Node.js (npx)
npx serve .

# VS Code
# Use the "Live Server" extension
```

### Photo replacement checklist

Every `<svg class="gallery-img-placeholder">` block is a drop-in replacement target. Each is labeled with what it depicts. When real photos are available:

1. Add photos to `/images/` directory (create it)
2. Replace the `<svg>` with `<img src="/images/[file]" alt="[description]" loading="lazy">`
3. Ensure images are WebP format, max 800px wide for gallery items

### Known placeholders

- Team member photos in `about.html` — 6 team cards with initials avatars
- Map embed in `contact.html` — SVG placeholder, replace with Google Maps embed
- Blog article pages — all blog posts link to `#`, create individual post pages
- Social media links in footer — all point to `#`
- Privacy Policy / Terms pages — linked in footer, not yet created

---

## Client Contact

- **Company:** Lawn Systems, Inc.
- **Phone:** 636-349-6640
- **Email:** officestaff@lawnsystem.com
- **Address:** 2260 Cassens Dr, Fenton, MO 63026
- **Website:** lawnsystem.com (existing WordPress site)
- **Founded:** 1991
