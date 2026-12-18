
import type { Metadata } from "next";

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

const siteUrl = "https://www.romofurnishers.com";

// ==========================================
// HOMEPAGE SEO METADATA
// ==========================================

export const metadata: Metadata = {
  title:
    "Wholesale Sofa Fabric and Curtain Fabric in Pakistan by ROMO Furnishers",

  description:
    "Wholesale sofa fabric, curtain fabric and velvet upholstery fabric in Pakistan. Mosha Velvet 220 GSM in 36 shades with ready stock in Lahore and Karachi.",

  alternates: {
    canonical: `${siteUrl}/`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "ROMO Furnishers",
    title:
      "Wholesale Sofa Fabric and Curtain Fabric in Pakistan by ROMO Furnishers",
    description:
      "Wholesale sofa fabric, curtain fabric and velvet upholstery fabric in Pakistan. Mosha Velvet 220 GSM in 36 shades with ready stock in Lahore and Karachi.",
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
    title:
      "Wholesale Sofa Fabric and Curtain Fabric in Pakistan by ROMO Furnishers",
    description:
      "Wholesale sofa fabric, curtain fabric and velvet upholstery fabric in Pakistan. Mosha Velvet 220 GSM in 36 shades with ready stock in Lahore and Karachi.",
    images: ["/Gallery/Romo%20Sofa.webp"],
  },
};

// ==========================================
// ROMO FURNISHERS - BRAND STRUCTURED DATA
// ==========================================

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "ROMO Furnishers",
      url: `${siteUrl}/`,
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ROMO Furnishers",
      url: `${siteUrl}/`,

      sameAs: [
        "https://www.facebook.com/romofurnishers/",
        "https://www.instagram.com/romofurnishers/",
      ],

      description:
        "ROMO Furnishers is an independent B2B wholesale furnishing fabric supplier based in Pakistan, serving furniture manufacturers, furnishing stores, fabric dealers and interior businesses with sofa upholstery, curtain and cushion fabrics.",

      telephone: "+92 313 5288233",
      email: "info@romofurnishers.com",

      contactPoint: {
        "@type": "ContactPoint",
        contactType: "sales",
        telephone: "+92 313 5288233",
        email: "info@romofurnishers.com",
        areaServed: "PK",
        availableLanguage: ["en", "ur"],
      },

      areaServed: [
        {
          "@type": "Country",
          name: "Pakistan",
        },
        {
          "@type": "City",
          name: "Lahore",
        },
        {
          "@type": "City",
          name: "Karachi",
        },
      ],
    },
  ],
};

// ==========================================
// HOMEPAGE
// ==========================================

export default function Home() {
  return (
    <>
      {/* Google Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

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
              ROMO Furnishers is a wholesale furnishing fabric supplier in Pakistan. We stock sofa fabric, curtain fabric and cushion fabric for furniture makers, sofa manufacturers, curtain makers, upholstery workshops, furnishing stores, interior designers and fabric dealers. Our fabric collections include Velvet, Sheer, Chenille, Georgette, Jute, Organza, Self Textured Velvet and Suede Velvet.
            </p>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
              Our current catalog, Mosha Velvet CAT No. 105, is a 220 GSM velvet fabric in 36 shades, from Pearl Cream and Ivory Cream to Burgundy, Deep Teal, Midnight Navy and Jet Black. It is used for sofa upholstery, sofa covers, cushions, headboards, curtains and drapery. Wholesale rolls are dispatched from Lahore and Karachi to Islamabad, Rawalpindi, Faisalabad, Multan and other cities across Punjab and Sindh.
            </p>
            <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2">
              Wholesale Fabric Price in Pakistan
            </h3>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
              Fabric rates depend on fabric type, weight in GSM, shade and order quantity. For the current wholesale price per yard or meter, share your requirement on WhatsApp at 0313 5288233. Our team replies with rates, stock availability and delivery details.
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
                  ROMO Furnishers sells wholesale furnishing fabric, including sofa upholstery fabric, curtain and drapery fabric and cushion fabric, to trade buyers across Pakistan.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  Where can I buy wholesale sofa fabric in Pakistan?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  You can order wholesale sofa fabric directly from ROMO Furnishers on WhatsApp at 0313 5288233. Orders are dispatched from Lahore and Karachi with delivery across Pakistan.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  What is the price of Mosha Velvet sofa fabric?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  Mosha Velvet is a 220 GSM velvet fabric available in 36 shades. Wholesale pricing depends on shade and order quantity, so message us for a current quote.
                </p>
              </div>
              <div>
                <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                  Can I order matching sofa fabric and curtain fabric?
                </h4>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  Yes. Mosha Velvet is suitable for both sofa upholstery and curtains, so you can order matching fabric for sofas, cushions and drapery from the same shade.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
