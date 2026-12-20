
import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://www.romofurnishers.com";

const brandJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "ROMO Furnishers",
      url: `${siteUrl}/`,
      logo: {
        "@type": "ImageObject",
        "@id": `${siteUrl}/#logo`,
        url: `${siteUrl}/logo.webp`,
        contentUrl: `${siteUrl}/logo.webp`,
        caption: "ROMO Furnishers",
      },
      image: `${siteUrl}/Gallery/Romo%20Sofa.webp`,
      description:
        "ROMO Furnishers is an independent B2B wholesale furnishing fabric supplier based in Pakistan, serving furniture manufacturers, furnishing stores, fabric dealers and interior businesses with sofa upholstery, curtain and cushion fabrics.",
      telephone: "+92 313 5288233",
      email: "info@romofurnishers.com",
      sameAs: [
        "https://www.facebook.com/romofurnishers",
        "https://www.instagram.com/romofurnishers/",
        "https://www.tiktok.com/@romo.furnishers",
      ],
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
        {
          "@type": "City",
          name: "Islamabad",
        },
        {
          "@type": "City",
          name: "Rawalpindi",
        },
      ],
      location: [
        {
          "@type": "Place",
          name: "ROMO Furnishers Lahore Showroom",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "143 Main Ferozpur Road, Opposite WAPDA Hospital",
            addressLocality: "Lahore",
            addressRegion: "Punjab",
            addressCountry: "PK",
          },
        },
        {
          "@type": "Place",
          name: "ROMO Furnishers Karachi Hub",
          address: {
            "@type": "PostalAddress",
            streetAddress:
              "Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7",
            addressLocality: "Karachi",
            addressRegion: "Sindh",
            addressCountry: "PK",
          },
        },
      ],
      knowsAbout: [
        "Wholesale sofa fabric",
        "Sofa upholstery fabric",
        "Curtain and drapery fabric",
        "Cushion fabric",
        "Velvet upholstery fabric",
        "Mosha Velvet wholesale fabric",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: "ROMO Furnishers",
      url: `${siteUrl}/`,
      inLanguage: "en-PK",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
    },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: "ROMO Furnishers Wholesale Fabric Supplier in Pakistan",

  description:
    "ROMO Furnishers supplies premium wholesale sofa upholstery, curtain and cushion fabrics to furnishing stores, dealers and interior businesses across Pakistan.",

  robots: {
    index: true,
    follow: true,
  },

  openGraph: {
    type: "website",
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

  twitter: {
    card: "summary_large_image",
    title: "ROMO Furnishers Wholesale Fabric Supplier in Pakistan",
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(brandJsonLd).replace(/</g, "\\u003c"),
          }}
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
