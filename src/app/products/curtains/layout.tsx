
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title:
    "Wholesale Curtain and Drapery Fabric in Pakistan by ROMO Furnishers",

  description:
    "Buy wholesale curtain and drapery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furnishing stores and dealers in Pakistan.",

  alternates: {
    canonical: `${siteUrl}/products/curtains`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/curtains`,
    siteName: "ROMO Furnishers",
    title:
      "Wholesale Curtain and Drapery Fabric in Pakistan by ROMO Furnishers",
    description:
      "Buy wholesale curtain and drapery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furnishing stores and dealers in Pakistan.",
  },
};

export default function CurtainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
