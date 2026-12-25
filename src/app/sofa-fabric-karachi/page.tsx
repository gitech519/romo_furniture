import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa and Curtain Fabric in Karachi by ROMO Furnishers";

const pageDescription =
  "Wholesale curtain, cushion and sofa fabric in Karachi. 8 fabrics, 6 catalogs and a Karachi hub. Message ROMO Furnishers on WhatsApp for rates.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/sofa-fabric-karachi`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/sofa-fabric-karachi`,
    siteName: "ROMO Furnishers",
    type: "website",
  },
};

const content: CityPageContent = {
  city: "Karachi",
  theme: "karachi",
  eyebrow: "Wholesale Fabric in Karachi",
  h1: "Wholesale Sofa and Curtain Fabric in Karachi for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale curtain fabric, cushion fabric and sofa fabric in Karachi from our Block 7 hub. Explore 8 fabrics and 6 catalogs for sofa manufacturers, curtain makers, upholstery workshops and fabric retailers, then message us on WhatsApp for rates.",
  heroImage: "/Gallery/Romo%20Curtains.webp",
  highlights: [
    "Curtain Fabric",
    "Cushion Fabric",
    "Sofa Fabric",
    "8 Fabrics, 6 Catalogs",
  ],
  categoryTitle: "Curtain, Cushion and Sofa Fabrics for Karachi Buyers",
  categoryIntro:
    "Fabric for sofas, curtains, cushions and sofa covers from one Karachi wholesale hub.",
  fabricTitle: "8 Wholesale Fabrics in Karachi",
  fabricIntro:
    "Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede.",
  catalogTitle: "6 Fabric Catalogs for Karachi Buyers",
  catalogIntro:
    "Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
  showroomTitle: "Our Karachi and Lahore Showrooms",
  showroomIntro:
    "Visit our Karachi hub in Block 7 or message us before visiting to confirm stock and wholesale rates.",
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
  seoTitle: "Wholesale Curtain, Cushion and Sofa Fabric in Karachi",
  seoParagraphs: [
    "ROMO Furnishers supplies wholesale curtain fabric, cushion fabric and sofa fabric to trade buyers in Karachi from our Block 7 hub. Our 8 fabric collections are Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede, and our 6 catalogs are Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
    "If you need wholesale sofa upholstery fabric, curtain and drapery fabric or fabric for cushions and sofa covers in Karachi, send your requirement on WhatsApp at 0313 5288233. We confirm shade availability and current wholesale rates for Karachi orders from Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi.",
  ],
  faqTitle: "Wholesale Fabric Questions for Karachi Buyers",
  faqs: [
    {
      question: "Where can I buy wholesale sofa and curtain fabric in Karachi?",
      answer:
        "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric, cushion fabric and sofa cover fabric to trade buyers in Karachi from its Karachi hub at Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan. Message us on WhatsApp at 0313 5288233 with your required fabric, shades and quantity.",
    },
    {
      question: "Which fabrics and catalogs are available for Karachi buyers?",
      answer:
        "Our 8 fabrics are Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Our 6 catalogs are Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401. Current shade availability is confirmed on WhatsApp.",
    },
    {
      question: "What is the price of sofa fabric in Karachi?",
      answer:
        "Wholesale rates depend on the fabric type, shade and order quantity. Send your fabric choice, shade list and approximate meterage on WhatsApp at 0313 5288233 for current wholesale rates in Karachi.",
    },
    {
      question: "Can I order fabric for cushions and sofa covers in Karachi?",
      answer:
        "Yes. You can order fabric for cushion covers, sofa covers, sofa upholstery and matching curtains from the same shade range. Share your fabric and shade requirements on WhatsApp to confirm availability and rates.",
    },
  ],
  ctaTitle: "Request Wholesale Fabric Rates for Karachi",
  ctaText:
    "Send your fabric choice, shade list and quantity on WhatsApp. Our team will share current wholesale rates and shade availability for Karachi.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Karachi and would like wholesale rates for sofa, curtain and cushion fabric.",
};

const JSON_LD = buildCityJsonLd({
  path: "/sofa-fabric-karachi",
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
