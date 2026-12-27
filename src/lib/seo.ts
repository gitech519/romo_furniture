export const SITE_URL = "https://www.romofurnishers.com";

export const ORG_ID = `${SITE_URL}/#organization`;

export function absoluteUrl(path: string) {
  if (path === "/") return `${SITE_URL}/`;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

export function breadcrumbList(
  items: Array<{ name: string; path: string }>,
) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Verified product facts for the only live catalog (Mosha Velvet CAT No. 105).
 * Price confirmed by client on 27 Dec 2026: PKR 500 per yard.
 * No rating or review data is included because none is published.
 */
export const MOSHA_VELVET_PRODUCT = {
  "@type": "Product",
  "@id": `${SITE_URL}/products/sofa/mosha-velvet#product`,
  name: "Mosha Velvet",
  description:
    "Mosha Velvet (CAT No. 105) is a 220 GSM velvet fabric in 36 shades for sofa upholstery, cushions, headboards, curtains and drapery, supplied wholesale by ROMO Furnishers across Pakistan.",
  image: [
    `${SITE_URL}/products/Sofa%20product.webp`,
    `${SITE_URL}/products/curtain%20product.webp`,
  ],
  category: "Sofa upholstery and curtain fabric",
  material: "Velvet",
  offers: {
    "@type": "Offer",
    url: `${SITE_URL}/products/sofa/mosha-velvet`,
    price: "500",
    priceCurrency: "PKR",
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: "500",
      priceCurrency: "PKR",
      unitText: "yard",
    },
  },
  brand: {
    "@type": "Brand",
    name: "ROMO Furnishers",
  },
  manufacturer: {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "ROMO Furnishers",
    url: `${SITE_URL}/`,
  },
  additionalProperty: [
    {
      "@type": "PropertyValue",
      name: "Catalog number",
      value: "CAT No. 105",
    },
    {
      "@type": "PropertyValue",
      name: "Weight",
      value: "220 GSM",
    },
    {
      "@type": "PropertyValue",
      name: "Shades",
      value: "36",
    },
    {
      "@type": "PropertyValue",
      name: "Price",
      value: "PKR 500 per yard",
    },
  ],
  url: `${SITE_URL}/products/sofa/mosha-velvet`,
};
