import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import {
  MOSHA_VELVET_PRODUCT,
  SITE_URL,
  breadcrumbList,
} from "@/lib/seo";
import { MOSHA_SOFA_FAQS } from "@/lib/faqs";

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

  const title =
    id === "mosha-velvet"
      ? "Velvet Sofa Fabric Wholesale in Pakistan by ROMO Furnishers"
      : `${productName} Sofa Fabric by ROMO Furnishers`;

  const description =
    id === "mosha-velvet"
      ? "Velvet sofa fabric wholesale in Pakistan. Mosha Velvet CAT 105, 220 GSM, 36 shades, PKR 500 per yard. WhatsApp for stock. Lahore and Karachi showrooms."
      : `Buy ${productName} sofa fabric from ROMO Furnishers. All furnishing fabrics available. Lahore and Karachi showrooms, supply all over Pakistan.`;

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
        { name: "Sofa Fabric", path: "/products/sofa" },
        { name: "Mosha Velvet", path: "/products/sofa/mosha-velvet" },
      ]),
      "@id": `${siteUrl}/products/sofa/mosha-velvet#breadcrumb`,
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/products/sofa/mosha-velvet#faq`,
      mainEntity: MOSHA_SOFA_FAQS.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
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
