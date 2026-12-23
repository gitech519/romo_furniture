import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle =
  "Wholesale Sofa Fabric in Pakistan | ROMO Furnishers";

const pageDescription =
  "Wholesale sofa fabric and upholstery fabric in Pakistan. Velvet, chenille, suede and more. Lahore and Karachi showrooms, supply all over Pakistan. Get rates.";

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
        text: "Velvet, chenille and suede are popular for sofas. The best choice depends on use, color and budget. ROMO Furnishers can help you pick the right option.",
      },
    },
    {
      "@type": "Question",
      name: "What is the sofa fabric price in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Sofa fabric price depends on fabric type, GSM, shade and order quantity. WhatsApp ROMO Furnishers at 0313 5288233 for the latest wholesale rate.",
      },
    },
    {
      "@type": "Question",
      name: "Do you deliver sofa fabric all over Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ROMO Furnishers has showrooms in Lahore and Karachi and supplies sofa fabric all over Pakistan.",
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
            item: MOSHA_VELVET_PRODUCT,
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
