
import type { Metadata } from "next";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  title:
    "Wholesale Curtain Fabric and Drapery Fabric in Pakistan by ROMO Furnishers",

  description:
    "Buy wholesale curtain fabric and drapery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for curtain makers and stores.",

  alternates: {
    canonical: `${siteUrl}/products/curtains`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/products/curtains`,
    siteName: "ROMO Furnishers",
    title:
      "Wholesale Curtain Fabric and Drapery Fabric in Pakistan by ROMO Furnishers",
    description:
      "Buy wholesale curtain fabric and drapery fabric from ROMO Furnishers. Mosha Velvet 220 GSM in 36 shades with ready stock for curtain makers and furnishing stores.",
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Which fabric is best for curtains in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Velvet is a popular curtain fabric for drawing rooms and bedrooms because it hangs beautifully and gives rich color depth. Mosha Velvet at 220 GSM works for curtains, drapery and matching cushions, with 36 shades available for wholesale buyers.",
      },
    },
    {
      "@type": "Question",
      name: "Can I order matching curtain and sofa fabric?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. Mosha Velvet is suitable for both curtains and sofa upholstery, so you can order matching fabric for sofas, cushions and drapery from the same shade. Contact us on WhatsApp at 0313 5288233.",
      },
    },
  ],
};

export default function CurtainsLayout({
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
