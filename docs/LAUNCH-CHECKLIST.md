# Launch checklist — Dev Logic Studio 2.0

The original repo (`devlogicstudio.github.io`) and the live site stay untouched until the final step.

## 1. Publish to GitHub
- [ ] GitHub Desktop → File → Add local repository → `Documents\Git Project\devlogic-studio` → "create a repository" when asked.
- [ ] Check the first commit does **not** include `node_modules/`, `.next/` or `out/` (they're in `.gitignore`).
- [ ] Publish repository → name `devlogic-studio` (private is fine; Vercel can read private repos).

## 2. Create the Vercel project
- [ ] vercel.com → Add New → Project → Import `devlogic-studio`.
- [ ] Framework preset: Next.js. Leave build command, output directory and install command on their defaults.
- [ ] Node.js version (Settings → General): 20.x or newer.
- [ ] No environment variables are needed.
- [ ] Deploy. The build log should end with every route listed and no errors.

## 3. Test the preview URL (`*.vercel.app`)
Pages (desktop + phone, dark + light):
- [ ] `/`, `/services/`, all 7 `/services/<name>/`, `/about/`, `/privacy/`, `/resume/`
- [ ] A made-up URL (e.g. `/test-404/`) shows the branded 404 page
- [ ] `/services/web-development` (no slash) redirects to `/services/web-development/`
Behaviour:
- [ ] Loader: full intro on first visit, quick on the next page
- [ ] Theme toggle switches, survives a reload, no flash of the wrong theme
- [ ] Mobile menu, services dropdown, testimonials slider, Our Work rows, FAQ, back-to-top, cursor, hero typing
- [ ] Contact form: send one real test message and confirm it arrives at hello@devlogicstudio.com
Other URLs that must keep working:
- [ ] `/preview/coreva/advertorial/` and `/preview/coreva/listicle/`
- [ ] `/assets/email-icons/email.png`, `phone.png`, `web.png` (email signature)
- [ ] `/sitemap.xml` (11 URLs, no About/Resume) and `/robots.txt`
SEO spot checks (View Source):
- [ ] Title, description, canonical and `og:image` on the homepage and one service page
- [ ] `<meta name="robots" content="noindex, follow">` on `/about/` and `/resume/`
- [ ] Note: preview URLs are automatically kept out of Google by Vercel — that's expected.
Fonts:
- [ ] DevTools → Network → Font: files load from `/fonts/…`, nothing from `fonts.googleapis.com`
Stats:
- [ ] Homepage hero panel and stats band count up to **100+** projects and **25+** clients (desktop and phone)
Testimonial page (`/share-your-experience/`, private link only):
- [ ] Page loads by direct URL in dark + light, desktop + phone
- [ ] It is NOT linked anywhere: header, mobile menu, footer, sitemap.xml
- [ ] View Source shows `<meta name="robots" content="noindex, nofollow, nocache">`
- [ ] Response headers include `X-Robots-Tag: noindex, nofollow` (DevTools → Network → the page → Headers)
- [ ] Submit empty → every required field shows an error; consent unticked → blocked
- [ ] Stars: click, hover, keyboard arrows and "Clear" all work; rating is optional
- [ ] Send one real test testimonial → it arrives at hello@devlogicstudio.com with subject "New testimonial for review: …" and shows the name, company, email, service, rating, text and consent
- [ ] The thank-you message appears after sending
- [ ] Nothing from the test appears on the website (testimonials are only published manually)

## 4. Before switching the domain
- [x] Apply the privacy-policy updates in `docs/PRIVACY-UPDATES.md` (hosting, fonts, browser storage, testimonial form) and bump "Last updated". Done 11 Dec 2026.
- [ ] After deploying: `/index.html` and `/services/index.html` return a 308 redirect to `/` and `/services/`.
- [ ] After deploying: `/share-your-experience/` response includes the `X-Robots-Tag: noindex, nofollow` header (`/share-your-experience` redirects to it).
- [ ] Optional: run Lighthouse on the preview and compare with the live site.
- [ ] Decide what happens to the old GitHub Pages site after the move (keep the repo as an archive; don't delete it).

## 5. Connect devlogicstudio.com (only after approval)
- [ ] Vercel → Project → Settings → Domains → add `devlogicstudio.com` and `www.devlogicstudio.com` (choose which one redirects to the other; today the site lives on `devlogicstudio.com`).
- [ ] Vercel shows the exact DNS records. At your domain provider, replace the GitHub Pages records (the A records for the apex and the `www` CNAME) with Vercel's. Leave the email (MX) records for hello@devlogicstudio.com exactly as they are.
- [ ] Wait for Vercel to show "Valid configuration" and issue the SSL certificate.
- [ ] In the old repo's GitHub Pages settings, remove the custom domain only **after** DNS points to Vercel (avoids GitHub re-claiming it). Keep the repo itself.
- [ ] Re-test the live domain with the list in step 3.
- [ ] Google Search Console: the property stays the same; resubmit `https://devlogicstudio.com/sitemap.xml` and spot-check a few URLs with "URL Inspection".

## Publishing a testimonial later (manual)
Testimonials are never published automatically. When one arrives by email and the client ticked the consent box:
- [ ] Decide whether to use it, and edit only typos (keep their meaning).
- [ ] Add it to the site yourself (e.g. a new slide in `components/home/Testimonials.tsx`, or `data/testimonials.ts` for service pages). Never show the email address.
- [ ] Build, check the preview, then publish.
