import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa Fabric in Lahore by ROMO Furnishers";

const pageDescription =
  "Wholesale sofa fabric in Lahore for furniture makers and retailers. Velvet, chenille and suede furnishing fabrics with catalogue shades on WhatsApp.";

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
  eyebrow: "Wholesale Sofa Fabric in Lahore",
  h1: "Wholesale Sofa Fabric in Lahore for Sofa Makers and Retailers",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric in Lahore to furniture makers, sofa dealers, upholstery workshops and fabric retailers. Trade buyers can browse catalogue shades online and request current wholesale rates on WhatsApp.",
  facts: [
    "Mosha Velvet CAT No. 105",
    "220 GSM velvet fabric",
    "36 catalogue shades",
    "Wholesale rolls and trade orders",
  ],
  aboutTitle: "Sofa Upholstery Fabric for Lahore Furniture Businesses",
  aboutParagraphs: [
    "Lahore has a large furniture making and home furnishing trade, and sofa makers in the city source upholstery fabric in steady volumes for residential and commercial seating. ROMO Furnishers works only with trade buyers, supplying fabric to furniture manufacturers, upholstery workshops, sofa showrooms and fabric retailers across Lahore and surrounding Punjab cities.",
    "We are a fabric-only supplier, so our entire focus stays on fabric quality, shade consistency and reliable wholesale supply. Our current published range is Mosha Velvet CAT No. 105, a 220 GSM velvet fabric in 36 shades for sofa upholstery, sofa covers, cushions, headboards and matching curtains.",
  ],
  aboutCards: [
    {
      title: "Trade Only Fabric Supply",
      text: "ROMO Furnishers sells fabric to furniture makers, upholstery workshops, sofa dealers and fabric retailers. Share your shade list and approximate meterage to get a wholesale quote.",
    },
    {
      title: "Sofa and Curtain Matching",
      text: "Mosha Velvet works for both sofa upholstery and drapery, so Lahore trade buyers can order matching shades for sofas, cushions and curtains from one catalogue.",
    },
    {
      title: "Lahore Showroom and Supply Desk",
      text: "Orders for Lahore are handled through our Lahore showroom at 143 Main Ferozpur Road and our Karachi hub. Message on WhatsApp to confirm stock, collection or dispatch for your business address.",
    },
  ],
  rangeTitle: "Sofa Fabric Shades Available for Lahore Buyers",
  rangeParagraphs: [
    "The published Mosha Velvet catalogue, CAT No. 105, is a 220 GSM velvet in 36 shades ranging from light neutrals such as Pearl Cream and Ivory Cream to deep tones such as Burgundy, Deep Teal, Moss Green, Midnight Navy and Jet Black. Every shade is suitable for sofa upholstery and can be paired with cushions or matching curtains.",
    "If your Lahore workshop or store needs another furnishing fabric such as chenille, suede or sheer, send the details on WhatsApp and our team will confirm current stock and shade availability before you place an order.",
  ],
  orderTitle: "How to Order Wholesale Sofa Fabric in Lahore",
  orderSteps: [
    {
      title: "Share Your Shade List",
      text: "Send the fabric name, shade codes or names and your approximate requirement in metres or rolls on WhatsApp at 0313 5288233.",
    },
    {
      title: "Confirm Rate and Stock",
      text: "Our team confirms current wholesale pricing, shade availability and the best dispatch or collection option for Lahore.",
    },
    {
      title: "Dispatch or Collection",
      text: "Once confirmed, your order is prepared from our Lahore showroom and dispatched to your workshop, store or preferred delivery point in Lahore.",
    },
  ],
  locationTitle: "ROMO Furnishers Lahore Showroom Address",
  locationText:
    "143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, Pakistan. Message us on WhatsApp at 0313 5288233 before visiting so the team can confirm stock availability and coordinate your collection or dispatch.",
  faqTitle: "Wholesale Sofa Fabric in Lahore Questions",
  faqs: [
    {
      question: "Where can I buy wholesale sofa fabric in Lahore?",
      answer:
        "ROMO Furnishers supplies wholesale sofa fabric to trade buyers in Lahore from its Lahore showroom at 143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore, and from its Karachi hub. Message us on WhatsApp at 0313 5288233 with your required shades and quantity to confirm stock and current rates.",
    },
    {
      question: "Do you sell sofa fabric by the metre or by the roll?",
      answer:
        "ROMO Furnishers supplies sofa upholstery fabric to trade buyers in wholesale rolls and metre based trade orders, depending on shade availability. Share your required quantity on WhatsApp and the team will confirm the available packing.",
    },
    {
      question: "Can I order matching sofa and curtain fabric in Lahore?",
      answer:
        "Yes. Mosha Velvet CAT No. 105 is a 220 GSM velvet suitable for sofa upholstery, cushions, headboards and curtains. You can order matching shades for sofas and drapery from the same 36 shade catalogue.",
    },
    {
      question: "How do I get the current sofa fabric price in Lahore?",
      answer:
        "Wholesale sofa fabric rates depend on the fabric, shade and order quantity. Send your shade list and approximate meterage on WhatsApp at 0313 5288233 and our team will share the current wholesale price for Lahore orders.",
    },
  ],
  relatedLinks: [
    { label: "Sofa Fabric Collection", href: "/products/sofa" },
    { label: "Mosha Velvet CAT 105", href: "/products/sofa/mosha-velvet" },
    { label: "CAT 105 Shade Catalogue", href: "/digital-catalog/105" },
    { label: "Curtain Fabric", href: "/products/curtains" },
    { label: "Sofa Fabric in Karachi", href: "/sofa-fabric-karachi" },
    {
      label: "Furnishing Fabric Islamabad and Rawalpindi",
      href: "/furnishing-fabric-islamabad-rawalpindi",
    },
    { label: "Showroom", href: "/showroom" },
    { label: "Contact", href: "/contact" },
  ],
  ctaTitle: "Request Wholesale Sofa Fabric Rates for Lahore",
  ctaText:
    "Send your shade list, order quantity and delivery area in Lahore on WhatsApp. Our team will reply with current wholesale rates and stock availability.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Lahore and would like wholesale sofa fabric rates and shade availability.",
};

const JSON_LD = buildCityJsonLd({
  path: "/sofa-fabric-lahore",
  name: pageTitle,
  description: pageDescription,
  serviceType: "Wholesale sofa fabric supply in Lahore",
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
