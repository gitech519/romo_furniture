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
          name: "How do I get the wholesale price of a fabric from the catalog?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Share the catalog number, article number, required meters or rolls and your city on WhatsApp at 0313 5288233. ROMO Furnishers confirms current wholesale rates, stock availability and delivery details for all furnishing fabrics across Pakistan.",
          },
        },
        {
          "@type": "Question",
          name: "Which fabric catalogs are available at ROMO Furnishers?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "ROMO Furnishers offers all furnishing fabric catalogs and fabric collections, including sofa fabric, curtain fabric, upholstery fabric, velvet, sheer, chenille, jute, organza and more. Contact us on WhatsApp at 0313 5288233 for any catalog or fabric requirement.",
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
