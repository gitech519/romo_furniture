
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

const CATALOG_DATA: Record<
  string,
  { name: string; application: string; gsm: string; shades: string }
> = {
  "105": {
    name: "Mosha Velvet",
    application: "sofa upholstery and drapery",
    gsm: "220 GSM",
    shades: "36 shades",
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
      title: `Catalog ${id} by ROMO Furnishers`,
      alternates: {
        canonical,
      },
      robots: {
        index: false,
        follow: true,
      },
    };
  }

  const title = `${catalog.name} CAT ${id} Digital Fabric Catalog by ROMO Furnishers`;

  const description = `Browse the ${catalog.name} CAT ${id} digital fabric catalog from ROMO Furnishers. ${catalog.gsm} fabric in ${catalog.shades} for ${catalog.application}, wholesale across Pakistan.`;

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
