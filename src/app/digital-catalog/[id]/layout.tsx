import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ORG_ID, SITE_URL, breadcrumbList } from "@/lib/seo";

const siteUrl = SITE_URL;

const CATALOG_DATA: Record<
  string,
  {
    name: string;
    application: string;
    gsm: string;
    shades: string;
    price: string;
    priceValue: string;
  }
> = {
  "105": {
    name: "Mosha Velvet",
    application: "sofa upholstery and drapery",
    gsm: "220 GSM",
    shades: "36 shades",
    price: "PKR 500 per yard",
    priceValue: "500",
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

  const title = `${catalog.name} CAT ${id} Digital Fabric Catalog by ROMO`;

  const description = `Browse the ${catalog.name} CAT ${id} digital fabric catalog. ${catalog.gsm} in ${catalog.shades}, ${catalog.price}, for ${catalog.application}, wholesale across Pakistan.`;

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

function catalogProductJsonLd(id: string) {
  const catalog = CATALOG_DATA[id];
  if (!catalog) return null;

  const canonical = `${siteUrl}/digital-catalog/${id}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${canonical}#product`,
        name: `${catalog.name} CAT No. ${id} Digital Fabric Catalog`,
        url: canonical,
        image: [
          `${siteUrl}/catalog${id}/${id}book.webp`,
          `${siteUrl}/products/Sofa%20product.webp`,
        ],
        description: `${catalog.name} CAT No. ${id} is a ${catalog.gsm} velvet fabric in ${catalog.shades} for ${catalog.application}, supplied wholesale by ROMO Furnishers across Pakistan.`,
        category: "Wholesale upholstery and drapery fabric",
        material: "Velvet",
        offers: {
          "@type": "Offer",
          url: canonical,
          price: catalog.priceValue,
          priceCurrency: "PKR",
          availability: "https://schema.org/InStock",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: catalog.priceValue,
            priceCurrency: "PKR",
            unitText: "yard",
          },
        },
        brand: {
          "@type": "Brand",
          name: "ROMO Furnishers",
        },
        manufacturer: {
          "@type": "Organization",
          "@id": ORG_ID,
          name: "ROMO Furnishers",
          url: `${siteUrl}/`,
        },
        additionalProperty: [
          {
            "@type": "PropertyValue",
            name: "Catalog number",
            value: `CAT No. ${id}`,
          },
          {
            "@type": "PropertyValue",
            name: "Weight",
            value: catalog.gsm,
          },
          {
            "@type": "PropertyValue",
            name: "Shades",
            value: catalog.shades,
          },
          {
            "@type": "PropertyValue",
            name: "Application",
            value: "Sofa upholstery and drapery",
          },
          {
            "@type": "PropertyValue",
            name: "Price",
            value: catalog.price,
          },
        ],
      },
      {
        ...breadcrumbList([
          { name: "Home", path: "/" },
          { name: "Digital Catalog", path: "/digital-catalog" },
          {
            name: `${catalog.name} CAT No. ${id}`,
            path: `/digital-catalog/${id}`,
          },
        ]),
        "@id": `${canonical}#breadcrumb`,
      },
      {
        "@type": "FAQPage",
        "@id": `${canonical}#faq`,
        mainEntity: [
          {
            "@type": "Question",
            name: `What is the price of ${catalog.name} CAT No. ${id}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${catalog.name} CAT No. ${id} is priced at ${catalog.price}. Share the article number and required meters on WhatsApp at 0313 5288233 for stock availability and wholesale supply across Pakistan.`,
            },
          },
          {
            "@type": "Question",
            name: "How many shades are available in Mosha Velvet CAT No. 105?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mosha Velvet CAT No. 105 is available in 36 shades, from Pearl Cream and Ivory Cream to Burgundy, Deep Teal, Midnight Navy and Jet Black. Each shade has a separate article number in the catalog.",
            },
          },
          {
            "@type": "Question",
            name: "What is the weight of Mosha Velvet CAT No. 105?",
            acceptedAnswer: {
              "@type": "Answer",
              text: "Mosha Velvet CAT No. 105 is a 220 GSM velvet fabric suitable for sofa upholstery, cushions, headboards, curtains and drapery, supplied wholesale by ROMO Furnishers across Pakistan.",
            },
          },
        ],
      },
    ],
  };
}

export default async function CatalogProductLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Props["params"];
}) {
  const { id } = await params;
  const jsonLd = catalogProductJsonLd(id);

  return (
    <>
      {jsonLd && <JsonLd data={jsonLd} />}
      {children}
    </>
  );
}
