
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

  const canonical = `${siteUrl}/products/curtains/${id}`;

  const title = `${productName} Curtain Fabric | ROMO Furnishers`;

  const description = `Explore ${productName} curtain fabric from ROMO Furnishers. Discover wholesale curtain fabrics for furnishing stores, dealers and interior businesses across Pakistan.`;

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

export default function CurtainProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
