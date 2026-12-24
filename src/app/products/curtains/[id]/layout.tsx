import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { MOSHA_VELVET_PRODUCT, SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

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

  const title =
    id === "mosha-velvet"
      ? "Mosha Velvet Curtain Fabric Wholesale in Pakistan by ROMO Furnishers"
      : `${productName} Curtain Fabric by ROMO Furnishers`;

  const description =
    id === "mosha-velvet"
      ? "Mosha Velvet CAT 105 curtain fabric, 220 GSM, 36 shades for curtains and drapery. Wholesale rates. Lahore & Karachi showrooms, all over Pakistan."
      : `Buy ${productName} curtain and drapery fabric from ROMO Furnishers. All furnishing fabrics available. Lahore and Karachi showrooms, supply all over Pakistan.`;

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
      locale: "en_PK",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

const MOSHA_PRODUCT_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    MOSHA_VELVET_PRODUCT,
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Curtain Fabric", path: "/products/curtains" },
        { name: "Mosha Velvet", path: "/products/curtains/mosha-velvet" },
      ]),
      "@id": `${siteUrl}/products/curtains/mosha-velvet#breadcrumb`,
    },
  ],
};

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
      {id === "mosha-velvet" && <JsonLd data={MOSHA_PRODUCT_PAGE_JSON_LD} />}
      {children}
    </>
  );
}
