import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CityFabricPage, {
  type CityPageContent,
} from "@/components/CityFabricPage";
import { buildCityJsonLd } from "@/lib/citySeo";

const siteUrl = "https://www.romofurnishers.com";

const pageTitle =
  "Furnishing Fabric Supply in Islamabad and Rawalpindi by ROMO Furnishers";

const pageDescription =
  "Wholesale furnishing fabric supply in Islamabad and Rawalpindi for furniture businesses. Sofa and curtain fabrics dispatched from ROMO Furnishers.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: {
    canonical: `${siteUrl}/furnishing-fabric-islamabad-rawalpindi`,
  },
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteUrl}/furnishing-fabric-islamabad-rawalpindi`,
    siteName: "ROMO Furnishers",
    type: "website",
  },
};

const content: CityPageContent = {
  eyebrow: "Furnishing Fabric Supply in Islamabad and Rawalpindi",
  h1: "Furnishing Fabric Supply in Islamabad and Rawalpindi",
  intro:
    "ROMO Furnishers supplies wholesale furnishing fabric to furniture businesses in Islamabad and Rawalpindi. Wholesale rolls of sofa fabric and curtain fabric are dispatched from our Lahore and Karachi hubs to trade buyers across the twin cities.",
  facts: [
    "Supply and dispatch only",
    "Mosha Velvet CAT No. 105",
    "220 GSM fabric in 36 shades",
    "Dispatched from Lahore and Karachi hubs",
  ],
  aboutTitle: "Wholesale Furnishing Fabric for Twin City Businesses",
  aboutParagraphs: [
    "Furniture makers, upholstery workshops, interior studios and furnishing retailers in Islamabad and Rawalpindi order furnishing fabric in wholesale quantities for sofas, seating, cushions and curtains. ROMO Furnishers serves these trade buyers through dispatch from our Lahore and Karachi hubs rather than a local showroom.",
    "We do not operate a showroom in Islamabad or Rawalpindi, and all orders are coordinated on WhatsApp before dispatch. This keeps the process simple: share your shade requirement, confirm the wholesale rate and stock, and your fabric is dispatched to your business address in Islamabad or Rawalpindi.",
  ],
  aboutCards: [
    {
      title: "Dispatch Only Supply",
      text: "ROMO Furnishers does not have a showroom in Islamabad or Rawalpindi. Orders are confirmed on WhatsApp and dispatched from our Lahore and Karachi hubs.",
    },
    {
      title: "Sofa and Curtain Fabric",
      text: "Our published Mosha Velvet CAT No. 105 is a 220 GSM velvet in 36 shades for sofa upholstery, cushions, headboards and curtains, so one order can cover multiple furnishing needs.",
    },
    {
      title: "Order Tracking on WhatsApp",
      text: "Share your shade list, quantity and delivery address in Islamabad or Rawalpindi on WhatsApp. Our team confirms stock, wholesale rates and dispatch details before your order is prepared.",
    },
  ],
  rangeTitle: "Furnishing Fabric Shades for Islamabad and Rawalpindi",
  rangeParagraphs: [
    "The published Mosha Velvet catalogue, CAT No. 105, offers 220 GSM velvet in 36 shades. The range covers light neutral tones such as Pearl Cream and Ivory Cream for modern interiors, along with deeper shades such as Burgundy, Deep Teal, Moss Green, Midnight Navy and Jet Black.",
    "The same fabric can be used for sofa upholstery, sofa covers, cushions, headboards and matching curtains. If you need another furnishing fabric for your Islamabad or Rawalpindi project, send the details on WhatsApp and our team will confirm current stock before you order.",
  ],
  orderTitle: "How Ordering Works for Islamabad and Rawalpindi",
  orderSteps: [
    {
      title: "Share Your Requirement",
      text: "Message us on WhatsApp at 0313 5288233 with the fabric, shade names or codes and the approximate quantity needed for your project or store.",
    },
    {
      title: "Confirm Rate and Dispatch",
      text: "Our team confirms the current wholesale rate, shade availability and dispatch arrangement from the Lahore or Karachi hub.",
    },
    {
      title: "Receive Your Fabric",
      text: "Your order is packed and dispatched to your business address in Islamabad or Rawalpindi with delivery coordinated through the cargo service of your choice.",
    },
  ],
  faqTitle: "Furnishing Fabric Supply Questions for Islamabad and Rawalpindi",
  faqs: [
    {
      question: "Does ROMO Furnishers have a showroom in Islamabad or Rawalpindi?",
      answer:
        "No. ROMO Furnishers does not operate a showroom in Islamabad or Rawalpindi. We supply wholesale furnishing fabric to trade buyers in both cities through dispatch from our Lahore and Karachi hubs.",
    },
    {
      question: "How can I order wholesale sofa fabric in Islamabad or Rawalpindi?",
      answer:
        "Message us on WhatsApp at 0313 5288233 with your fabric choice, shade list, quantity and delivery address. Our team will confirm stock, current wholesale rates and dispatch details for Islamabad or Rawalpindi.",
    },
    {
      question: "Which fabrics are available for furnishing businesses in Islamabad and Rawalpindi?",
      answer:
        "Our published catalogue is Mosha Velvet CAT No. 105, a 220 GSM velvet in 36 shades for sofa upholstery, cushions, headboards and curtains. For other furnishing fabrics, share your requirement on WhatsApp and our team will confirm availability.",
    },
    {
      question: "Can you dispatch wholesale rolls to Rawalpindi and Islamabad?",
      answer:
        "Yes. Wholesale orders are dispatched from our Lahore and Karachi hubs to business addresses in Islamabad and Rawalpindi. Delivery is coordinated with the cargo service you prefer.",
    },
    {
      question: "How is the wholesale price of furnishing fabric decided?",
      answer:
        "Wholesale furnishing fabric rates depend on the fabric, shade and order quantity. Share your shade list and approximate meterage on WhatsApp and our team will share the current wholesale price for your requirement.",
    },
  ],
  relatedLinks: [
    { label: "Sofa Fabric Collection", href: "/products/sofa" },
    { label: "Mosha Velvet CAT 105", href: "/products/sofa/mosha-velvet" },
    { label: "CAT 105 Shade Catalogue", href: "/digital-catalog/105" },
    { label: "Curtain Fabric", href: "/products/curtains" },
    { label: "Sofa Fabric in Lahore", href: "/sofa-fabric-lahore" },
    { label: "Sofa Fabric in Karachi", href: "/sofa-fabric-karachi" },
    { label: "About ROMO Furnishers", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],
  ctaTitle: "Request Furnishing Fabric Rates for Islamabad and Rawalpindi",
  ctaText:
    "Send your shade list, quantity and delivery address in Islamabad or Rawalpindi on WhatsApp. Our team will confirm current wholesale rates, stock and dispatch details.",
  whatsappMessage:
    "Hi ROMO, I am a trade buyer in Islamabad or Rawalpindi and would like wholesale furnishing fabric rates and dispatch details.",
};

const JSON_LD = buildCityJsonLd({
  path: "/furnishing-fabric-islamabad-rawalpindi",
  name: pageTitle,
  description: pageDescription,
  serviceType:
    "Wholesale furnishing fabric supply and dispatch to Islamabad and Rawalpindi",
  areaServed: ["Islamabad", "Rawalpindi"],
  breadcrumbName: "Furnishing Fabric in Islamabad and Rawalpindi",
  faqs: content.faqs.map((faq) => ({
    question: faq.question,
    answer: faq.answer,
  })),
});

export default function IslamabadRawalpindiFabricPage() {
  return (
    <>
      <JsonLd data={JSON_LD} />
      <Navbar />
      <CityFabricPage content={content} />
      <Footer />
    </>
  );
}
