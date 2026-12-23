import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle = "Fabric Showroom in Lahore and Karachi | ROMO Furnishers";

const pageDescription =
  "Visit ROMO Furnishers fabric showrooms in Lahore and Karachi for wholesale sofa, curtain and upholstery fabrics. All fabrics available, supply all over Pakistan.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/showroom`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/showroom`,
    type: "website",
  },
};

const PAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${siteUrl}/showroom#webpage`,
      url: `${siteUrl}/showroom`,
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
      breadcrumb: {
        "@id": `${siteUrl}/showroom#breadcrumb`,
      },
    },
    {
      ...breadcrumbList([
        { name: "Home", path: "/" },
        { name: "Showroom", path: "/showroom" },
      ]),
      "@id": `${siteUrl}/showroom#breadcrumb`,
    },
  ],
};

export default function ShowroomLayout({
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
