
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title:
    "Wholesale Sofa Fabric and Sofa Poshish in Pakistan by ROMO Furnishers",

  description:
    "Buy wholesale sofa fabric and sofa poshish from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furniture makers and dealers in Pakistan.",

  alternates: {
    canonical: `${siteUrl}/products/sofa`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/sofa`,
    siteName: "ROMO Furnishers",
    title:
      "Wholesale Sofa Fabric and Sofa Poshish in Pakistan by ROMO Furnishers",
    description:
      "Buy wholesale sofa fabric and sofa poshish from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furniture makers and dealers in Pakistan.",
  },
};

export default function SofaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
