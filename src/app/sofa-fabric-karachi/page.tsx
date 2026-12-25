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
  "Wholesale sofa, curtain and cushion fabric in Karachi. Explore velvet, sheer, chenille and 6 catalogs. Message ROMO Furnishers on WhatsApp for rates.";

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
  eyebrow: "Wholesale Fabric in Karachi",
  h1: "Wholesale Sofa and Curtain Fabric in Karachi for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric, curtain fabric, cushion fabric and sofa cover fabric in Karachi to sofa manufacturers, furniture units, upholstery workshops, curtain makers and fabric retailers. Browse 8 fabric collections and 6 catalogs, then message us on WhatsApp for wholesale rates and shade availability.",
  highlights: [
    "8 Fabric Collections",
    "6 Fabric Catalogs",
    "Lahore and Karachi Showrooms",
    "B2B Wholesale Only",
  ],
  categoryTitle: "Fabric Categories for Karachi Trade Buyers",
  categoryIntro:
    "Fabric for sofas, curtains, cushions and sofa covers from one wholesale supplier.",
  fabricTitle: "Wholesale Furnishing Fabrics in Karachi",
  fabricIntro:
    "Eight furnishing fabric collections for sofa upholstery, curtains, drapery and cushions.",
  catalogTitle: "Fabric Catalogs for Karachi Buyers",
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
  seoTitle: "Sofa, Curtain and Cushion Fabric Wholesale in Karachi",
  seoParagraphs: [
    "ROMO Furnishers is a wholesale furnishing fabric supplier for trade buyers in Karachi. Our range covers sofa fabric, curtain and drapery fabric, cushion fabric and fabric for sofa covers in Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Our catalogs include Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401.",
    "If you are looking for wholesale sofa fabric in Karachi, curtain fabric for drapery or fabric for cushions and sofa covers, share your required fabric, shade list and approximate quantity on WhatsApp at 0313 5288233. Our team confirms current wholesale rates and shade availability for Karachi orders.",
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
        "Our fabric collections include Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede. Catalogs include Mosha Velvet CAT 101 and CAT 105, Double Mosha CAT 201, Self Print CAT 202, Sheer Drapery CAT 301 and Special Collection CAT 401. Current shade availability is confirmed on WhatsApp.",
    },
    {
      question: "What is the price of sofa fabric in Karachi?",
      answer:
        "Wholesale rates depend on the fabric type, shade and order quantity. Send your fabric choice, shade list and approximate meterage on WhatsApp at 0313 5288233 for current wholesale rates in Karachi.",
    },
    {
      question: "Can I order matching fabric for sofa, cushions and curtains in Karachi?",
      answer:
        "Yes. You can order matching fabric for sofa upholstery, cushions, sofa covers and curtains from the same shade range. Share your fabric and shade requirements on WhatsApp to confirm availability and rates.",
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
