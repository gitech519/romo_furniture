
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title: "Wholesale Sofa Upholstery Fabrics in Pakistan | ROMO Furnishers",

  description:
    "Explore ROMO Furnishers' wholesale sofa upholstery fabrics for furniture stores, furnishing dealers and interior businesses across Pakistan.",

  alternates: {
    canonical: `${siteUrl}/products/sofa`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/sofa`,
    siteName: "ROMO Furnishers",
    title: "Wholesale Sofa Upholstery Fabrics | ROMO Furnishers",
    description:
      "Explore wholesale sofa upholstery fabrics for furnishing businesses across Pakistan.",
  },
};

export default function SofaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
