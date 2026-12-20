import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { MOSHA_VELVET_PRODUCT, SITE_URL } from "@/lib/seo";

const siteUrl = SITE_URL;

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

  const title = `${productName} Curtain Fabric Wholesale in Pakistan by ROMO`;

  const description = `Buy ${productName} curtain fabric and drapery fabric wholesale from ROMO Furnishers. Check shades, GSM and stock for furnishing businesses in Pakistan.`;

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

export default async function CurtainProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Props["params"];
}) {
  const { id } = await params;

  return (
    <>
      {id === "mosha-velvet" && (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": [MOSHA_VELVET_PRODUCT],
          }}
        />
      )}
      {children}
    </>
  );
}
