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
  "Wholesale sofa, curtain and cushion fabric in Lahore. Explore velvet, sheer, chenille and 6 catalogs. Message ROMO Furnishers on WhatsApp for rates.";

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
  eyebrow: "Wholesale Fabric in Lahore",
  h1: "Wholesale Sofa and Curtain Fabric in Lahore for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric, cushion fabric and sofa cover fabric in Lahore to furniture makers, sofa dealers, upholstery workshops, curtain makers and fabric retailers. Browse 8 fabric collections and 6 catalogs, then message us on WhatsApp for wholesale rates and shade availability.",
  highlights: [
    "8 Fabric Collections",
    "6 Fabric Catalogs",
    "Lahore and Karachi Showrooms",
    "B2B Wholesale Only",
  ],
  categoryTitle: "Fabric Categories for Lahore Trade Buyers",
  categoryIntro:
    "Fabric for sofas, curtains, cushions and sofa covers from one wholesale supplier.",
  fabricTitle: "Wholesale Furnishing Fabrics in Lahore",
  fabricIntro:
    "Eight furnishing fabric collections for sofa upholstery, curtains, drapery and cushions.",
  catalogTitle: "Fabric Catalogs for Lahore Buyers",
  catalogIntro:
    "Six ROMO Furnishers fabric catalogs. CAT No. 105 can be viewed online, and details for the other catalogs are shared on WhatsApp.",
  showroomTitle: "Visit Our Lahore and Karachi Showrooms",
  showroomIntro:
    "See fabric shades in person or message us before visiting to confirm stock and current wholesale rates.",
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
  seoTitle: "Sofa, Curtain and Cushion Fabric Wholesale in Lahore",
  seoParagraphs: [
    "ROMO Furnishers is a wholesale furnishing fabric supplier for trade buyers in Lahore. Our range covers sofa fabric, curtain and drapery fabric, cushion fabric and fabric for sofa covers in Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Our catalogs include Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
    "If you are looking for wholesale sofa fabric in Lahore, curtain fabric for drapery or fabric for cushions and sofa covers, share your required fabric, shade list and approximate quantity on WhatsApp at 0313 5288233. Our team confirms current wholesale rates and shade availability for Lahore orders.",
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
        "Our fabric collections include Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Catalogs include Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401. Current shade availability is confirmed on WhatsApp.",
    },
    {
      question: "What is the price of sofa fabric in Lahore?",
      answer:
        "Wholesale rates depend on the fabric type, shade and order quantity. Send your fabric choice, shade list and approximate meterage on WhatsApp at 0313 5288233 for current wholesale rates in Lahore.",
    },
    {
      question: "Can I order matching fabric for sofa, cushions and curtains in Lahore?",
      answer:
        "Yes. You can order matching fabric for sofa upholstery, cushions, sofa covers and curtains from the same shade range. Share your fabric and shade requirements on WhatsApp to confirm availability and rates.",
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
