# Veltra — Campus Operations Platform (Marketing Website)

A premium, animated SaaS marketing website built for **Veltra**, a production
MERN-stack ERP platform running Admin, Teacher and Student portals inside a
real engineering college.

This is **not** a portfolio template. It's a full marketing site designed to
read like a funded SaaS product (Stripe / Linear / Vercel tier), built to
convince freelance clients, institutions and SMEs that the underlying
engineering is production-grade.

---

## Tech Stack

- **React 19** + **Vite 8** — build tooling & runtime
- **Tailwind CSS 3** — utility-first styling with a custom design token system
- **Framer Motion** — scroll reveals, layout animations, hover/parallax effects
- **React Icons** (`react-icons/hi2`, `react-icons/si`, `react-icons/fa6`)
- **React Router DOM** — routing shell (single page, ready to extend)

No backend is included — this is the marketing site only. The actual ERP
product (Node/Express/MongoDB/JWT/Cloudinary/PDFKit) is the system being
marketed, not part of this repo.

---

## Getting Started

```bash
npm install
npm run dev        # http://localhost:5173
```

### Production build

```bash
npm run build       # outputs to /dist
npm run preview      # preview the production build locally
```

Deploy the contents of `/dist` to any static host (Vercel, Netlify, Cloudflare
Pages, S3 + CloudFront, etc).

---

## Project Structure

```
src/
  components/
    layout/        Navbar, Footer (persistent chrome)
    sections/       One file per landing page section (Hero, Modules, FAQ, ...)
    ui/             Reusable primitives: Container, SectionHeading, device
                    mockup frames, AnimatedCounter, Logo, dashboard mockups
  data/
    content.js      ALL site copy, stats, module lists, FAQ, testimonials —
                     edit this file to change copy without touching JSX
  hooks/
    useTheme.jsx    Dark/light mode context (persisted to localStorage)
  index.css         Tailwind layers + base styles + reusable component classes
  App.jsx           Assembles every section in order
  main.jsx          React root + BrowserRouter
public/
  favicon.svg, og-image.svg, robots.txt, sitemap.xml
```

### Why a `data/content.js` file?

Every section pulls its copy, stats, and lists from `src/data/content.js`.
To rebrand or re-word the site, you generally only need to edit that one
file — component files handle layout/animation, not prose.

---

## Design System (Tailwind tokens)

Defined in `tailwind.config.js`:

| Token | Purpose |
|---|---|
| `ink-*` | Deep navy backgrounds (dark mode base) |
| `paper-*` | Off-white backgrounds (light mode base) |
| `mist-*` | Neutral text / borders across both modes |
| `indigo-*` | Primary brand accent (CTAs, highlights, focus states) |
| `mint-*` | Secondary accent — success states, analytics |
| `amber-*` / `coral-*` | Warning / alert accents used sparingly |

Fonts (loaded via Google Fonts in `index.html`):
- **Space Grotesk** — display/headings (`font-display`)
- **Inter** — body copy (`font-sans`)
- **JetBrains Mono** — stats, labels, the live status strip (`font-mono`)

Dark mode is class-based (`darkMode: "class"`) and defaults to dark; toggle
lives in the navbar and persists via `localStorage`.

---

## Replacing Placeholder Content

1. **Screenshots** — `src/components/sections/Screenshots.jsx` imports real
   product screenshots from `src/assets/AdminPages`, `src/assets/TeacherPages`
   and `src/assets/StudentPages` (e.g. `01_Admin.png` … `05_Admin.png`).
   Placeholder images ship in those folders so the project builds out of the
   box — drop your real screenshots in with the same filenames to replace
   them, or add new files and add a matching `import` + `SHOTS` entry at the
   top of `Screenshots.jsx`. Vite requires static import paths, so each image
   is imported explicitly rather than referenced by a dynamic string.
   The Hero section (`src/components/sections/Hero.jsx`) still uses the coded
   dashboard mockups in `src/components/ui/DashboardMockups.jsx` for its
   device preview — swap those for `<img>` tags the same way if you'd rather
   show a real screenshot there too.
2. **Copy** — edit `src/data/content.js`.
3. **Brand name/colors** — search for `Veltra` across `index.html` and
   `src/data/content.js`; update palette in `tailwind.config.js`.
4. **Contact form** — `src/components/sections/Contact.jsx` currently fakes a
   submit (no backend call). Wire it to your form endpoint (Formspree,
   Resend, your own API route) in the `handleSubmit` function.
5. **OG image** — `public/og-image.svg` is a generated placeholder; replace
   with an exported PNG/JPG for best cross-platform social preview support,
   and update the `og:image` / `twitter:image` meta tags in `index.html`
   accordingly.

---

## Accessibility & Performance Notes

- Visible focus rings via `:focus-visible` (see `src/index.css`)
- `prefers-reduced-motion` is respected globally
- Semantic landmarks (`header`, `main`, `footer`, `nav`)
- All interactive elements are real `<button>`/`<a>` tags, not divs
- No render-blocking image assets — all "screenshots" are coded UI, so there's
  nothing to lazy-load or compress for the initial showcase
- Single JS bundle out of the box; consider route-based splitting if you
  expand beyond a one-page site
