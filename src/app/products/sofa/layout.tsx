
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title:
    "Wholesale Sofa Fabric and Sofa Upholstery in Pakistan by ROMO Furnishers",

  description:
    "Buy wholesale sofa fabric and sofa upholstery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furniture makers and dealers.",

  alternates: {
    canonical: `${siteUrl}/products/sofa`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/sofa`,
    siteName: "ROMO Furnishers",
    title:
      "Wholesale Sofa Fabric and Sofa Upholstery in Pakistan by ROMO Furnishers",
    description:
      "Buy wholesale sofa fabric and sofa upholstery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for furniture makers and dealers.",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which fabric is best for sofa upholstery?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velvet is a popular choice for sofa upholstery because it looks premium and holds color well. Mosha Velvet at 220 GSM is suitable for sofas, cushions and headboards, with 36 shades available for wholesale buyers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I buy sofa fabric wholesale for my furniture business?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. ROMO Furnishers supplies wholesale sofa fabric to furniture makers, upholstery shops, sofa dealers and furnishing stores. Contact us on WhatsApp at 0313 5288233 with your shade and quantity requirements.",
      },
    },
  ],
};

export default function SofaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      {children}
    </>
  );
}
