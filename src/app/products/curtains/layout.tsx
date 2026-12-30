import type { Metadata } from "next";
import { SITE_URL } from "@/lib/seo";

const siteUrl = SITE_URL;

const pageTitle =
  "Wholesale Curtain Fabric in Pakistan by ROMO Furnishers";

const pageDescription =
  "Wholesale curtain fabric and drapery fabric in Pakistan. Mosha Velvet CAT 105 at PKR 500 per yard. Lahore and Karachi showrooms, supply all over Pakistan.";

export const metadata: Metadata = {
  title: pageTitle,

  description: pageDescription,

  alternates: {
    canonical: `${siteUrl}/products/curtains`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/curtains`,
    siteName: "ROMO Furnishers",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function CurtainsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
