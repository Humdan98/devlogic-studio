// SEO for every page, carried over word for word from the original site.
// Titles, descriptions, canonicals, Open Graph images and structured data (JSON-LD).

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  /** e.g. "noindex, follow" */
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage: string;
  /** defaults to "website" */
  ogType?: "website" | "profile";
  jsonLd?: object;
}

export const SEO = {
  "/": {
    "title": "Web Development | Shopify Plus, WordPress & Custom Solutions | Dev Logic Studio",
    "description": "Dev Logic Studio builds Shopify stores, WordPress sites and custom web apps that help businesses grow. Developer-led, 8+ years of experience. Get a free quote.",
    "canonical": "https://devlogicstudio.com/",
    "ogDescription": "Websites, online stores and custom web apps built by a developer-led studio with 8+ years of experience.",
    "ogImage": "/assets/og-default.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ProfessionalService",
          "@id": "https://devlogicstudio.com/#business",
          "name": "Dev Logic Studio",
          "url": "https://devlogicstudio.com/",
          "logo": "https://devlogicstudio.com/assets/apple-touch-icon.png",
          "image": "https://devlogicstudio.com/assets/og-default.jpg",
          "email": "hello@devlogicstudio.com",
          "description": "Developer-led web studio building Shopify stores, WordPress sites, e-commerce platforms and custom web applications.",
          "areaServed": "Worldwide",
          "founder": {
            "@type": "Person",
            "name": "Hamdan Zafar",
            "url": "https://devlogicstudio.com/about/"
          },
          "sameAs": [
            "https://www.linkedin.com/company/dev-logic-studio/",
            "https://www.upwork.com/freelancers/hamdanzafar"
          ],
          "knowsAbout": [
            "Shopify",
            "Shopify Plus",
            "WordPress",
            "WooCommerce",
            "E-commerce development",
            "UI/UX design",
            "Website maintenance",
            "React"
          ],
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Web development services",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shopify Development",
                  "url": "https://devlogicstudio.com/services/shopify-development/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "WordPress Development",
                  "url": "https://devlogicstudio.com/services/wordpress-development/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "E-commerce Development",
                  "url": "https://devlogicstudio.com/services/ecommerce-development/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Website Development",
                  "url": "https://devlogicstudio.com/services/web-development/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "UI/UX & Website Design",
                  "url": "https://devlogicstudio.com/services/website-design/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Website Maintenance",
                  "url": "https://devlogicstudio.com/services/website-maintenance/"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Web Development",
                  "url": "https://devlogicstudio.com/services/custom-web-development/"
                }
              }
            ]
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://devlogicstudio.com/#website",
          "url": "https://devlogicstudio.com/",
          "name": "Dev Logic Studio",
          "publisher": {
            "@id": "https://devlogicstudio.com/#business"
          }
        }
      ]
    }
  },
  "/about/": {
    "title": "About Dev Logic Studio | Shopify & WordPress Web Studio",
    "description": "Dev Logic Studio is a small web studio led by Hamdan Zafar, with 8+ years building Shopify, Shopify Plus and WordPress sites. You work directly with the developer.",
    "canonical": "https://devlogicstudio.com/about/",
    "robots": "noindex, follow",
    "ogImage": "/assets/og-default.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "AboutPage",
          "name": "About Dev Logic Studio",
          "url": "https://devlogicstudio.com/about/",
          "about": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com",
            "founder": {
              "@type": "Person",
              "name": "Hamdan Zafar",
              "jobTitle": "Founder & Lead Developer"
            }
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "About",
              "item": "https://devlogicstudio.com/about/"
            }
          ]
        }
      ]
    }
  },
  "/privacy/": {
    "title": "Privacy Policy | Dev Logic Studio",
    "description": "How Dev Logic Studio handles the information you share through our website and contact form. Plain English, no tracking cookies.",
    "canonical": "https://devlogicstudio.com/privacy/",
    "ogImage": "/assets/og-default.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "Privacy Policy",
      "url": "https://devlogicstudio.com/privacy/",
      "isPartOf": {
        "@id": "https://devlogicstudio.com/#website"
      }
    }
  },
  "/resume/": {
    "title": "Hamdan Zafar — Resume | Dev Logic Studio",
    "description": "Hamdan Zafar — Full Stack Web & E-commerce Developer, Shopify Plus Specialist, and founder of Dev Logic Studio. 8+ years of experience, verified on Upwork.",
    "canonical": "https://devlogicstudio.com/resume/",
    "robots": "noindex, follow",
    "ogTitle": "About Me — Hamdan Zafar | Dev Logic Studio",
    "ogDescription": "Full Stack Web & E-commerce Developer, Shopify Plus Specialist, and founder of Dev Logic Studio.",
    "ogType": "profile",
    "ogImage": "/assets/og-default.jpg"
  },
  "/services/": {
    "title": "Shopify, WordPress & Web Services | Dev Logic Studio",
    "description": "Explore Dev Logic Studio's services: Shopify and WordPress development, e-commerce stores, website design, maintenance and custom web applications.",
    "canonical": "https://devlogicstudio.com/services/",
    "ogImage": "/assets/og-default.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "ItemList",
          "name": "Dev Logic Studio services",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Shopify Development",
              "url": "https://devlogicstudio.com/services/shopify-development/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "WordPress Development",
              "url": "https://devlogicstudio.com/services/wordpress-development/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "E-commerce Development",
              "url": "https://devlogicstudio.com/services/ecommerce-development/"
            },
            {
              "@type": "ListItem",
              "position": 4,
              "name": "Website Development",
              "url": "https://devlogicstudio.com/services/web-development/"
            },
            {
              "@type": "ListItem",
              "position": 5,
              "name": "UI/UX & Website Design",
              "url": "https://devlogicstudio.com/services/website-design/"
            },
            {
              "@type": "ListItem",
              "position": 6,
              "name": "Website Maintenance",
              "url": "https://devlogicstudio.com/services/website-maintenance/"
            },
            {
              "@type": "ListItem",
              "position": 7,
              "name": "Custom Web Development",
              "url": "https://devlogicstudio.com/services/custom-web-development/"
            }
          ]
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            }
          ]
        }
      ]
    }
  },
  "/services/shopify-development/": {
    "title": "Shopify & Shopify Plus Development | Dev Logic Studio",
    "description": "Custom Shopify and Shopify Plus development: theme builds, redesigns, custom sections, app integrations and speed fixes. 8+ years building stores that sell.",
    "canonical": "https://devlogicstudio.com/services/shopify-development/",
    "ogImage": "/assets/og-shopify-development.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "Shopify Development",
          "serviceType": "Shopify Development",
          "description": "Custom Shopify and Shopify Plus development: theme builds, redesigns, custom sections, app integrations and speed fixes. 8+ years building stores that sell.",
          "url": "https://devlogicstudio.com/services/shopify-development/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Shopify Development",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Theme Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shopify Redesigns"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Sections & Blocks"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shopify Plus & Checkout"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Apps & Integrations"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Speed & CRO Fixes"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Shopify Development",
              "item": "https://devlogicstudio.com/services/shopify-development/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How long does a custom Shopify store take?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A focused theme customization usually takes 1–3 weeks. A full custom theme or redesign is typically 4–8 weeks, depending on the number of templates, integrations and how ready the content is."
              }
            },
            {
              "@type": "Question",
              "name": "Do you work with Shopify Plus?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We've worked on Shopify Plus stores, including checkout customizations, Checkout Champ funnels, A/B testing and ongoing development for high-volume brands."
              }
            },
            {
              "@type": "Question",
              "name": "Can you redesign my store without hurting SEO?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We keep your URLs, set up redirects where anything changes, carry over meta data and test before launch so rankings and sales don't take a hit."
              }
            },
            {
              "@type": "Question",
              "name": "Will I be able to edit the store myself?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "That's the goal. We build with sections and blocks so you can change text, images and layouts in the theme editor without touching code."
              }
            },
            {
              "@type": "Question",
              "name": "Can you fix or improve an existing theme?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Absolutely. A lot of our Shopify work is improving stores that already exist: speed fixes, new sections, bug fixes and app clean-ups."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/wordpress-development/": {
    "title": "WordPress Development Services | Dev Logic Studio",
    "description": "Custom WordPress development: themes, plugins, WooCommerce, speed optimization and SEO improvements. Fast, secure WordPress sites your team can easily update.",
    "canonical": "https://devlogicstudio.com/services/wordpress-development/",
    "ogImage": "/assets/og-wordpress-development.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "WordPress Development",
          "serviceType": "WordPress Development",
          "description": "Custom WordPress development: themes, plugins, WooCommerce, speed optimization and SEO improvements. Fast, secure WordPress sites your team can easily update.",
          "url": "https://devlogicstudio.com/services/wordpress-development/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "WordPress Development",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Theme Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Plugin Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "WooCommerce Integration"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Speed Optimization"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "SEO Improvements"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Site Consultation"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "WordPress Development",
              "item": "https://devlogicstudio.com/services/wordpress-development/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Do you use page builders like Elementor?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We can work with them if your site already uses one, but for new builds we usually recommend a custom theme with Gutenberg blocks. It's faster, cleaner and easier to maintain."
              }
            },
            {
              "@type": "Question",
              "name": "Can you speed up my existing WordPress site?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We start with an audit of plugins, theme, images and hosting, then fix the biggest problems first. Most sites see a big jump in speed scores."
              }
            },
            {
              "@type": "Question",
              "name": "Can you build custom functionality?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We build custom plugins and post types for things like property listings, booking flows, calculators and third-party integrations."
              }
            },
            {
              "@type": "Question",
              "name": "Will my team be able to edit content?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Every build is set up so you can update text, images and pages yourself, and we'll walk you through it before handover."
              }
            },
            {
              "@type": "Question",
              "name": "Do you offer ongoing WordPress support?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, through our maintenance plans: updates, backups, security monitoring, bug fixes and small changes each month."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/ecommerce-development/": {
    "title": "E-commerce Website Development | Dev Logic Studio",
    "description": "E-commerce website development on Shopify, WooCommerce and Magento. Conversion-focused online stores, product setup, store optimization and e-commerce SEO.",
    "canonical": "https://devlogicstudio.com/services/ecommerce-development/",
    "ogImage": "/assets/og-ecommerce-development.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "E-commerce Development",
          "serviceType": "E-commerce Development",
          "description": "E-commerce website development on Shopify, WooCommerce and Magento. Conversion-focused online stores, product setup, store optimization and e-commerce SEO.",
          "url": "https://devlogicstudio.com/services/ecommerce-development/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "E-commerce Development",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Shopify Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "WooCommerce Stores"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Magento Stores"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Product Management"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Store Optimization"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "E-commerce SEO"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "E-commerce Development",
              "item": "https://devlogicstudio.com/services/ecommerce-development/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Which platform should I choose?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on your catalog, budget and team. Shopify is great for most brands that want simple management. WooCommerce suits businesses that want full control with WordPress. Magento fits larger, complex catalogs. We'll recommend honestly based on your needs."
              }
            },
            {
              "@type": "Question",
              "name": "Can you migrate my store to a new platform?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We migrate products, customers, orders and content, and set up redirects so you keep your SEO."
              }
            },
            {
              "@type": "Question",
              "name": "Do you help with product uploads?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can import and organize your products, variants, images and collections, including bulk imports from spreadsheets."
              }
            },
            {
              "@type": "Question",
              "name": "How much does an e-commerce website cost?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "It depends on the platform, design and features. Get in touch with what you need and we'll send a clear quote with no surprises."
              }
            },
            {
              "@type": "Question",
              "name": "Do you work on existing stores?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, a lot of our work is improving stores that are already live: speed, conversion, new features and bug fixes."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/web-development/": {
    "title": "Website Development Services | Dev Logic Studio",
    "description": "Custom business websites on WordPress, Webflow, Squarespace, React and Vue. Fast, mobile-friendly and SEO-ready, built around your goals.",
    "canonical": "https://devlogicstudio.com/services/web-development/",
    "ogImage": "/assets/og-web-development.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "Website Development",
          "serviceType": "Website Development",
          "description": "Custom business websites on WordPress, Webflow, Squarespace, React and Vue. Fast, mobile-friendly and SEO-ready, built around your goals.",
          "url": "https://devlogicstudio.com/services/web-development/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Website Development",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "CMS Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "WordPress & Joomla"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Magento & Drupal"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Wix & Squarespace"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "React & Vue Development"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Websites"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Website Development",
              "item": "https://devlogicstudio.com/services/web-development/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "How long does it take to build a website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "A typical business website takes 3–6 weeks from kickoff to launch. Larger sites with more pages or custom features can take longer. We'll give you a clear timeline up front."
              }
            },
            {
              "@type": "Question",
              "name": "Which platform will you use?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Whatever fits you best. For most businesses that's WordPress, but we also build on Webflow, Squarespace, Wix, React and Vue depending on your needs and budget."
              }
            },
            {
              "@type": "Question",
              "name": "Will my website be mobile-friendly?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Every site is fully responsive and tested on phones, tablets and desktops before launch."
              }
            },
            {
              "@type": "Question",
              "name": "Is SEO included?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Every build includes the technical basics: clean code, fast loading, meta tags, headings, schema and a sitemap so Google can find and understand your pages."
              }
            },
            {
              "@type": "Question",
              "name": "Can you redesign my current website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can refresh the design, move you to a better platform, or rebuild from scratch while keeping your rankings safe."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/website-design/": {
    "title": "UI/UX Design & Website Design Services | Dev Logic Studio",
    "description": "UI/UX and website design: wireframes, Figma designs, branding, logos, app screens and email templates. Designs people enjoy using, built to convert.",
    "canonical": "https://devlogicstudio.com/services/website-design/",
    "ogImage": "/assets/og-website-design.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "UI/UX & Website Design",
          "serviceType": "UI/UX & Website Design",
          "description": "UI/UX and website design: wireframes, Figma designs, branding, logos, app screens and email templates. Designs people enjoy using, built to convert.",
          "url": "https://devlogicstudio.com/services/website-design/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "UI/UX & Website Design",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "UI/UX Design"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Logo Design"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Branding"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Mobile App Design"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Graphic Design"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Email Templates"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "UI/UX & Website Design",
              "item": "https://devlogicstudio.com/services/website-design/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What do I get at the end of a design project?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You'll get organized Figma files with all pages and states, plus exported assets. If we're also building the site, we take it straight into development."
              }
            },
            {
              "@type": "Question",
              "name": "Can you design and build the website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes, and that's where we're strongest. Having design and development in the same hands means fewer surprises and a final site that matches the design."
              }
            },
            {
              "@type": "Question",
              "name": "How many revisions are included?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "We agree on revision rounds at the start, but our goal is simple: we keep going until the design is right for your business."
              }
            },
            {
              "@type": "Question",
              "name": "Do you only design websites?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. We also design logos, brand identities, mobile app screens, email templates and marketing graphics."
              }
            },
            {
              "@type": "Question",
              "name": "Can you redesign just part of my site?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We can redesign key pages like your homepage or product pages without touching the rest."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/website-maintenance/": {
    "title": "Website Maintenance & Support Services | Dev Logic Studio",
    "description": "Website maintenance for WordPress, Shopify and custom sites: updates, backups, security, malware removal, bug fixes, migrations and speed fixes.",
    "canonical": "https://devlogicstudio.com/services/website-maintenance/",
    "ogImage": "/assets/og-website-maintenance.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "Website Maintenance",
          "serviceType": "Website Maintenance",
          "description": "Website maintenance for WordPress, Shopify and custom sites: updates, backups, security, malware removal, bug fixes, migrations and speed fixes.",
          "url": "https://devlogicstudio.com/services/website-maintenance/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Website Maintenance",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Website Migration"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Bug Fixing"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Malware Removal"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Hosting Management"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Performance Optimization"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Security Monitoring"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Website Maintenance",
              "item": "https://devlogicstudio.com/services/website-maintenance/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "Which platforms do you maintain?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "WordPress, WooCommerce, Shopify, Magento, Squarespace, Wix and custom-coded websites."
              }
            },
            {
              "@type": "Question",
              "name": "Can you fix my hacked website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We remove malware, find how it got in, patch the hole, harden security and help you get off Google's or your host's blocklist."
              }
            },
            {
              "@type": "Question",
              "name": "Do you need to have built my site?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "No. We take over maintenance for sites built by other developers all the time. We start with a quick audit so we know what we're working with."
              }
            },
            {
              "@type": "Question",
              "name": "How do maintenance plans work?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "You get a set amount of updates, monitoring, backups and development time each month. Need something bigger? We'll quote it separately."
              }
            },
            {
              "@type": "Question",
              "name": "How fast do you respond to problems?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Urgent issues like a down site or a broken checkout get priority. Most small fixes are done within one business day."
              }
            }
          ]
        }
      ]
    }
  },
  "/services/custom-web-development/": {
    "title": "Custom Web App Development | Dev Logic Studio",
    "description": "Custom web apps with React, JavaScript and PHP, plus pixel-perfect Figma to HTML conversion. Built from scratch when off-the-shelf isn't enough.",
    "canonical": "https://devlogicstudio.com/services/custom-web-development/",
    "ogImage": "/assets/og-custom-web-development.jpg",
    "jsonLd": {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Service",
          "name": "Custom Web Development",
          "serviceType": "Custom Web Development",
          "description": "Custom web apps with React, JavaScript and PHP, plus pixel-perfect Figma to HTML conversion. Built from scratch when off-the-shelf isn't enough.",
          "url": "https://devlogicstudio.com/services/custom-web-development/",
          "provider": {
            "@type": "ProfessionalService",
            "name": "Dev Logic Studio",
            "url": "https://devlogicstudio.com/",
            "email": "hello@devlogicstudio.com"
          },
          "areaServed": "Worldwide",
          "hasOfferCatalog": {
            "@type": "OfferCatalog",
            "name": "Custom Web Development",
            "itemListElement": [
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "HTML5 / CSS3"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "JavaScript"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "React"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "PHP & Node.js"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "PSD & Figma to HTML"
                }
              },
              {
                "@type": "Offer",
                "itemOffered": {
                  "@type": "Service",
                  "name": "Custom Applications"
                }
              }
            ]
          }
        },
        {
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "https://devlogicstudio.com/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Services",
              "item": "https://devlogicstudio.com/services/"
            },
            {
              "@type": "ListItem",
              "position": 3,
              "name": "Custom Web Development",
              "item": "https://devlogicstudio.com/services/custom-web-development/"
            }
          ]
        },
        {
          "@type": "FAQPage",
          "mainEntity": [
            {
              "@type": "Question",
              "name": "What kind of custom projects do you take on?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Web apps, client portals, dashboards, booking and quoting tools, API integrations, landing pages and Figma/PSD to HTML builds."
              }
            },
            {
              "@type": "Question",
              "name": "Which technologies do you use?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Mainly React, Vue/Nuxt, JavaScript, Node.js, Express, PHP, MySQL and MongoDB. We pick the stack that fits the project, not the other way around."
              }
            },
            {
              "@type": "Question",
              "name": "Can you turn my Figma design into a website?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We convert Figma, PSD and XD designs into responsive, pixel-perfect HTML/CSS/JS or into a CMS like WordPress or Shopify."
              }
            },
            {
              "@type": "Question",
              "name": "Will I own the code?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. Once the project is paid for, the code is yours, along with access to the repository and documentation."
              }
            },
            {
              "@type": "Question",
              "name": "Can you build an MVP quickly?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Yes. We'll help you trim the idea down to the features that matter most, build that first, and improve from real feedback."
              }
            }
          ]
        }
      ]
    }
  }
} satisfies Record<string, PageSeo>;

export type Route = keyof typeof SEO;
