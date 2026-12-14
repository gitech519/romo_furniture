
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

const CATALOG_DATA: Record<
  string,
  { name: string; application: string; gsm: string }
> = {
  "105": {
    name: "Mosha Velvet",
    application: "Sofa Upholstery & Drapery",
    gsm: "220 GSM",
  },
};

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({
  params,
}: Props): Promise<Metadata> {
  const { id } = await params;
  const catalog = CATALOG_DATA[id];

  const canonical = `${siteUrl}/digital-catalog/${id}`;

  // Unknown or unpublished catalog IDs should not be indexed.
  if (!catalog) {
    return {
      title: `Catalog ${id} | ROMO Furnishers`,
      alternates: {
        canonical,
      },
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const title = `${catalog.name} Digital Fabric Catalog | ROMO Furnishers`;

  const description = `Explore ROMO Furnishers Catalog No. ${id}, featuring ${catalog.name}, ${catalog.gsm} fabric for ${catalog.application}. Browse available shades for wholesale furnishing requirements across Pakistan.`;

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

export default function CatalogProductLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
