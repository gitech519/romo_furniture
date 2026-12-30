import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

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

export default function DigitalCatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
