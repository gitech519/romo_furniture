
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title: "Wholesale Fabric Digital Catalogs by ROMO Furnishers",

  description:
    "Browse ROMO Furnishers digital fabric catalogs for wholesale sofa upholstery and curtain fabrics, with available shades for furnishing businesses across Pakistan.",

  alternates: {
    canonical: `${siteUrl}/digital-catalog`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/digital-catalog`,
    siteName: "ROMO Furnishers",
    title: "Wholesale Fabric Digital Catalogs by ROMO Furnishers",
    description:
      "Browse ROMO Furnishers digital fabric catalogs for wholesale sofa upholstery and curtain fabrics, with available shades for furnishing businesses across Pakistan.",
  },
};

export default function DigitalCatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
