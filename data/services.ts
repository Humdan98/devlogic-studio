// Content for the 7 service pages, the Services hub, menus and footer.
// Plain text everywhere except `h1Html`, which carries the <em> highlight.

export type Pair = [string, string];

export interface Service {
  slug: string;
  icon: IconName;
  name: string;
  short: string;
  /** short label used in the mobile menu cards */
  mmShort: string;
  title: string;
  meta: string;
  image: string;
  imageAlt: string;
  h1Html: string;
  lead: string;
  stats: Pair[];
  introH2: string;
  intro: string[];
  pains: Pair[];
  features: Pair[];
  projects: ProjectKey[];
  faqs: Pair[];
  related: string[];
  /** "Ready to talk about your ___?" */
  ctaName: string;
  extra: {
    file: string;
    status: string;
    code: string;
    marquee: string[];
    fixes: string[];
    testimonial: TestimonialKey;
  };
}

import type { IconName } from "./icons";
import type { ProjectKey } from "./projects";
import type { TestimonialKey } from "./testimonials";

export const SERVICES: Service[] = [
  {
    "slug": "shopify-development",
    "icon": "shopify",
    "name": "Shopify Development",
    "short": "Custom themes, redesigns and Shopify Plus work",
    "mmShort": "Shopify",
    "title": "Shopify & Shopify Plus Development | Dev Logic Studio",
    "meta": "Custom Shopify and Shopify Plus development: theme builds, redesigns, custom sections, app integrations and speed fixes. 8+ years building stores that sell.",
    "image": "shopify-dev.webp",
    "imageAlt": "Shopping bags representing a Shopify storefront build",
    "h1Html": "Shopify stores built to <em>sell</em>, not just look nice",
    "lead": "We build and customize Shopify and Shopify Plus stores for brands that have outgrown their theme. Custom sections, faster pages, cleaner checkout flows and the integrations your team actually needs.",
    "stats": [
      [
        "8+",
        "Years with Shopify"
      ],
      [
        "Plus",
        "Shopify Plus experience"
      ],
      [
        "Liquid",
        "Custom theme code"
      ]
    ],
    "introH2": "Your theme got you started. Now it's slowing you down.",
    "intro": [
      "Most stores hit the same wall. The theme can't do what you need, apps are piling up, pages load slowly on mobile and every small change feels like a workaround.",
      "We fix that at the code level. Instead of stacking more apps, we build the sections, templates and features straight into your theme so the store stays fast and easy for your team to manage."
    ],
    "pains": [
      [
        "Slow mobile pages",
        "too many apps and heavy scripts dragging down load time and conversions."
      ],
      [
        "A theme that fights you",
        "layouts you can't change without breaking something."
      ],
      [
        "Messy integrations",
        "subscriptions, reviews, upsells and tracking that don't talk to each other."
      ],
      [
        "Redesign anxiety",
        "you want a fresh look without losing SEO, data or sales."
      ]
    ],
    "features": [
      [
        "Custom Theme Development",
        "Themes built from scratch or heavily customized in Liquid, matched to your brand and easy to edit in the theme editor."
      ],
      [
        "Shopify Redesigns",
        "A full visual refresh with your products, URLs, reviews and SEO kept safe through the switch."
      ],
      [
        "Custom Sections & Blocks",
        "Drag-and-drop sections your team can reuse on any page, so you don't need a developer for every landing page."
      ],
      [
        "Shopify Plus & Checkout",
        "Checkout customizations, Shopify Functions, scripts and B2B setups for high-volume stores."
      ],
      [
        "Apps & Integrations",
        "Subscriptions, reviews, ERP, email, pixels and tracking wired up properly, plus custom app work when off-the-shelf won't cut it."
      ],
      [
        "Speed & CRO Fixes",
        "Core Web Vitals clean-up, app audits and conversion tweaks on product, cart and collection pages."
      ]
    ],
    "projects": [
      "humans",
      "durapaw",
      "norani"
    ],
    "faqs": [
      [
        "How long does a custom Shopify store take?",
        "A focused theme customization usually takes 1–3 weeks. A full custom theme or redesign is typically 4–8 weeks, depending on the number of templates, integrations and how ready the content is."
      ],
      [
        "Do you work with Shopify Plus?",
        "Yes. We've worked on Shopify Plus stores, including checkout customizations, Checkout Champ funnels, A/B testing and ongoing development for high-volume brands."
      ],
      [
        "Can you redesign my store without hurting SEO?",
        "Yes. We keep your URLs, set up redirects where anything changes, carry over meta data and test before launch so rankings and sales don't take a hit."
      ],
      [
        "Will I be able to edit the store myself?",
        "That's the goal. We build with sections and blocks so you can change text, images and layouts in the theme editor without touching code."
      ],
      [
        "Can you fix or improve an existing theme?",
        "Absolutely. A lot of our Shopify work is improving stores that already exist: speed fixes, new sections, bug fixes and app clean-ups."
      ]
    ],
    "related": [
      "ecommerce-development",
      "website-maintenance",
      "website-design"
    ],
    "ctaName": "Shopify store",
    "extra": {
      "file": "sections/featured-product.liquid",
      "status": "theme check passed · 0 errors",
      "code": "{%- assign product = section.settings.product -%}\n<div class=\"featured-product\">\n  {{ product.featured_image\n     | image_url: width: 900\n     | image_tag: loading: 'lazy' }}\n  <h2>{{ product.title }}</h2>\n  <p class=\"price\">{{ product.price | money }}</p>\n  {%- form 'product', product -%}\n    <button type=\"submit\">Add to cart</button>\n  {%- endform -%}\n</div>",
      "marquee": [
        "Custom Themes",
        "Shopify Plus",
        "Liquid",
        "Store Redesigns",
        "Custom Sections",
        "Checkout",
        "App Integrations",
        "Speed Fixes",
        "Shopify Functions",
        "Migrations"
      ],
      "fixes": [
        "We audit every app and script, remove what you don't need and rebuild key features natively.",
        "We rebuild the theme with flexible sections so you can change layouts in the editor safely.",
        "We connect your apps properly and test the whole flow, from product page to post-purchase.",
        "We keep URLs, redirects and data intact, and test everything on a staging theme first."
      ],
      "testimonial": "dylan"
    }
  },
  {
    "slug": "wordpress-development",
    "icon": "wp",
    "name": "WordPress Development",
    "short": "Custom themes, plugins, WooCommerce and speed",
    "mmShort": "WordPress",
    "title": "WordPress Development Services | Dev Logic Studio",
    "meta": "Custom WordPress development: themes, plugins, WooCommerce, speed optimization and SEO improvements. Fast, secure WordPress sites your team can easily update.",
    "image": "wordpress.webp",
    "imageAlt": "Developer customizing a WordPress site theme",
    "h1Html": "WordPress sites that are <em>fast</em>, secure and easy to update",
    "lead": "From custom themes to plugin development and WooCommerce, we build WordPress websites that load quickly, rank well and don't need a developer every time you want to change a page.",
    "stats": [
      [
        "8+",
        "Years with WordPress"
      ],
      [
        "Custom",
        "Themes & plugins"
      ],
      [
        "Woo",
        "WooCommerce stores"
      ]
    ],
    "introH2": "WordPress is powerful. Most sites just don't use it well.",
    "intro": [
      "A lot of WordPress sites are built on bloated page builders and twenty plugins that nobody remembers installing. The result is a slow site that breaks on every update.",
      "We build clean, lightweight themes with only what you need. Content stays easy to edit, the site stays fast and updates don't turn into emergencies."
    ],
    "pains": [
      [
        "A slow, bloated site",
        "heavy page builders and plugin overload killing your speed scores."
      ],
      [
        "Hard to update",
        "simple content changes need a developer or break the layout."
      ],
      [
        "Security worries",
        "outdated plugins, hacked sites or spam you can't get rid of."
      ],
      [
        "Missing features",
        "you need custom functionality that no plugin quite covers."
      ]
    ],
    "features": [
      [
        "Custom Theme Development",
        "Hand-built themes from your design, with flexible blocks so your team can create new pages easily."
      ],
      [
        "Plugin Development",
        "Custom plugins for booking, listings, calculators, integrations or anything your business needs."
      ],
      [
        "WooCommerce Integration",
        "Online stores on WordPress with payments, shipping, subscriptions and product setups done properly."
      ],
      [
        "Speed Optimization",
        "Caching, image optimization, script clean-up and hosting tweaks to get your Core Web Vitals into the green."
      ],
      [
        "SEO Improvements",
        "Clean markup, schema, meta setup, sitemaps and technical fixes that help Google understand your site."
      ],
      [
        "Site Consultation",
        "Not sure what's wrong or where to start? We audit your site and give you a clear, honest plan."
      ]
    ],
    "projects": [
      "habico",
      "holland",
      "escape"
    ],
    "faqs": [
      [
        "Do you use page builders like Elementor?",
        "We can work with them if your site already uses one, but for new builds we usually recommend a custom theme with Gutenberg blocks. It's faster, cleaner and easier to maintain."
      ],
      [
        "Can you speed up my existing WordPress site?",
        "Yes. We start with an audit of plugins, theme, images and hosting, then fix the biggest problems first. Most sites see a big jump in speed scores."
      ],
      [
        "Can you build custom functionality?",
        "Yes. We build custom plugins and post types for things like property listings, booking flows, calculators and third-party integrations."
      ],
      [
        "Will my team be able to edit content?",
        "Yes. Every build is set up so you can update text, images and pages yourself, and we'll walk you through it before handover."
      ],
      [
        "Do you offer ongoing WordPress support?",
        "Yes, through our maintenance plans: updates, backups, security monitoring, bug fixes and small changes each month."
      ]
    ],
    "related": [
      "website-maintenance",
      "web-development",
      "ecommerce-development"
    ],
    "ctaName": "WordPress site",
    "extra": {
      "file": "inc/setup.php",
      "status": "PHP 8.3 · no warnings",
      "code": "<?php\n// Register custom blocks for the theme\nadd_action( 'init', function () {\n  register_block_type( __DIR__ . '/blocks/hero' );\n  register_block_type( __DIR__ . '/blocks/listing' );\n} );\n\n// Only load WooCommerce styles where needed\nadd_action( 'wp_enqueue_scripts', function () {\n  if ( ! is_woocommerce() && ! is_cart() ) {\n    wp_dequeue_style( 'wc-blocks-style' );\n  }\n}, 100 );",
      "marquee": [
        "Custom Themes",
        "Gutenberg Blocks",
        "Plugin Development",
        "WooCommerce",
        "Speed Optimization",
        "Technical SEO",
        "Security",
        "Migrations",
        "ACF",
        "Site Audits"
      ],
      "fixes": [
        "We strip out the bloat, set up caching and image optimization, and rebuild heavy pages lean.",
        "We build custom blocks so your team can edit any page without breaking the layout.",
        "We patch, harden and monitor the site, and clean up any malware that's already there.",
        "We write a custom plugin that does exactly what you need, nothing more."
      ],
      "testimonial": "briers"
    }
  },
  {
    "slug": "ecommerce-development",
    "icon": "ecom",
    "name": "E-commerce Development",
    "short": "Shopify, WooCommerce and Magento stores",
    "mmShort": "E-commerce",
    "title": "E-commerce Website Development | Dev Logic Studio",
    "meta": "E-commerce website development on Shopify, WooCommerce and Magento. Conversion-focused online stores, product setup, store optimization and e-commerce SEO.",
    "image": "ecomerce-store.webp",
    "imageAlt": "Online shopping and e-commerce checkout experience",
    "h1Html": "Online stores that turn <em>visitors</em> into customers",
    "lead": "We plan, build and optimize e-commerce websites on the platform that fits your business, whether that's Shopify, WooCommerce or Magento. Clean product pages, smooth checkout and a store that's easy to run.",
    "stats": [
      [
        "3",
        "Major platforms"
      ],
      [
        "8+",
        "Years in e-commerce"
      ],
      [
        "End-to-end",
        "Build to launch"
      ]
    ],
    "introH2": "Selling online is about more than putting products on a page.",
    "intro": [
      "A good store makes it easy to find a product, trust the brand and check out without friction. A bad one leaks sales at every step.",
      "We look at the whole flow, from navigation and product pages to cart, checkout and the emails that follow. Then we build it on the platform that suits your size, budget and team."
    ],
    "pains": [
      [
        "Low conversion rate",
        "lots of traffic but not enough people making it through checkout."
      ],
      [
        "Picking the wrong platform",
        "not sure if Shopify, WooCommerce or Magento is right for you."
      ],
      [
        "Product chaos",
        "hundreds of SKUs, variants and collections that are hard to manage."
      ],
      [
        "Starting from zero",
        "you need a store launched properly the first time."
      ]
    ],
    "features": [
      [
        "Shopify Development",
        "Custom Shopify and Shopify Plus stores for brands that want speed, simplicity and room to grow."
      ],
      [
        "WooCommerce Stores",
        "Flexible WordPress-based stores with full control over content, products and integrations."
      ],
      [
        "Magento Stores",
        "Development and support for larger catalogs and more complex setups on Magento."
      ],
      [
        "Product Management",
        "Product imports, variants, collections, filters and data clean-up so your catalog stays organized."
      ],
      [
        "Store Optimization",
        "Faster pages, better product layouts, smoother cart and checkout, and fewer abandoned carts."
      ],
      [
        "E-commerce SEO",
        "Structured data, clean URLs, collection page content and technical SEO built for online stores."
      ]
    ],
    "projects": [
      "meats",
      "irasshai",
      "norani"
    ],
    "faqs": [
      [
        "Which platform should I choose?",
        "It depends on your catalog, budget and team. Shopify is great for most brands that want simple management. WooCommerce suits businesses that want full control with WordPress. Magento fits larger, complex catalogs. We'll recommend honestly based on your needs."
      ],
      [
        "Can you migrate my store to a new platform?",
        "Yes. We migrate products, customers, orders and content, and set up redirects so you keep your SEO."
      ],
      [
        "Do you help with product uploads?",
        "Yes. We can import and organize your products, variants, images and collections, including bulk imports from spreadsheets."
      ],
      [
        "How much does an e-commerce website cost?",
        "It depends on the platform, design and features. Get in touch with what you need and we'll send a clear quote with no surprises."
      ],
      [
        "Do you work on existing stores?",
        "Yes, a lot of our work is improving stores that are already live: speed, conversion, new features and bug fixes."
      ]
    ],
    "related": [
      "shopify-development",
      "wordpress-development",
      "website-design"
    ],
    "ctaName": "online store",
    "extra": {
      "file": "assets/cart.js",
      "status": "add to cart · no page reload",
      "code": "// Add to cart without leaving the page\nasync function addToCart(variantId, qty = 1) {\n  const res = await fetch('/cart/add.js', {\n    method: 'POST',\n    headers: { 'Content-Type': 'application/json' },\n    body: JSON.stringify({ id: variantId, quantity: qty })\n  });\n  const item = await res.json();\n  updateCartCount();\n  openCartDrawer(item);\n}",
      "marquee": [
        "Shopify",
        "WooCommerce",
        "Magento",
        "Product Setup",
        "Checkout Flow",
        "Store Migration",
        "E-commerce SEO",
        "Conversion",
        "Payments",
        "Shipping Rules"
      ],
      "fixes": [
        "We study where people drop off and fix the product page, cart and checkout steps that leak sales.",
        "We give you an honest recommendation based on your catalog, budget and team, not our preference.",
        "We clean up and import your catalog with proper variants, collections and filters.",
        "We plan, build and launch the store with payments, shipping and tracking set up properly."
      ],
      "testimonial": "dylan"
    }
  },
  {
    "slug": "web-development",
    "icon": "web",
    "name": "Website Development",
    "short": "Fast, custom websites on the right CMS",
    "mmShort": "Websites",
    "title": "Website Development Services | Dev Logic Studio",
    "meta": "Custom business websites on WordPress, Webflow, Squarespace, React and Vue. Fast, mobile-friendly and SEO-ready, built around your goals.",
    "image": "web-development-v2.webp",
    "imageAlt": "Developer writing code on a laptop",
    "h1Html": "Business websites that <em>work as hard</em> as you do",
    "lead": "We build fast, mobile-friendly websites that bring in leads and make your business look as good online as it is in person. Built on the right CMS for you, so updating it never feels like a chore.",
    "stats": [
      [
        "12+",
        "Technologies"
      ],
      [
        "8+",
        "Years building sites"
      ],
      [
        "SEO-ready",
        "From day one"
      ]
    ],
    "introH2": "Your website is often the first thing a customer sees.",
    "intro": [
      "If it's slow, outdated or confusing on a phone, people leave before they ever contact you. That's lost business you never even hear about.",
      "We build websites with a clear goal: get the right visitors to take action. Clean design, fast loading, solid SEO foundations and a CMS your team can actually use."
    ],
    "pains": [
      [
        "An outdated website",
        "it doesn't reflect how good your business really is."
      ],
      [
        "Not getting leads",
        "people visit but don't call, book or fill in the form."
      ],
      [
        "Broken on mobile",
        "layouts that fall apart on phones, where most visitors are."
      ],
      [
        "Stuck with the wrong platform",
        "a site builder you've outgrown or a CMS nobody can use."
      ]
    ],
    "features": [
      [
        "CMS Development",
        "Sites on WordPress, Joomla, Drupal, Strapi and other CMSs, set up so your team can manage content."
      ],
      [
        "WordPress & Joomla",
        "Custom themes and functionality on the world's most popular content platforms."
      ],
      [
        "Magento & Drupal",
        "Development for larger, more complex sites that need serious structure."
      ],
      [
        "Wix & Squarespace",
        "Custom builds and improvements on hosted site builders when simplicity matters most."
      ],
      [
        "React & Vue Development",
        "Modern, fast frontends for sites that need more interactivity or a custom experience."
      ],
      [
        "Custom Websites",
        "Hand-coded sites with no bloat, built exactly to your design and goals."
      ]
    ],
    "projects": [
      "pgt",
      "koda",
      "wci"
    ],
    "faqs": [
      [
        "How long does it take to build a website?",
        "A typical business website takes 3–6 weeks from kickoff to launch. Larger sites with more pages or custom features can take longer. We'll give you a clear timeline up front."
      ],
      [
        "Which platform will you use?",
        "Whatever fits you best. For most businesses that's WordPress, but we also build on Webflow, Squarespace, Wix, React and Vue depending on your needs and budget."
      ],
      [
        "Will my website be mobile-friendly?",
        "Yes. Every site is fully responsive and tested on phones, tablets and desktops before launch."
      ],
      [
        "Is SEO included?",
        "Yes. Every build includes the technical basics: clean code, fast loading, meta tags, headings, schema and a sitemap so Google can find and understand your pages."
      ],
      [
        "Can you redesign my current website?",
        "Yes. We can refresh the design, move you to a better platform, or rebuild from scratch while keeping your rankings safe."
      ]
    ],
    "related": [
      "wordpress-development",
      "website-design",
      "custom-web-development"
    ],
    "ctaName": "new website",
    "extra": {
      "file": "index.html",
      "status": "mobile · fast · SEO-ready",
      "code": "<head>\n  <title>Your Business | What You Do, Where</title>\n  <meta name=\"description\" content=\"...\">\n  <link rel=\"preload\" as=\"image\" href=\"hero.webp\">\n</head>\n<body>\n  <section class=\"hero\">\n    <h1>A clear headline. A clear offer.</h1>\n    <p>Why customers should pick you.</p>\n    <a class=\"btn\" href=\"#contact\">Book a call</a>\n  </section>\n</body>",
      "marquee": [
        "WordPress",
        "Webflow",
        "Squarespace",
        "Wix",
        "React",
        "Vue",
        "Drupal",
        "Joomla",
        "Landing Pages",
        "Responsive Design"
      ],
      "fixes": [
        "We redesign the site so it matches the quality of your business and builds trust fast.",
        "We structure every page around one clear action, with forms and calls-to-action that work.",
        "We build mobile-first and test on real phones, tablets and desktops before launch.",
        "We move you to a platform that fits your team, without losing content or rankings."
      ],
      "testimonial": "david"
    }
  },
  {
    "slug": "website-design",
    "icon": "design",
    "name": "UI/UX & Website Design",
    "short": "UI/UX, branding, logos and email templates",
    "mmShort": "UI/UX Design",
    "title": "UI/UX Design & Website Design Services | Dev Logic Studio",
    "meta": "UI/UX and website design: wireframes, Figma designs, branding, logos, app screens and email templates. Designs people enjoy using, built to convert.",
    "image": "design-services.webp",
    "imageAlt": "UI/UX designer sketching wireframes and branding concepts",
    "h1Html": "Designs people <em>enjoy using</em>, built to convert",
    "lead": "We design websites, apps and brand identities that look sharp and make sense to your users. And because we're developers too, every design is built to be realistic to code, not just pretty in a mockup.",
    "stats": [
      [
        "Figma",
        "Design to handoff"
      ],
      [
        "Dev-ready",
        "Designs that ship"
      ],
      [
        "Brand",
        "Logos & identity"
      ]
    ],
    "introH2": "Good design isn't decoration. It's how people decide to trust you.",
    "intro": [
      "Visitors judge a website in seconds. If the layout is cluttered or the next step isn't obvious, they leave, no matter how good your product is.",
      "We design with real users in mind: clear structure, easy navigation and a visual style that fits your brand. Then we hand off clean Figma files, or build it ourselves."
    ],
    "pains": [
      [
        "A brand that looks dated",
        "your logo and visuals don't match the quality of your work."
      ],
      [
        "Confusing user flow",
        "people can't find what they need or don't know what to click."
      ],
      [
        "Design that can't be built",
        "past designers handed over mockups developers struggled with."
      ],
      [
        "Inconsistent look",
        "every page, email and social post looks a little different."
      ]
    ],
    "features": [
      [
        "UI/UX Design",
        "Wireframes, user flows and high-fidelity Figma designs for websites and web apps."
      ],
      [
        "Logo Design",
        "Clean, memorable logos that work everywhere, from favicons to signage."
      ],
      [
        "Branding",
        "Color palettes, typography and simple brand guidelines so everything looks consistent."
      ],
      [
        "Mobile App Design",
        "App screens and flows designed for iOS and Android, ready for your dev team."
      ],
      [
        "Graphic Design",
        "Banners, social graphics and marketing visuals that match your brand."
      ],
      [
        "Email Templates",
        "Responsive, on-brand email templates for Klaviyo, Mailchimp and other platforms."
      ]
    ],
    "projects": [
      "koda",
      "humans",
      "escape"
    ],
    "faqs": [
      [
        "What do I get at the end of a design project?",
        "You'll get organized Figma files with all pages and states, plus exported assets. If we're also building the site, we take it straight into development."
      ],
      [
        "Can you design and build the website?",
        "Yes, and that's where we're strongest. Having design and development in the same hands means fewer surprises and a final site that matches the design."
      ],
      [
        "How many revisions are included?",
        "We agree on revision rounds at the start, but our goal is simple: we keep going until the design is right for your business."
      ],
      [
        "Do you only design websites?",
        "No. We also design logos, brand identities, mobile app screens, email templates and marketing graphics."
      ],
      [
        "Can you redesign just part of my site?",
        "Yes. We can redesign key pages like your homepage or product pages without touching the rest."
      ]
    ],
    "related": [
      "web-development",
      "shopify-development",
      "custom-web-development"
    ],
    "ctaName": "design project",
    "extra": {
      "file": "tokens.css",
      "status": "design system · ready for dev",
      "code": ":root {\n  --brand: #FFD60A;\n  --ink: #0A0A0A;\n  --font-display: 'Space Grotesk', sans-serif;\n  --radius-card: 24px;\n  --space-2: 8px;\n  --space-4: 16px;\n  --space-8: 32px;\n}\n.btn-primary {\n  background: var(--brand);\n  color: var(--ink);\n  padding: var(--space-4) var(--space-8);\n}",
      "marquee": [
        "UI/UX Design",
        "Figma",
        "Wireframes",
        "Branding",
        "Logo Design",
        "App Design",
        "Design Systems",
        "Email Templates",
        "Prototypes",
        "Graphic Design"
      ],
      "fixes": [
        "We refresh your logo, colors and type so your brand looks as good as your work.",
        "We map out user flows and wireframes first, so every page has an obvious next step.",
        "We design with development in mind, so what you approve is exactly what gets built.",
        "We create a simple design system so every page, email and post looks like one brand."
      ],
      "testimonial": "david"
    }
  },
  {
    "slug": "website-maintenance",
    "icon": "maint",
    "name": "Website Maintenance",
    "short": "Updates, security, backups and bug fixes",
    "mmShort": "Maintenance",
    "title": "Website Maintenance & Support Services | Dev Logic Studio",
    "meta": "Website maintenance for WordPress, Shopify and custom sites: updates, backups, security, malware removal, bug fixes, migrations and speed fixes.",
    "image": "maitainence.webp",
    "imageAlt": "Server room representing website hosting and maintenance",
    "h1Html": "Keep your website fast, secure and <em>online</em>",
    "lead": "We look after your website so you don't have to. Updates, backups, security, bug fixes and small changes, all handled by a developer who actually knows how your site is built.",
    "stats": [
      [
        "24/7",
        "Support available"
      ],
      [
        "Backups",
        "Before every change"
      ],
      [
        "Fixes",
        "Bugs & malware"
      ]
    ],
    "introH2": "Websites don't break all at once. They slowly fall apart.",
    "intro": [
      "A plugin update fails, a form stops sending, the site gets slower every month or something gets hacked. Usually you only find out when a customer tells you.",
      "Our maintenance work catches these problems early. We keep everything updated, backed up and monitored, and fix things fast when something does go wrong."
    ],
    "pains": [
      [
        "Your site was hacked",
        "malware, spam redirects or Google warnings scaring visitors away."
      ],
      [
        "Things keep breaking",
        "updates cause errors and nobody is there to fix them."
      ],
      [
        "No developer on call",
        "your old developer disappeared and you're stuck."
      ],
      [
        "Moving hosts feels risky",
        "you need a migration without downtime or lost data."
      ]
    ],
    "features": [
      [
        "Website Migration",
        "Move to a new host, domain or platform with no lost data and minimal downtime."
      ],
      [
        "Bug Fixing",
        "Broken layouts, errors, forms that don't send, checkout issues, found and fixed fast."
      ],
      [
        "Malware Removal",
        "Clean up hacked sites, remove malware, close the security holes and get you off blocklists."
      ],
      [
        "Hosting Management",
        "Server setup, SSL, DNS, email deliverability and hosting that fits your traffic."
      ],
      [
        "Performance Optimization",
        "Regular speed checks and fixes so your site doesn't slow down over time."
      ],
      [
        "Security Monitoring",
        "Updates, firewalls, uptime monitoring and regular backups to keep your site safe."
      ]
    ],
    "projects": [
      "wci",
      "holland",
      "lauzon"
    ],
    "faqs": [
      [
        "Which platforms do you maintain?",
        "WordPress, WooCommerce, Shopify, Magento, Squarespace, Wix and custom-coded websites."
      ],
      [
        "Can you fix my hacked website?",
        "Yes. We remove malware, find how it got in, patch the hole, harden security and help you get off Google's or your host's blocklist."
      ],
      [
        "Do you need to have built my site?",
        "No. We take over maintenance for sites built by other developers all the time. We start with a quick audit so we know what we're working with."
      ],
      [
        "How do maintenance plans work?",
        "You get a set amount of updates, monitoring, backups and development time each month. Need something bigger? We'll quote it separately."
      ],
      [
        "How fast do you respond to problems?",
        "Urgent issues like a down site or a broken checkout get priority. Most small fixes are done within one business day."
      ]
    ],
    "related": [
      "wordpress-development",
      "shopify-development",
      "web-development"
    ],
    "ctaName": "website's upkeep",
    "extra": {
      "file": "monthly-report.txt",
      "status": "all checks passed",
      "code": "Website care report\n-------------------------------------\n[ok]  Core, theme and plugins updated\n[ok]  Daily backups saved off-site\n[ok]  SSL certificate valid\n[ok]  Uptime monitored around the clock\n[ok]  Malware scan clean\n[fix] Broken contact form  -> repaired\n[fix] Slow product page    -> optimized\n-------------------------------------\nNext check scheduled.",
      "marquee": [
        "Updates",
        "Backups",
        "Security",
        "Malware Removal",
        "Bug Fixes",
        "Migrations",
        "Hosting",
        "Uptime Monitoring",
        "Speed Checks",
        "SSL & DNS"
      ],
      "fixes": [
        "We remove the malware, close the hole it came through and get you off any blocklists.",
        "We test updates before they go live and fix errors fast when something does break.",
        "We take over sites built by other developers all the time, starting with a quick audit.",
        "We migrate your site with full backups, minimal downtime and nothing left behind."
      ],
      "testimonial": "briers"
    }
  },
  {
    "slug": "custom-web-development",
    "icon": "custom",
    "name": "Custom Web Development",
    "short": "Web apps, Figma/PSD to HTML, React and PHP",
    "mmShort": "Custom Dev",
    "title": "Custom Web App Development | Dev Logic Studio",
    "meta": "Custom web apps with React, JavaScript and PHP, plus pixel-perfect Figma to HTML conversion. Built from scratch when off-the-shelf isn't enough.",
    "image": "custom-development.webp",
    "imageAlt": "Close-up of custom application code on screen",
    "h1Html": "When off-the-shelf <em>isn't enough</em>, we build it",
    "lead": "Custom web apps, dashboards, tools and pixel-perfect front-ends built from scratch. Whether you have a Figma file that needs coding or an idea that needs an app, we'll build it clean and ready to grow.",
    "stats": [
      [
        "React",
        "Modern frontends"
      ],
      [
        "APIs",
        "Integrations"
      ],
      [
        "1:1",
        "Figma to code match"
      ]
    ],
    "introH2": "Some problems just don't fit inside a template.",
    "intro": [
      "Maybe you need a client portal, a booking system, an internal tool or an app that connects three different services. Plugins and site builders only get you so far.",
      "We build custom solutions with clean, documented code using modern tools like React, Node.js and PHP, so it's fast today and easy to extend tomorrow."
    ],
    "pains": [
      [
        "No tool fits your process",
        "you're using spreadsheets and workarounds to run your business."
      ],
      [
        "A design that needs coding",
        "you have Figma or PSD files and need a pixel-perfect build."
      ],
      [
        "Systems that don't connect",
        "you need your website, CRM and other tools talking to each other."
      ],
      [
        "An MVP to launch",
        "you have an idea and need a working first version, fast."
      ]
    ],
    "features": [
      [
        "HTML5 / CSS3",
        "Clean, semantic, accessible markup and styling that loads fast on every device."
      ],
      [
        "JavaScript",
        "Interactive features, animations and custom functionality in vanilla JS or modern frameworks."
      ],
      [
        "React",
        "Single-page apps, dashboards and dynamic front-ends built with React and Nuxt/Vue."
      ],
      [
        "PHP & Node.js",
        "Back-end logic, APIs, databases and custom admin areas."
      ],
      [
        "PSD & Figma to HTML",
        "Pixel-perfect conversion of your designs into responsive, production-ready code."
      ],
      [
        "Custom Applications",
        "Portals, booking systems, calculators, internal tools and API integrations built around your workflow."
      ]
    ],
    "projects": [
      "pgt",
      "irasshai",
      "habico"
    ],
    "faqs": [
      [
        "What kind of custom projects do you take on?",
        "Web apps, client portals, dashboards, booking and quoting tools, API integrations, landing pages and Figma/PSD to HTML builds."
      ],
      [
        "Which technologies do you use?",
        "Mainly React, Vue/Nuxt, JavaScript, Node.js, Express, PHP, MySQL and MongoDB. We pick the stack that fits the project, not the other way around."
      ],
      [
        "Can you turn my Figma design into a website?",
        "Yes. We convert Figma, PSD and XD designs into responsive, pixel-perfect HTML/CSS/JS or into a CMS like WordPress or Shopify."
      ],
      [
        "Will I own the code?",
        "Yes. Once the project is paid for, the code is yours, along with access to the repository and documentation."
      ],
      [
        "Can you build an MVP quickly?",
        "Yes. We'll help you trim the idea down to the features that matter most, build that first, and improve from real feedback."
      ]
    ],
    "related": [
      "web-development",
      "website-design",
      "website-maintenance"
    ],
    "ctaName": "custom build",
    "extra": {
      "file": "QuoteCalculator.jsx",
      "status": "build passed · 0 warnings",
      "code": "export default function QuoteCalculator() {\n  const [size, setSize] = useState(800);\n  const price = useMemo(() => estimate(size), [size]);\n\n  return (\n    <form className=\"quote\">\n      <input type=\"range\" min={200} max={5000}\n        value={size}\n        onChange={e => setSize(+e.target.value)} />\n      <output>{formatPrice(price)}</output>\n      <button>Get my exact quote</button>\n    </form>\n  );\n}",
      "marquee": [
        "React",
        "Vue & Nuxt",
        "Node.js",
        "PHP",
        "REST APIs",
        "Figma to HTML",
        "PSD to HTML",
        "Dashboards",
        "Portals",
        "MVPs"
      ],
      "fixes": [
        "We build a tool around how you actually work, so you can finally retire the spreadsheets.",
        "We turn your design into clean, responsive code that matches it pixel for pixel.",
        "We connect your website, CRM and other tools through APIs so data flows on its own.",
        "We cut your idea down to what matters most and ship a working first version quickly."
      ],
      "testimonial": "dylan"
    }
  }
];

export const SERVICE_BY_SLUG: Record<string, Service> = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));

/** The four-step process shown on service pages. */
export const SERVICE_STEPS: Pair[] = [
  [
    "Free discovery call",
    "We talk through your goals, what's not working and what a win looks like for you."
  ],
  [
    "Clear plan & quote",
    "A written scope, timeline and fixed price. No vague estimates, no surprises."
  ],
  [
    "Design & build",
    "We build in milestones and share progress, so you're never left guessing."
  ],
  [
    "Launch & support",
    "We test everything, launch carefully and stay on for fixes and growth."
  ]
];
