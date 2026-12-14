
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact ROMO Furnishers for Wholesale Fabrics in Pakistan",
  description:
    "Contact ROMO Furnishers for wholesale furnishing fabric inquiries, mill pricing and bulk orders. Get in touch with our team in Lahore and Karachi.",
  alternates: {
    canonical: "https://www.romofurnishers.com/contact",
  },
  openGraph: {
    title: "Contact ROMO Furnishers for Wholesale Fabrics in Pakistan",
    description:
      "Contact ROMO Furnishers for wholesale furnishing fabric inquiries, mill pricing and bulk orders. Get in touch with our team in Lahore and Karachi.",
    url: "https://www.romofurnishers.com/contact",
    type: "website",
  },
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
