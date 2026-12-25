import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa and Curtain Fabric in Lahore by ROMO Furnishers";

const pageDescription =
  "Wholesale sofa, curtain and cushion fabric in Lahore. 8 fabrics, 6 catalogs and a Lahore showroom. Message ROMO Furnishers on WhatsApp for rates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/sofa-fabric-lahore`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/sofa-fabric-lahore`,
    siteName: "ROMO Furnishers",
    type: "website",
  },
};

const content: CityPageContent = {
  city: "Lahore",
  theme: "lahore",
  eyebrow: "Wholesale Fabric in Lahore",
  h1: "Wholesale Sofa and Curtain Fabric in Lahore for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale curtain fabric, cushion fabric and sofa fabric in Lahore. Explore 8 fabrics and 6 catalogs for sofa makers, curtain makers, upholstery workshops and fabric retailers, then message us on WhatsApp for rates.",
  heroImage: "/Gallery/Romo%20Sofa.webp",
  highlights: [
    "Curtain Fabric",
    "Cushion Fabric",
    "Sofa Fabric",
    "8 Fabrics, 6 Catalogs",
  ],
  categoryTitle: "Curtain, Cushion and Sofa Fabrics for Lahore Buyers",
  categoryIntro:
    "Fabric for sofas, curtains, cushions and sofa covers from one Lahore wholesale supplier.",
  fabricTitle: "8 Wholesale Fabrics in Lahore",
  fabricIntro:
    "Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede.",
  catalogTitle: "6 Fabric Catalogs for Lahore Buyers",
  catalogIntro:
    "Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
  showroomTitle: "Our Lahore and Karachi Showrooms",
  showroomIntro:
    "Visit our Lahore showroom on Ferozpur Road or message us before visiting to confirm stock and wholesale rates.",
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
  seoTitle: "Wholesale Curtain, Cushion and Sofa Fabric in Lahore",
  seoParagraphs: [
    "ROMO Furnishers is a wholesale furnishing fabric supplier in Lahore for furniture makers, sofa dealers, upholstery workshops, curtain makers and fabric retailers. Our 8 fabric collections include Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede, and our 6 catalogs include Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
    "For wholesale sofa fabric, curtain fabric, cushion fabric or sofa cover fabric in Lahore, message us on WhatsApp at 0313 5288233 with your shade list and quantity. Visit our Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, or ask for current wholesale rates before placing your order.",
  ],
  faqTitle: "Wholesale Fabric Questions for Lahore Buyers",
  faqs: [
    {
      question: "Where can I buy wholesale sofa and curtain fabric in Lahore?",
      answer:
        "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric, cushion fabric and sofa cover fabric to trade buyers in Lahore from its Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore. Message us on WhatsApp at 0313 5288233 with your required fabric, shades and quantity.",
    },
    {
      question: "Which fabrics and catalogs are available for Lahore buyers?",
      answer:
        "Our 8 fabrics are Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Our 6 catalogs are Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401. Current shade availability is confirmed on WhatsApp.",
    },
    {
      question: "What is the price of sofa fabric in Lahore?",
      answer:
        "Wholesale rates depend on the fabric type, shade and order quantity. Send your fabric choice, shade list and approximate meterage on WhatsApp at 0313 5288233 for current wholesale rates in Lahore.",
    },
    {
      question: "Can I order fabric for cushions and sofa covers in Lahore?",
      answer:
        "Yes. You can order fabric for cushion covers, sofa covers, sofa upholstery and matching curtains from the same shade range. Share your fabric and shade requirements on WhatsApp to confirm availability and rates.",
    },
  ],
  ctaTitle: "Request Wholesale Fabric Rates for Lahore",
  ctaText:
    "Send your fabric choice, shade list and quantity on WhatsApp. Our team will share current wholesale rates and shade availability for Lahore.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Lahore and would like wholesale rates for sofa, curtain and cushion fabric.",
};

const JSON_LD = buildCityJsonLd({
  path: "/sofa-fabric-lahore",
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
