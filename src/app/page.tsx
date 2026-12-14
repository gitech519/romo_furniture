
import type { Metadata } from "next";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Ticker from "@/components/Ticker";
import ShadeFilter from "@/components/fabrics";
import FeatureShowcase from "@/components/Romobooks";
import RoomInspirations from "@/components/ProductCategory";
//import FabricEdit from "@/components/FabricEdit";
import ColorVibrancy from "@/components/RomoProjects";
import BrandPromise from "@/components/BrandPromise";

export const metadata: Metadata = {
  alternates: {
    canonical: "https://www.romofurnishers.com/",
  },

  openGraph: {
    type: "website",
    url: "https://www.romofurnishers.com/",
    siteName: "ROMO Furnishers",
    title: "ROMO Furnishers Wholesale Fabric Supplier in Pakistan",
    description:
      "Explore premium wholesale sofa upholstery, curtain and cushion fabrics. ROMO Furnishers supplies furnishing businesses across Pakistan.",
    locale: "en_PK",
    images: [
      {
        url: "/Gallery/Romo%20Sofa.webp",
        width: 1200,
        height: 630,
        alt: "ROMO Furnishers premium sofa upholstery fabric collection",
      },
    ],
  },
};

export default function Home() {
  return (
    <>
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
