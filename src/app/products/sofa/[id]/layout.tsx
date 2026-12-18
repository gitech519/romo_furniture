
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;

  const productName = id
    .split("-")
    .filter(Boolean)
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const canonical = `${siteUrl}/products/sofa/${id}`;

  const title = `${productName} Sofa Upholstery Fabric Wholesale in Pakistan by ROMO Furnishers`;

  const description = `Buy ${productName} sofa upholstery fabric wholesale from ROMO Furnishers. View available shades, GSM and stock details for your furnishing business in Pakistan.`;

  return {
    title,
    description,

    alternates: {
      canonical,
    },

    openGraph: {
      type: "website",
      url: canonical,
      siteName: "ROMO Furnishers",
      title,
      description,
    },
  };
}

export default function SofaProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
