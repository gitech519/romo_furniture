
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
  title: "ROMO Furnishers | Wholesale Fabric Supplier in Pakistan",

  description:
    "ROMO Furnishers is a Pakistan-based B2B wholesale supplier of premium sofa upholstery, curtain and cushion fabrics for furniture manufacturers, furnishing stores, dealers and interior businesses.",

  alternates: {
    canonical: `${siteUrl}/`,
  },

  openGraph: {
    type: "website",
    url: `${siteUrl}/`,
    siteName: "ROMO Furnishers",
    title: "ROMO Furnishers | Wholesale Fabric Supplier in Pakistan",
    description:
      "Explore premium wholesale sofa upholstery, curtain and cushion fabrics for furnishing businesses across Pakistan.",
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
    title: "ROMO Furnishers | Wholesale Fabric Supplier in Pakistan",
    description:
      "Premium wholesale sofa upholstery, curtain and cushion fabrics for businesses across Pakistan.",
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
      </main>

      <Footer />
    </>
  );
}
