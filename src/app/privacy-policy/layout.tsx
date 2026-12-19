import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

export const pageTitle =
  "Privacy Policy for ROMO Furnishers Wholesale Fabric Website";

export const pageDescription =
  "Read how ROMO Furnishers handles the contact details you share on our wholesale fabric website, including WhatsApp inquiries and your choices.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/privacy-policy`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/privacy-policy`,
    type: "website",
  },
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/privacy-policy#webpage`,
      url: `${siteUrl}/privacy-policy`,
      name: pageTitle,
      description: pageDescription,
      inLanguage: "en-PK",
      datePublished: "2026-12-19",
      dateModified: "2026-12-20",
      isPartOf: {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: `${siteUrl}/`,
      },
      about: {
        "@id": ORG_ID,
      },
      publisher: {
        "@id": ORG_ID,
      },
      breadcrumb: {
        "@id": `${siteUrl}/privacy-policy#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Privacy Policy", path: "/privacy-policy" },
      ]),
      "@id": `${siteUrl}/privacy-policy#breadcrumb`,
    },
  ],
};

export default function PrivacyPolicyLayout({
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
