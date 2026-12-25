import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa and Curtain Fabric in Karachi Showroom by ROMO Furnishers";

const pageDescription =
  "Wholesale sofa, curtain and cushion fabric in Karachi by ROMO Furnishers. 8 fabrics, 6 catalogs and supply all over Pakistan. WhatsApp for rates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/karachi-warehouse`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/karachi-warehouse`,
    siteName: "ROMO Furnishers",
    type: "website",
    images: [
      {
        url: "/Gallery/Romo%20Curtains.webp",
        width: 1200,
        height: 630,
        alt: "ROMO Furnishers Karachi showroom fabric collection",
      },
    ],
  },
};

const content: CityPageContent = {
  city: "Karachi",
  theme: "karachi",
  eyebrow: "Wholesale Fabric in Karachi",
  h1: "Wholesale Sofa and Curtain Fabric in Karachi for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric and cushion fabric from our Karachi showroom to trade buyers all over Pakistan. Browse 8 fabrics and 6 catalogs, then message us on WhatsApp for rates.",
  heroImage: "/Gallery/Romo%20Curtains.webp",
  fabricTitle: "8 Wholesale Fabrics in Karachi",
  fabricIntro:
    "Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede.",
  catalogTitle: "6 Fabric Catalogs for Karachi Buyers",
  catalogIntro:
    "View CAT No. 105 or message us on WhatsApp for the other catalog details and wholesale rates.",
  showroomTitle: "Our Karachi and Lahore Showrooms",
  showroomIntro:
    "Our showrooms are in Karachi and Lahore. We supply wholesale fabric all over Pakistan. Message before visiting to confirm stock and rates.",
  showrooms: [
    {
      city: "Karachi",
      address:
        "Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan.",
    },
    {
      city: "Lahore",
      address:
        "143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, Pakistan.",
    },
  ],
  seoTitle: "Wholesale Sofa, Curtain and Cushion Fabric in Karachi",
  seoParagraphs: [
    "ROMO Furnishers is a wholesale furnishing fabric supplier in Karachi for furniture makers, curtain makers, upholstery workshops and fabric retailers. We supply 8 fabrics and 6 catalogs across Pakistan, including Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401. WhatsApp 0313 5288233 with your fabric, shade list and quantity for current wholesale rates.",
  ],
  faqTitle: "Wholesale Fabric Questions for Karachi Buyers",
  faqs: [
    {
      question: "Where are ROMO Furnishers showrooms?",
      answer:
        "Our showrooms are in Karachi and Lahore. Our Karachi showroom is at Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, and we supply wholesale fabric all over Pakistan.",
    },
    {
      question: "Which fabrics and catalogs are available in Karachi?",
      answer:
        "We supply Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede, along with catalogs CAT 101, 105, 201, 202, 301 and 401. Message us on WhatsApp to confirm shade availability.",
    },
    {
      question: "How can I get wholesale fabric rates in Karachi?",
      answer:
        "Send your fabric choice, shade list and quantity on WhatsApp at 0313 5288233. Our team shares current wholesale rates and supply details for Karachi and other cities across Pakistan.",
    },
  ],
  ctaTitle: "Request Wholesale Fabric Rates for Karachi",
  ctaText:
    "Send your fabric choice, shade list and quantity on WhatsApp for current wholesale rates. We supply all over Pakistan from our Karachi and Lahore showrooms.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Karachi and would like wholesale rates for sofa, curtain and cushion fabric.",
};

const JSON_LD = buildCityJsonLd({
  path: "/karachi-warehouse",
  name: pageTitle,
  description: pageDescription,
  serviceType:
    "Wholesale sofa fabric, curtain fabric and cushion fabric supply in Karachi",
  areaServed: ["Karachi"],
  breadcrumbName: "Sofa Fabric in Karachi",
  faqs: content.faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer,
  })),
});

export default function SofaFabricKarachiPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <Navbar />
      <CityFabricPage content={content} />
      <Footer />
    </>
  );
}
