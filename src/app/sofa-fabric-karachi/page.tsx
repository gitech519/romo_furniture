import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle = "Wholesale Sofa Fabric in Karachi by ROMO Furnishers";

const pageDescription =
  "Wholesale sofa fabric in Karachi for sofa makers and fabric retailers. Explore velvet and furnishing fabric shades and request current rates on WhatsApp.";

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
  eyebrow: "Wholesale Sofa Fabric in Karachi",
  h1: "Wholesale Sofa Fabric in Karachi for Furniture Businesses",
  intro:
    "ROMO Furnishers supplies wholesale sofa fabric in Karachi to sofa manufacturers, furniture units, upholstery workshops and fabric retailers across Sindh. Browse the catalogue shades online and message us on WhatsApp for current wholesale rates and stock availability.",
  facts: [
    "Karachi hub in Block 7",
    "Mosha Velvet CAT No. 105",
    "220 GSM fabric in 36 shades",
    "Wholesale rolls and bulk orders",
  ],
  aboutTitle: "Sofa Upholstery Fabric Supplier for Karachi Trade Buyers",
  aboutParagraphs: [
    "Karachi furniture makers and fabric retailers need consistent shades and dependable repeat supply for sofas, cushions, headboards and curtains. ROMO Furnishers supplies wholesale sofa upholstery fabric to trade businesses in Karachi from our Karachi hub, with additional dispatch support from our Lahore supply desk.",
    "We sell fabric only and work with furniture manufacturers, upholstery workshops, sofa dealers and furnishing stores. Our published catalogue is Mosha Velvet CAT No. 105, a 220 GSM velvet in 36 shades that works for both sofa upholstery and drapery.",
  ],
  aboutCards: [
    {
      title: "Karachi Hub Stock",
      text: "Wholesale rolls for Karachi trade orders are coordinated through our Karachi hub in Block 7. Share your shade list on WhatsApp to confirm live stock before you plan collection or dispatch.",
    },
    {
      title: "Shade Consistency",
      text: "Buyers can order from the 36 shade Mosha Velvet catalogue for sofas, cushions and curtains, making it simpler to match repeat orders for residential and commercial projects.",
    },
    {
      title: "Sindh Wide Supply",
      text: "Along with Karachi, orders are dispatched to furniture businesses in Hyderabad and other Sindh cities. Share your delivery city on WhatsApp for current stock and rates.",
    },
  ],
  locationTitle: "ROMO Furnishers Karachi Hub Address",
  locationText:
    "Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan. Message us on WhatsApp at 0313 5288233 before visiting so the team can confirm stock availability and coordinate your collection or dispatch.",
  rangeTitle: "Velvet Sofa Fabric Shades for Karachi Buyers",
  rangeParagraphs: [
    "Mosha Velvet CAT No. 105 is a 220 GSM velvet fabric offered in 36 shades, from soft neutrals like Pearl Cream and Ivory Cream to rich tones like Burgundy, Deep Teal, Moss Green, Midnight Navy and Jet Black. The same fabric can be used for sofa upholstery, sofa covers, cushions, headboards and matching curtains.",
    "Looking for another furnishing fabric for your Karachi store or workshop? Send details of the fabric type and shade on WhatsApp and our team will confirm current availability before you order.",
  ],
  orderTitle: "How to Order Wholesale Sofa Fabric in Karachi",
  orderSteps: [
    {
      title: "Send Your Requirement",
      text: "Message us on WhatsApp at 0313 5288233 with your fabric choice, shade names or codes and approximate meters or rolls required.",
    },
    {
      title: "Confirm Wholesale Rate",
      text: "Our team shares the current wholesale rate, confirms stock at the Karachi hub and explains collection or delivery options for your business.",
    },
    {
      title: "Collect or Receive Dispatch",
      text: "Confirmed orders are prepared for collection from the Karachi hub or dispatched to your shop, workshop or warehouse address in Karachi.",
    },
  ],
  faqTitle: "Wholesale Sofa Fabric in Karachi Questions",
  faqs: [
    {
      question: "Where is ROMO Furnishers located in Karachi?",
      answer:
        "ROMO Furnishers operates its Karachi hub at Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan. Message us on WhatsApp at 0313 5288233 to coordinate stock availability and collection.",
    },
    {
      question: "Where can I buy wholesale sofa fabric in Karachi?",
      answer:
        "Trade buyers in Karachi can order wholesale sofa fabric directly from ROMO Furnishers. We supply furniture makers, upholstery workshops, sofa dealers and fabric retailers. Share your shade list and quantity on WhatsApp for current rates and stock.",
    },
    {
      question: "Do you supply sofa fabric to furniture makers in Karachi in bulk?",
      answer:
        "Yes. ROMO Furnishers supplies wholesale rolls and bulk trade orders to furniture businesses in Karachi. Availability depends on the shade and quantity, so send your requirement on WhatsApp for confirmation.",
    },
    {
      question: "What is the price of sofa fabric in Karachi?",
      answer:
        "Wholesale sofa fabric rates depend on the fabric, shade and order quantity. Send your required shades and approximate meterage on WhatsApp at 0313 5288233 for the current wholesale price.",
    },
    {
      question: "Can I order matching curtain fabric in Karachi?",
      answer:
        "Yes. Mosha Velvet CAT No. 105 is suitable for sofas, cushions, headboards and curtains, so you can order matching shades for complete interior sets from the same catalogue.",
    },
  ],
  relatedLinks: [
    { label: "Sofa Fabric Collection", href: "/products/sofa" },
    { label: "Mosha Velvet CAT 105", href: "/products/sofa/mosha-velvet" },
    { label: "CAT 105 Shade Catalogue", href: "/digital-catalog/105" },
    { label: "Curtain Fabric", href: "/products/curtains" },
    { label: "Sofa Fabric in Lahore", href: "/sofa-fabric-lahore" },
    {
      label: "Furnishing Fabric Islamabad and Rawalpindi",
      href: "/furnishing-fabric-islamabad-rawalpindi",
    },
    { label: "Showroom", href: "/showroom" },
    { label: "Contact", href: "/contact" },
  ],
  ctaTitle: "Request Wholesale Sofa Fabric Rates for Karachi",
  ctaText:
    "Send your shade list, order quantity and delivery area in Karachi on WhatsApp. Our team will share current wholesale rates and confirm stock at the Karachi hub.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Karachi and would like wholesale sofa fabric rates and shade availability.",
};

const JSON_LD = buildCityJsonLd({
  path: "/sofa-fabric-karachi",
  name: pageTitle,
  description: pageDescription,
  serviceType: "Wholesale sofa fabric supply in Karachi",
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
