
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title: "Wholesale Fabric Digital Catalogs | ROMO Furnishers",

  description:
    "Browse ROMO Furnishers' digital fabric catalogs, including wholesale sofa upholstery and curtain fabrics with available shades for furnishing businesses across Pakistan.",

  alternates: {
    canonical: `${siteUrl}/digital-catalog`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/digital-catalog`,
    siteName: "ROMO Furnishers",
    title: "Wholesale Fabric Digital Catalogs | ROMO Furnishers",
    description:
      "Explore ROMO Furnishers' digital fabric catalogs and available fabric shades for furnishing businesses across Pakistan.",
  },
};

export default function DigitalCatalogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
