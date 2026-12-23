import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle =
  "Wholesale Curtain Fabric in Pakistan | ROMO Furnishers";

const pageDescription =
  "Wholesale curtain fabric and drapery fabric in Pakistan. Velvet, sheer, chenille and more. Lahore and Karachi showrooms, supply all over Pakistan. Get rates.";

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
      name: "Which fabric is best for curtains?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velvet, sheer and chenille are popular curtain fabrics. The best choice depends on room, look and budget.",
      },
    },
    {
      "@type": "Question",
      name: "What is curtain fabric price in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Curtain fabric price depends on fabric type, GSM, shade and quantity. WhatsApp ROMO Furnishers at 0313 5288233 for the latest rate.",
      },
    },
    {
      "@type": "Question",
      name: "Do you deliver curtain fabric all over Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ROMO Furnishers has showrooms in Lahore and Karachi and supplies curtain fabric all over Pakistan.",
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
            item: MOSHA_VELVET_PRODUCT,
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
