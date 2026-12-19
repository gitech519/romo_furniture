import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle = "Wholesale Fabric Digital Catalogs by ROMO Furnishers";

const pageDescription =
  "Browse ROMO Furnishers digital fabric catalogs for wholesale sofa, curtain and velvet fabrics, with shades for furnishing businesses across Pakistan.";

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
    description:
      "Browse ROMO Furnishers digital fabric catalogs for wholesale sofa, curtain and velvet upholstery fabrics, with available shades for furnishing businesses across Pakistan.",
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
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: 1,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Mosha Velvet CAT No. 105",
            url: `${siteUrl}/digital-catalog/105`,
          },
        ],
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
