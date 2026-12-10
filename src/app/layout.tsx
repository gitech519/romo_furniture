
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.romofurnishers.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "Premium Wholesale Furnishing Fabrics Supplier in Pakistan",

  description:
    "ROMO Furnishers supplies premium wholesale sofa upholstery, curtain and cushion fabrics to furnishing stores, dealers and interior businesses across Pakistan.",

  alternates: {
    canonical: "/",
  },

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "ROMO Furnishers",
    title: "Wholesale Upholstery & Curtain Fabrics | ROMO Furnishers",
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

  twitter: {
    card: "summary_large_image",
    title: "Wholesale Upholstery & Curtain Fabrics | ROMO Furnishers",
    description:
      "Premium wholesale sofa upholstery, curtain and cushion fabrics for furnishing businesses across Pakistan.",
    images: ["/Gallery/Romo%20Sofa.webp"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className="h-full"
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <link
          rel="preload"
          as="image"
          href="/hero-poster.webp"
          fetchPriority="high"
        />
      </head>

      <body
        className="min-h-full bg-[#F5F2EB] text-[#2B2C2A]"
        suppressHydrationWarning
      >
        {children}
      </body>
    </html>
  );
}
