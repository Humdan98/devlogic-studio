# Dev Logic Studio 2.0

The devlogicstudio.com website, rebuilt on **Next.js (App Router) + React + TypeScript**.
Same design, content and behaviour as the original HTML/CSS/JS site. Only the technology changed.

## Run it locally

Needs Node.js 20.9 or newer.

```bash
npm install        # first time only
npm run dev        # development server with live reload → http://localhost:3000
```

### Test the production build

```bash
npm run build      # builds every page to static HTML in ./out
npm start          # serves ./out exactly as it will be deployed → http://localhost:3000
```

Then open the site and check pages, both themes, the mobile menu and the 404 page
(any made-up URL). `npm run typecheck` runs the TypeScript checks on their own.

## How the project is organised

```
app/                    one folder per URL (all pages are static HTML)
  layout.tsx            <html>, fonts, no-flash theme script, global CSS
  page.tsx              homepage
  services/page.tsx     /services/
  services/[slug]/      the 7 service pages (one template + data)
  about/ privacy/ resume/
  sitemap.ts robots.ts  generated sitemap.xml and robots.txt
components/
  layout/               loader, header, mobile menu, footer, page shell
  home/                 homepage sections
  services/             service page + hub templates
  about/ legal/ resume/ page content
  ContactForm.tsx       contact form (sent via Web3Forms)
  testimonials/         private testimonial form
data/                   content: services, projects, testimonials, SEO for every page
lib/
  seo.tsx               metadata + JSON-LD helpers
  highlight.ts          syntax colours for the hero code editor
  legacy/               the site's original interactive script, unchanged
styles/                 the original CSS files (style, about, services, theme) + fonts.css
public/                 images, self-hosted fonts, /preview/ client pages, email-signature icons
docs/                   launch checklist and privacy-policy updates
```

## Editing content

* **Service pages** – `data/services.ts` (text, FAQs, stats, projects shown).
* **Page titles, descriptions, Open Graph, structured data** – `data/seo.ts`.
* **Homepage sections** – `components/home/*.tsx`.
* **Menus / footer** – `components/layout/`.

## Fonts

Inter, Space Grotesk, JetBrains Mono and Fraunces are self-hosted from `public/fonts/`.
They are byte-for-byte the same files Google Fonts serves, declared in `styles/fonts.css`
with the same weights and unicode ranges, so the site looks identical with no request to Google.

## Light and dark mode

Dark is the default. Light mode sets `data-theme="light"` on `<html>`, saved in
`localStorage` (`dls-theme`). A tiny script in `app/layout.tsx` applies it before the
first paint, so there is no flash. All light styles live in `styles/theme.css`.

## Interactive behaviour

`lib/legacy/site.js` and `lib/legacy/services.js` are the original scripts, unchanged,
started once per page by `components/layout/SiteScripts.tsx` after React hydrates.
Internal links are normal links (full page loads), exactly like the original site, so
the loader, reveals, cursor and canvas run the same way on every page.

## Testimonial page (private)

`/share-your-experience/` lets past clients send a testimonial (`app/share-your-experience/page.tsx`,
`components/testimonials/TestimonialForm.tsx`, `styles/testimonial.css`). It is noindex/nofollow
(meta tag + `X-Robots-Tag` header in `vercel.json`), not in the sitemap and not linked from any menu,
so share the link directly. Submissions go to hello@devlogicstudio.com through Web3Forms
(`lib/web3forms.ts`) and are never published automatically.

## 404 page

`app/not-found.tsx` (exported as `404.html`, which Vercel serves for unknown URLs).

## Deploying (Vercel)

Full step-by-step list: `docs/LAUNCH-CHECKLIST.md`.

1. Import this GitHub repo in Vercel (framework: Next.js, default settings).
2. Every push to `main` deploys production; every other branch / pull request gets a preview URL.
3. When you're happy with the preview, add `devlogicstudio.com` under
   Project → Settings → Domains and update DNS as Vercel shows. (Not done yet; the original
   GitHub Pages site stays live until then.)

The build is a fully static export (`out/`), so it can also be hosted on GitHub Pages or any static host.
