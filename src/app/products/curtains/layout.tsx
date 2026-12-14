
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title: "Wholesale Curtain Fabrics in Pakistan | ROMO Furnishers",

  description:
    "Explore ROMO Furnishers' wholesale curtain and drapery fabrics for furnishing stores, fabric dealers and interior businesses across Pakistan.",

  alternates: {
    canonical: `${siteUrl}/products/curtains`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/curtains`,
    siteName: "ROMO Furnishers",
    title: "Wholesale Curtain Fabrics | ROMO Furnishers",
    description:
      "Explore premium wholesale curtain and drapery fabrics for furnishing businesses across Pakistan.",
  },
};

export default function CurtainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
