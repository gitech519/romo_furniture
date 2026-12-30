import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa and Curtain Fabric in Lahore Showroom by ROMO Furnishers";

const pageDescription =
  "Wholesale sofa, curtain and cushion fabric in Lahore by ROMO Furnishers. Mosha Velvet CAT 105 at PKR 500 per yard. 8 fabrics, 6 catalogs. WhatsApp for rates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/lahore-warehouse`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/lahore-warehouse`,
    siteName: "ROMO Furnishers",
    type: "website",
    images: [
      {
        url: "/about/About%20us.webp",
        width: 1200,
        height: 630,
        alt: "ROMO Furnishers Lahore showroom fabric collection",
      },
    ],
  },
};

const content: CityPageContent = {
  city: "Lahore",
  theme: "lahore",
  eyebrow: "Wholesale Fabric in Lahore",
  h1: "Wholesale Sofa and Curtain Fabric in Lahore for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric and cushion fabric from our Lahore showroom to trade buyers all over Pakistan. Browse 8 fabrics and 6 catalogs, including Mosha Velvet CAT 105 at PKR 500 per yard, then message us on WhatsApp for rates.",
  heroImage: "/about/About%20us.webp",
  fabricTitle: "8 Wholesale Fabrics in Lahore",
  fabricIntro:
    "Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede.",
  catalogTitle: "6 Fabric Catalogs for Lahore Buyers",
  catalogIntro:
    "View CAT No. 105 or message us on WhatsApp for the other catalog details and wholesale rates. Mosha Velvet CAT 105 is currently priced at PKR 500 per yard.",
  showroomTitle: "Our Lahore and Karachi Showrooms",
  showroomIntro:
    "Our showrooms are in Lahore and Karachi. We supply wholesale fabric all over Pakistan. Message before visiting to confirm stock and rates.",
  showrooms: [
    {
      city: "Lahore",
      address:
        "143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, Pakistan.",
    },
    {
      city: "Karachi",
      address:
        "Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan.",
    },
  ],
  seoTitle: "Wholesale Sofa Cloth Market in Lahore and Sofa Cloth Price Guide",
  seoParagraphs: [
    "ROMO Furnishers is a wholesale furnishing fabric supplier in Lahore for furniture makers, curtain makers, upholstery workshops and fabric retailers. As upholstery fabric suppliers, we supply 8 fabrics and 6 catalogs across Pakistan, including Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
    "Mosha Velvet CAT 105 is currently priced at PKR 500 per yard. It is a 220 GSM velvet with 36 shades for sofa upholstery and curtain drapery. For the rest of our sofa fabrics, including Chenille, Suede, Jute and Self Textured Velvet, the final rate depends on the fabric type, shade and order quantity. WhatsApp 0313 5288233 with your fabric, shade list and quantity for current wholesale rates.",
    "If you are searching for sofa fabric in Lahore, the wholesale sofa cloth market in Lahore with price or sofa cloth price in Lahore, ROMO Furnishers supplies wholesale sofa fabric to furniture businesses across Lahore and Pakistan. Our range covers furnishing fabrics for sofa sets, curtains and cushions, along with the latest fabric for sofa collections. Message us on WhatsApp to confirm shade availability, or visit our Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore.",
  ],
  faqTitle: "Wholesale Fabric Questions for Lahore Buyers",
  faqs: [
    {
      question: "Where are ROMO Furnishers showrooms?",
      answer:
        "Our showrooms are in Lahore and Karachi. Our Lahore showroom is at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, and we supply wholesale fabric all over Pakistan.",
    },
    {
      question: "Which fabrics and catalogs are available in Lahore?",
      answer:
        "We supply Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede, along with catalogs CAT 101, 105, 201, 202, 301 and 401. Message us on WhatsApp to confirm shade availability.",
    },
    {
      question: "What is the price of Mosha Velvet CAT 105?",
      answer:
        "Mosha Velvet CAT 105 is currently priced at PKR 500 per yard. It is a 220 GSM velvet available in 36 shades for sofa upholstery and curtain drapery. Message us on WhatsApp at 0313 5288233 to confirm stock and current rates.",
    },
    {
      question: "How can I get wholesale sofa cloth price in Lahore?",
      answer:
        "Send your fabric choice, shade list and quantity on WhatsApp at 0313 5288233. Our team shares current wholesale rates and supply details for Lahore and other cities across Pakistan. Mosha Velvet CAT 105 is currently listed at PKR 500 per yard.",
    },
    {
      question: "Where is the wholesale sofa cloth market in Lahore?",
      answer:
        "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric and cushion fabric to trade buyers from our Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore. We supply all over Pakistan.",
    },
    {
      question: "What is the latest fabric for a sofa set?",
      answer:
        "Mosha Velvet CAT 105 is a popular choice for sofa sets and curtain drapery. It is 220 GSM, comes in 36 shades and is priced at PKR 500 per yard. For Chenille, Suede, Jute and other sofa fabrics, message us on WhatsApp for rates.",
    },
    {
      question: "Where can I buy velvet fabric in Lahore?",
      answer:
        "ROMO Furnishers supplies velvet fabric from its Lahore showroom, including Mosha Velvet CAT No. 105 at PKR 500 per yard. It is a 220 GSM velvet in 36 shades for sofa upholstery and curtain drapery. WhatsApp 0313 5288233 before visiting to confirm stock and rates.",
    },
    {
      question: "Do you supply curtain fabric in Lahore?",
      answer:
        "Yes. ROMO Furnishers supplies curtain and drapery fabric along with sofa and cushion fabric from its Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore. Message on WhatsApp at 0313 5288233 for shade availability and wholesale rates.",
    },
    {
      question: "Do you supply cushion fabric in Lahore?",
      answer:
        "Yes. ROMO Furnishers supplies cushion fabric with sofa and curtain fabric for trade buyers in Lahore and across Pakistan. WhatsApp 0313 5288233 with your fabric choice and shade list for stock and wholesale rates.",
    },
  ],
  ctaTitle: "Request Wholesale Fabric Rates for Lahore",
  ctaText:
    "Send your fabric choice, shade list and quantity on WhatsApp for current wholesale rates. We supply all over Pakistan from our Lahore and Karachi showrooms.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Lahore and would like wholesale rates for sofa, curtain and cushion fabric.",
};

const JSON_LD = buildCityJsonLd({
  path: "/lahore-warehouse",
  name: pageTitle,
  description: pageDescription,
  serviceType:
    "Wholesale sofa fabric, curtain fabric and cushion fabric supply in Lahore",
  areaServed: ["Lahore"],
  breadcrumbName: "Sofa Fabric in Lahore",
  faqs: content.faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer,
  })),
});

export default function SofaFabricLahorePage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <Navbar />
      <CityFabricPage content={content} />
      <Footer />
    </>
  );
}
