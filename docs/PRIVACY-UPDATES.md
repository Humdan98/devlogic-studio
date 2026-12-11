# Privacy policy: statements to update before launch

The privacy text in `components/legal/PrivacyContent.tsx` is unchanged from the live site.
Three statements will be inaccurate, and one new section is needed for Dev Logic Studio 2.0. Nothing below has been applied yet;
change them once the hosting decision is final, then update the "Last updated" date.

## 1. Hosting (needs updating if the site moves to Vercel)

Current:
> **Hosting:** the site is hosted on GitHub Pages. GitHub may log basic technical details such as IP
> addresses for security. See GitHub's privacy statement.

Suggested (Vercel):
> **Hosting:** the site is hosted on Vercel. Like any web host, Vercel processes basic technical details
> such as IP addresses to deliver the site and keep it secure. See
> [Vercel's privacy policy](https://vercel.com/legal/privacy-policy).

If the site stays on GitHub Pages, keep the current text.

## 2. Fonts (needs updating, because 2.0 self-hosts the fonts)

Current:
> **Fonts:** our fonts load from Google Fonts, so your browser connects to Google's servers. See Google's
> privacy policy.

Suggested:
> **Fonts:** our fonts are served from our own website, so loading them doesn't connect you to Google or
> any other third party.

(Or simply remove this bullet.)

## 3. Browser storage (already incomplete on the live site)

Current:
> **Your browser:** we store one small note in your browser's session storage so the intro animation only
> plays once per visit. It never leaves your device and clears when you close the tab.

Since the light/dark toggle was added, the site also saves the chosen theme in local storage
(`dls-theme`), which does not clear when the tab closes.

Suggested:
> **Your browser:** we store two small notes in your browser. One, in session storage, makes the intro
> animation play only once per visit and clears when you close the tab. The other, in local storage,
> remembers whether you chose light or dark mode. Neither ever leaves your device.

## 4. New: testimonial form (`/share-your-experience/`)

The policy only describes the contact form. Add this under "What we collect":
> **When you send us a testimonial:** your name, email address, and anything else you choose to add
> (company, the service you received, a star rating and your testimonial). We use your email only to
> contact you about your testimonial and never publish it. We only publish a testimonial if you've
> given permission on the form, and only after we've reviewed it. Ask us any time and we'll remove it.

And in "How your message reaches us", say "Contact form messages and testimonials are delivered…".

## Keep in mind

* "We don't use analytics, advertising or tracking cookies" stays true only if Vercel Web Analytics /
  Speed Insights are **not** switched on. If you enable them later, this page needs a new section.
* The Web3Forms section is unchanged and still accurate.
