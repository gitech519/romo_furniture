import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle = "Wholesale Fabric Digital Catalogs by ROMO Furnishers";

const pageDescription =
  "Browse ROMO Furnishers wholesale fabric catalogs for sofa, curtain and upholstery fabrics. All fabrics and catalogs available for B2B buyers in Pakistan.";

export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  alternates: {
    canonical: `${siteUrl}/digital-catalog`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/digital-catalog`,
    siteName: "ROMO Furnishers",
    title: pageTitle,
    description: pageDescription,
  },
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "CollectionPage",
      "@id": `${siteUrl}/digital-catalog#webpage`,
      url: `${siteUrl}/digital-catalog`,
      name: pageTitle,
      description: pageDescription,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
      },
      breadcrumb: {
        "@id": `${siteUrl}/digital-catalog#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Digital Catalog", path: "/digital-catalog" },
      ]),
      "@id": `${siteUrl}/digital-catalog#breadcrumb`,
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/digital-catalog#faq`,
      mainEntity: [
        {
          "@type": "Question",
          name: "What is the wholesale sofa fabric price in Pakistan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Price depends on fabric type, GSM, shade and quantity. WhatsApp the catalog number and required meters to ROMO Furnishers at 0313 5288233 for the latest rate.",
          },
        },
        {
          "@type": "Question",
          name: "Do you have all fabric catalogs available?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. All furnishing fabric catalogs are available, including sofa, curtain and upholstery fabrics.",
          },
        },
        {
          "@type": "Question",
          name: "Do you deliver all over Pakistan?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Yes. ROMO Furnishers supplies wholesale fabrics all over Pakistan. Showrooms are in Lahore and Karachi.",
          },
        },
      ],
    },
  ],
};

export default function DigitalCatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />
      {children}
    </>
  );
}
