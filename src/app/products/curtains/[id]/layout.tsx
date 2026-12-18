
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

/**
 * Curtain product slugs whose primary page lives under another category.
 * They stay accessible (linked from /products/curtains) but point their
 * canonical + og:url at the primary page so Google sees only one URL.
 */
const PRIMARY_PRODUCT_PATHS: Record<string, string> = {
  "mosha-velvet": "/products/sofa/mosha-velvet",
};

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

  const canonicalPath = PRIMARY_PRODUCT_PATHS[id] ?? `/products/curtains/${id}`;
  const canonical = `${siteUrl}${canonicalPath}`;

  const title = `${productName} Curtain Fabric Wholesale in Pakistan by ROMO Furnishers`;

  const description = `Buy ${productName} curtain fabric wholesale from ROMO Furnishers. Check available shades and stock for furnishing stores, dealers and interior businesses in Pakistan.`;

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
