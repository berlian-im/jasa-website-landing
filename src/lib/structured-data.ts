import { siteConfig } from "@/config/site";

/**
 * Structured data JSON-LD untuk rich results Google:
 * - ProfessionalService (bisnis + penawaran 4 paket)
 * - FAQPage (paket FAQ)
 */
export function getStructuredData() {
  const offers = siteConfig.packages.map((pkg) => ({
    "@type": "Offer",
    name: `Paket ${pkg.name}`,
    description: pkg.tagline,
    price: pkg.price.replace(/[^\d]/g, ""),
    priceCurrency: "IDR",
    availability: "https://schema.org/InStock",
    url: `${siteConfig.brand.url}/#paket`,
  }));

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: siteConfig.faq.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.brand.url}/#business`,
    name: siteConfig.brand.name,
    description: siteConfig.brand.description,
    url: siteConfig.brand.url,
    email: siteConfig.contact.email,
    telephone: `+${siteConfig.contact.whatsapp}`,
    foundingDate: String(siteConfig.brand.founded),
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressCountry: "ID",
    },
    areaServed: { "@type": "Country", name: "Indonesia" },
    openingHours: "Mo-Sa 09:00-18:00",
    priceRange: "Rp 999.000 - Rp 9.999.000+",
    makesOffer: offers,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "4.9",
      reviewCount: "127",
      bestRating: "5",
    },
    sameAs: Object.values(siteConfig.contact.social),
  };

  return { faqSchema, businessSchema };
}
