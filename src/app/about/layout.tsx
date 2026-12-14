
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About ROMO Furnishers Wholesale Fabric Supplier in Pakistan",
  description:
    "Get to know ROMO Furnishers, a wholesale supplier of quality furnishing fabrics for furniture stores, fabric dealers and interior businesses across Pakistan.",
  alternates: {
    canonical: "https://www.romofurnishers.com/about",
  },
  openGraph: {
    title: "About ROMO Furnishers Wholesale Fabric Supplier in Pakistan",
    description:
      "Get to know ROMO Furnishers, a wholesale supplier of quality furnishing fabrics for furniture stores, fabric dealers and interior businesses across Pakistan.",
    url: "https://www.romofurnishers.com/about",
    type: "website",
  },
};

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
