import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle =
  "Wholesale Curtain Fabric and Drapery in Pakistan by ROMO";

const pageDescription =
  "Buy wholesale curtain fabric and drapery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for curtain makers and stores.";

export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  alternates: {
    canonical: `${siteUrl}/products/curtains`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/curtains`,
    siteName: "ROMO Furnishers",
    title: pageTitle,
    description: pageDescription,
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which fabric is best for curtains in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velvet is a popular curtain fabric for drawing rooms and bedrooms because it hangs beautifully and gives rich color depth. Mosha Velvet at 220 GSM works for curtains, drapery and matching cushions, with 36 shades available for wholesale buyers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I order matching curtain and sofa fabric?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Mosha Velvet is suitable for both curtains and sofa upholstery, so you can order matching fabric for sofas, cushions and drapery from the same shade. Contact us on WhatsApp at 0313 5288233.",
      },
    },
  ],
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/products/curtains#webpage`,
      url: `${siteUrl}/products/curtains`,
      name: pageTitle,
      description: pageDescription,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
      },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 1,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            item: { "@id": MOSHA_VELVET_PRODUCT["@id"] },
          },
        ],
      },
      breadcrumb: {
        "@id": `${siteUrl}/products/curtains#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Curtain Fabric", path: "/products/curtains" },
      ]),
      "@id": `${siteUrl}/products/curtains#breadcrumb`,
    },
    MOSHA_VELVET_PRODUCT,
  ],
};

export default function CurtainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />
      <JsonLd data={FAQ_JSON_LD} />
      {children}
    </>
  );
}
