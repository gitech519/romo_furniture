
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

  const title = `${productName} Sofa Upholstery Fabric | ROMO Furnishers`;

  const description = `Explore ${productName} sofa upholstery fabric from ROMO Furnishers. View available colors and inquire about wholesale fabric supply for furnishing businesses across Pakistan.`;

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
