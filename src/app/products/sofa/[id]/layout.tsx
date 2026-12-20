import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";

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

  const canonical = `${siteUrl}/products/sofa/${id}`;

  const title = `${productName} Sofa Upholstery Fabric Wholesale by ROMO`;

  const description = `Buy ${productName} sofa upholstery fabric wholesale from ROMO Furnishers. View shades, GSM and stock details for furnishing businesses in Pakistan.`;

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

const MOSHA_PRODUCT_PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    MOSHA_VELVET_PRODUCT,
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Sofa Fabric", path: "/products/sofa" },
        { name: "Mosha Velvet", path: "/products/sofa/mosha-velvet" },
      ]),
      "@id": `${siteUrl}/products/sofa/mosha-velvet#breadcrumb`,
    },
  ],
};

export default async function SofaProductLayout({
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
