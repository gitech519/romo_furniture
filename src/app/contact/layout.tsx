import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle = "Contact ROMO Furnishers | Wholesale Fabric Rates & Quotes";

const pageDescription =
  "Contact ROMO Furnishers for wholesale sofa, curtain and upholstery fabric rates. WhatsApp for quotes. Showrooms in Lahore and Karachi, supply all over Pakistan.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/contact`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/contact`,
    type: "website",
  },
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ContactPage",
      "@id": `${siteUrl}/contact#webpage`,
      url: `${siteUrl}/contact`,
      name: pageTitle,
      description: pageDescription,
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
      },
      about: {
        "@id": ORG_ID,
      },
      mainEntity: {
        "@id": ORG_ID,
      },
      breadcrumb: {
        "@id": `${siteUrl}/contact#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]),
      "@id": `${siteUrl}/contact#breadcrumb`,
    },
  ],
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <JsonLd data={PAGE_JSON_LD} />
      {children}
    </>
  );
}
