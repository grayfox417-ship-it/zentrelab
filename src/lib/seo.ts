import { FAQS, PLANS, SITE_CONFIG, getPlanById } from "@/config/oferta";
import { SPOKES, type SpokeConfig } from "@/config/angulos";

const DEFAULT_SITE_URL = "https://zentrelab.vercel.app";

export function getSiteUrl(): string {
  const raw = (process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_URL).trim();
  const normalized = raw.startsWith("http") ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildHubJsonLd() {
  const siteUrl = getSiteUrl();

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${siteUrl}/#organization`,
        name: SITE_CONFIG.brand,
        description:
          "Laboratorio de ingeniería web y conversión directa en Chile. Sistemas digitales de alto rendimiento con integración a la pasarela de pagos que elijas, correos automáticos y panel propio.",
        url: siteUrl,
        email: SITE_CONFIG.publicContactEmail,
        priceRange: "$350.000 - $1.250.000 CLP",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Antofagasta",
          addressRegion: "Antofagasta",
          addressCountry: "CL",
        },
        areaServed: {
          "@type": "Country",
          name: "Chile",
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Planes Cupo Fundador Zentrelab",
          itemListElement: PLANS.map((plan) => ({
            "@type": "Offer",
            name: plan.name,
            description: `${plan.subtitle} (${plan.skuScope}). Valores netos.`,
            price: String(plan.founderPriceClp),
            priceCurrency: "CLP",
            availability: "https://schema.org/LimitedAvailability",
            url: `${siteUrl}/#planes`,
          })),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        name: SITE_CONFIG.brand,
        url: siteUrl,
        inLanguage: "es-CL",
        publisher: {
          "@id": `${siteUrl}/#organization`,
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${siteUrl}/#faq`,
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };
}

export function buildSpokeJsonLd(slug: SpokeConfig["slug"]) {
  const siteUrl = getSiteUrl();
  const spoke = SPOKES[slug];
  const recommended = getPlanById(spoke.recommendedPlanId);
  const spokeUrl = `${siteUrl}/${slug}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        "@id": `${spokeUrl}/#service`,
        name: `${SITE_CONFIG.brand} — ${
          slug === "marcas-dtc" ? "Sitios para Marcas DTC" : "Carpetas Web B2B Industriales"
        }`,
        description: spoke.subheadline,
        serviceType:
          slug === "marcas-dtc"
            ? "Diseño web e-commerce directo 1–15 SKUs"
            : "Diseño web corporativo B2B y servicios industriales",
        url: spokeUrl,
        areaServed: {
          "@type": "Country",
          name: "Chile",
        },
        provider: {
          "@id": `${siteUrl}/#organization`,
        },
        offers: {
          "@type": "Offer",
          name: recommended.name,
          price: String(recommended.founderPriceClp),
          priceCurrency: "CLP",
          availability: "https://schema.org/LimitedAvailability",
          url: spokeUrl,
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Inicio",
            item: siteUrl,
          },
          {
            "@type": "ListItem",
            position: 2,
            name:
              slug === "marcas-dtc"
                ? "Marcas DTC (1–15 SKUs)"
                : "Servicios Industriales & B2B",
            item: spokeUrl,
          },
        ],
      },
    ],
  };
}
