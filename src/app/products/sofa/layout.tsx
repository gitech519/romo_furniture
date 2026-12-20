import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle =
  "Wholesale Sofa Fabric and Upholstery in Pakistan by ROMO";

const pageDescription =
  "Buy wholesale sofa fabric and sofa upholstery from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock in Lahore and Karachi.";

export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  alternates: {
    canonical: `${siteUrl}/products/sofa`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/sofa`,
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
      name: "Which fabric is best for sofa upholstery?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velvet is a popular choice for sofa upholstery because it looks premium and holds color well. Mosha Velvet at 220 GSM is suitable for sofas, cushions and headboards, with 36 shades available for wholesale buyers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy sofa fabric wholesale for my furniture business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ROMO Furnishers supplies wholesale sofa fabric to furniture makers, upholstery shops, sofa dealers and furnishing stores. Contact us on WhatsApp at 0313 5288233 with your shade and quantity requirements.",
      },
    },
  ],
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/products/sofa#webpage`,
      url: `${siteUrl}/products/sofa`,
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
        "@id": `${siteUrl}/products/sofa#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Sofa Fabric", path: "/products/sofa" },
      ]),
      "@id": `${siteUrl}/products/sofa#breadcrumb`,
    },
    MOSHA_VELVET_PRODUCT,
  ],
};

export default function SofaLayout({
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
