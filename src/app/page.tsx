import type { Metadata } from "next";
import Link from "next/link";

import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import ShadeFilter from "@/components/fabrics";
import FeatureShowcase from "@/components/Romobooks";
import RoomInspirations from "@/components/ProductCategory";
// import FabricEdit from "@/components/FabricEdit";
import ColorVibrancy from "@/components/RomoProjects";
import BrandPromise from "@/components/BrandPromise";
import JsonLd from "@/components/JsonLd";

const siteUrl = "https://www.romofurnishers.com";

const homeTitle = "Wholesale Sofa and Curtain Fabric in Pakistan by ROMO Furnishers";

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "What does ROMO Furnishers sell?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "ROMO Furnishers sells wholesale furnishing fabric, including sofa fabric, curtain fabric, upholstery fabric and cushion fabric, to B2B buyers across Pakistan.",
      },
    },
    {
      "@type": "Question",
      name: "Where can I buy wholesale sofa fabric in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "You can order wholesale sofa fabric, curtain fabric and upholstery fabric directly from ROMO Furnishers on WhatsApp at 0313 5288233. We supply all furnishing fabrics all over Pakistan.",
      },
    },
    {
      "@type": "Question",
      name: "What is the wholesale fabric price in Pakistan?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wholesale fabric pricing depends on fabric type, GSM, shade and order quantity. For sofa fabric, curtain fabric, upholstery fabric and all other furnishing fabrics, contact ROMO Furnishers on WhatsApp at 0313 5288233 for current rates.",
      },
    },
    {
      "@type": "Question",
      name: "Can I order matching sofa fabric and curtain fabric?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. You can order matching sofa fabric, curtain fabric and cushion fabric from ROMO Furnishers. All furnishing fabrics are available for wholesale B2B orders across Pakistan.",
      },
    },
  ],
};

// ==========================================
// HOMEPAGE SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title: homeTitle,

  description:
    "Wholesale sofa fabric, curtain fabric and upholstery fabric supplier in Pakistan. All furnishing fabrics available for B2B buyers. Get rates on WhatsApp.",

  alternates: {
    canonical: `${siteUrl}/`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "ROMO Furnishers",
    title: homeTitle,
    description:
      "Wholesale sofa fabric, curtain fabric and upholstery fabric supplier in Pakistan. All furnishing fabrics available for B2B buyers. Get rates on WhatsApp.",
    locale: "en_PK",
    images: [
      {
        url: "/Gallery/Romo%20Sofa.webp",
        width: 1200,
        height: 630,
        alt: "ROMO Furnishers wholesale furnishing fabric collection",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description:
      "Wholesale sofa fabric, curtain fabric and upholstery fabric supplier in Pakistan. All furnishing fabrics available for B2B buyers. Get rates on WhatsApp.",
    images: ["/Gallery/Romo%20Sofa.webp"],
  },
};

// ==========================================
// HOMEPAGE
// ==========================================

export default function Home() {
  return (
    <>
      <JsonLd data={FAQ_JSON_LD} />
      <Navbar />

      <main>
        <Hero />
        <Ticker />
        <ShadeFilter />
        <FeatureShowcase />
        <RoomInspirations />
        <ColorVibrancy />
        <BrandPromise />
        <section className="bg-[#F5F2EB] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 font-sans">
          <div className="max-w-3xl mx-auto">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              WHOLESALE FABRIC GUIDE
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight mb-4">
              Sofa Fabric, Curtain Fabric and Upholstery Fabric Wholesale in Pakistan
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
              ROMO Furnishers is a wholesale furnishing fabric supplier in Pakistan. We supply sofa fabric, curtain fabric, upholstery fabric and cushion fabric to furniture makers, sofa manufacturers, curtain makers, upholstery workshops, furnishing stores, interior designers and fabric dealers. All furnishing fabrics are available for B2B buyers.
            </p>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
              Our fabric collections include Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede Velvet. We have all furnishing fabrics available, including Mosha Velvet and many more options for sofa upholstery, sofa covers, curtains, drapery, cushions and headboards. ROMO Furnishers provides wholesale furnishing fabrics for every business need across Pakistan.
            </p>

            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
              <strong className="text-[#2B2C2A]">Fabric supply by city:</strong>{" "}
              <Link className="underline underline-offset-2 hover:text-[#C75A28]" href="/sofa-fabric-lahore">
                wholesale sofa fabric in Lahore
              </Link>
              ,{" "}
              <Link className="underline underline-offset-2 hover:text-[#C75A28]" href="/sofa-fabric-karachi">
                wholesale sofa fabric in Karachi
              </Link>
              .
            </p>
            
            <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2">
              Wholesale Fabric Price in Pakistan
            </h3>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
              Wholesale fabric pricing depends on fabric type, GSM, shade and order quantity. For wholesale sofa fabric, curtain fabric, upholstery fabric and all other furnishing fabrics, contact us on WhatsApp at 0313 5288233 for current rates, stock availability and delivery details. We supply all over Pakistan.
            </p>
            <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-3">
              Frequently Asked Questions
            </h3>
            <div className="space-y-4">
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  What does ROMO Furnishers sell?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  ROMO Furnishers sells wholesale furnishing fabric, including sofa fabric, curtain fabric, upholstery fabric and cushion fabric, to B2B buyers across Pakistan.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  Where can I buy wholesale sofa fabric in Pakistan?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  You can order wholesale sofa fabric, curtain fabric and upholstery fabric directly from ROMO Furnishers on WhatsApp at 0313 5288233. We supply all furnishing fabrics all over Pakistan.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  What is the wholesale fabric price in Pakistan?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  Wholesale fabric pricing depends on fabric type, GSM, shade and order quantity. For sofa fabric, curtain fabric, upholstery fabric and all other furnishing fabrics, contact ROMO Furnishers on WhatsApp at 0313 5288233 for current rates.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  Can I order matching sofa fabric and curtain fabric?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  Yes. You can order matching sofa fabric, curtain fabric and cushion fabric from ROMO Furnishers. All furnishing fabrics are available for wholesale B2B orders across Pakistan.
                </p>
              </div>
              <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                Contact: Phone 0313 5288233 · Email info@romofurnishers.com
              </p>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
