
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ROMO Furnishers Fabric Showroom in Lahore and Karachi",
  description:
    "Visit ROMO Furnishers to explore wholesale furnishing fabrics, inspect fabric rolls and sample books, and discuss bulk requirements with our team in Lahore and Karachi.",
  alternates: {
    canonical: "https://www.romofurnishers.com/showroom",
  },
  openGraph: {
    title: "ROMO Furnishers Fabric Showroom in Lahore and Karachi",
    description:
      "Visit ROMO Furnishers to explore wholesale furnishing fabrics, inspect fabric rolls and sample books, and discuss bulk requirements with our team in Lahore and Karachi.",
    url: "https://www.romofurnishers.com/showroom",
    type: "website",
  },
};

export default function ShowroomLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
