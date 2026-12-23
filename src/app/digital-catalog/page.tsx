"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

type CatalogBook = {
  id: string;
  catNo: string;
  name?: string;
  /*gsm?: string;*/
  application?: string;
  shadesCount?: string;
  coverImage?: string;
  link?: string; // link hai to page khulega, warna "Coming Soon" popup
};

// Master list. Jab koi book ready ho: name, gsm, application,
// shadesCount aur link daal do. Link daalte hi popup ki jagah uska page khulega.
// Jis book ki image abhi tayyar nahi, uski coverImage line hata do (placeholder dikhega).
const CATALOG_BOOKS: CatalogBook[] = [
  {
    id: "105",
    catNo: "CAT No. 105",
    name: "Mosha Velvet",
    /*gsm: "220 GSM",*/
    application: "Sofa and Curtains Fabrics",
    shadesCount: "36 Colors Available",
    coverImage: "/catalog105/105book.webp",
    link: "/digital-catalog/105",
  },
  { id: "101", catNo: "CAT No. 101", coverImage: "/catalog101/101book.webp" },
  { id: "201", catNo: "CAT No. 201", coverImage: "/catalog201/201book.webp" },
  { id: "202", catNo: "CAT No. 202", coverImage: "/catalog202/202book.webp" },
  { id: "301", catNo: "CAT No. 301", coverImage: "/catalog301/301book.webp" },
  { id: "401", catNo: "CAT No. 401", coverImage: "/catalog401/401book.webp" },
];

function BookCardContent({ book }: { book: CatalogBook }) {
  const isReady = Boolean(book.link);

  return (
    <>
      {/* Book Cover Box */}
      <div className="relative w-full aspect-square bg-[#EFECE6] rounded-xl sm:rounded-2xl overflow-hidden mb-2.5 sm:mb-3 shadow-sm group-hover:shadow-md transition-shadow duration-300 border border-[#C7B89A]/30">
        {book.coverImage ? (
          <img
            src={book.coverImage}
            alt={book.name ? `${book.catNo} ${book.name}` : book.catNo}
            loading="lazy"
            className="absolute inset-0 w-full h-full object-contain"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#EFECE6] via-[#E6E0D2] to-[#D8C3A5]/60">
            <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] text-[#484F39] font-bold mb-1">
              CAT No.
            </span>
            <span className="font-serif text-5xl sm:text-7xl text-[#484F39]/80 leading-none">
              {book.id}
            </span>
          </div>
        )}

        
        
      </div>

      {/* Details underneath */}
      <div className="flex flex-col gap-0.5 sm:gap-1 px-1 text-left">
        {isReady && (
          <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-0.5 text-[9px] sm:text-[10px] uppercase tracking-[0.15em] font-bold text-[#484F39]">
            <span>{book.application}</span>
            <span className="text-[#C75A28] font-semibold tracking-normal normal-case text-[11px] sm:text-xs">
              {book.shadesCount}
            </span>
          </div>
        )}

        <h2 className="sr-only sm:not-sr-only font-serif sm:text-xl lg:text-2xl text-[#2B2C2A] group-hover:text-[#C75A28] transition-colors leading-tight">
          {book.name ? `${book.catNo} â?" ${book.name}` : book.catNo}
        </h2>

        {!isReady && (
          <span className="text-[11px] sm:text-xs text-[#C75A28] font-semibold">
            Available on Request
          </span>
        )}
      </div>
    </>
  );
}

export default function DigitalCatalogHub() {
  const [comingSoonBook, setComingSoonBook] = useState<CatalogBook | null>(null);

  // Popup: Escape se band + background scroll lock
  useEffect(() => {
    if (!comingSoonBook) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setComingSoonBook(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [comingSoonBook]);

  const cardClass =
    "group flex flex-col justify-start bg-transparent cursor-pointer w-full min-w-0 max-w-[420px] text-left";

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] font-sans selection:bg-[#484F39] selection:text-[#F5F2EB] flex flex-col justify-between">
      <div>
        <Navbar />

        {/* Header */}
        <section className="w-full px-4 sm:px-10 lg:px-16 pt-10 sm:pt-14 pb-4">
          <div className="max-w-7xl mx-auto">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-1.5">
              THE TEXTILE ARCHIVE
            </span>
            <h1 className="font-serif text-2xl sm:text-4xl lg:text-5xl text-[#2B2C2A] tracking-tight leading-[1.1]">
              Wholesale Fabric Digital Catalog
            </h1>
            <p className="font-serif text-2xl sm:text-4xl lg:text-5xl tracking-tight leading-[1.1] italic font-normal text-[#484F39]">
              Select a catalog book to explore shades.
            </p>
          </div>
        </section>

        {/* Books Grid */}
        <section className="w-full px-4 sm:px-10 lg:px-16 pt-4 pb-20 sm:pb-28">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-8 justify-items-center items-start">
              {CATALOG_BOOKS.map((book) =>
                book.link ? (
                  <Link key={book.id} href={book.link} className={cardClass}>
                    <BookCardContent book={book} />
                  </Link>
                ) : (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => setComingSoonBook(book)}
                    className={cardClass}
                    aria-haspopup="dialog"
                  >
                    <BookCardContent book={book} />
                  </button>
                )
              )}
            </div>
          </div>
        </section>
      </div>

      {/* Coming Soon Popup */}
      {comingSoonBook && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-5 bg-[#2B2C2A]/60 backdrop-blur-sm"
          onClick={() => setComingSoonBook(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="coming-soon-title"
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-sm bg-[#F5F2EB] border border-[#C7B89A]/40 rounded-2xl shadow-2xl px-6 py-8 sm:px-8 sm:py-10 text-center"
          >
            <button
              type="button"
              onClick={() => setComingSoonBook(null)}
              aria-label="Close"
              className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center rounded-full text-[#484F39] hover:bg-[#484F39]/10 transition-colors text-xl leading-none"
            >
              A-
            </button>

            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              {comingSoonBook.catNo}
            </span>

            <h2
              id="coming-soon-title"
              className="font-serif text-3xl sm:text-4xl text-[#2B2C2A] tracking-tight leading-[1.1]"
            >
              Available{" "}
              <span className="italic font-normal text-[#484F39]">on Request.</span>
            </h2>

            <p className="mt-3 text-sm sm:text-base text-[#2B2C2A]/70">
              This catalog is available. Contact ROMO Furnishers on WhatsApp for shades, stock and wholesale rates.
            </p>

            <button
              type="button"
              onClick={() => setComingSoonBook(null)}
              className="mt-6 inline-flex items-center justify-center px-8 py-3 rounded-full text-[10px] sm:text-xs font-bold uppercase tracking-widest bg-[#484F39] text-[#F5F2EB] border border-transparent hover:bg-transparent hover:text-[#484F39] hover:border-[#484F39] transition-all duration-300"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* SEO CONTENT: DIGITAL CATALOG GUIDE */}
      <section className="bg-[#F5F2EB] px-4 sm:px-6 lg:px-10 py-12 sm:py-16 font-sans border-t border-[#C7B89A]/40">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            WHOLESALE FABRIC CATALOG GUIDE
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-4">
            Digital Fabric Catalogs for Wholesale Sofa, Curtain and Upholstery Fabric
          </h2>
          <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
            ROMO Furnishers digital fabric catalogs help furniture makers, sofa manufacturers, curtain makers, upholstery workshops and furnishing stores browse fabric shades before ordering. We have all furnishing fabrics and catalogs available for B2B buyers, including sofa fabric, curtain fabric, upholstery fabric, cushion fabric, velvet, sheer, chenille, jute, organza, self textured velvet, suede, double mosha and special collection fabrics.
          </p>
          <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
            Open any catalog book to explore shades and fabric options. For wholesale fabric rates, stock availability and bulk orders, share the catalog number and required shades on WhatsApp at 0313 5288233. We supply all over Pakistan.
          </p>

          <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2 mt-8">
            All Fabric Catalogs Available
          </h3>
          <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
            ROMO Furnishers offers all fabric catalogs for wholesale furnishing needs. Browse available catalog books for velvet fabrics, sofa upholstery fabrics, curtain fabrics and more. For any catalog, article number or shade requirement, our team will share details, wholesale price and availability on WhatsApp.
          </p>
          <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
            You can also visit our{" "}
            <Link
              href="/products/sofa/mosha-velvet"
              className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
            >
              Mosha Velvet sofa upholstery fabric
            </Link>{" "}
            page for product details, or contact us for any other fabric catalog.
          </p>

          <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2 mt-8">
            How to Order Wholesale Fabric from the Catalog
          </h3>
          <ol className="list-decimal pl-5 space-y-2 text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
            <li>Open a catalog book and note the catalog number, article number and shade name you want.</li>
            <li>Message us on WhatsApp at 0313 5288233 with the article number, required meters or rolls and your city.</li>
            <li>Our team confirms the current wholesale rate, stock availability and delivery details.</li>
            <li>We supply wholesale furnishing fabrics all over Pakistan.</li>
          </ol>

          <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-3 mt-8">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4">
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                How do I get the wholesale price of a fabric from the catalog?
              </h4>
              <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                Share the catalog number, article number, required meters or rolls and your city on WhatsApp at 0313 5288233. ROMO Furnishers confirms current wholesale rates, stock availability and delivery details for all furnishing fabrics across Pakistan.
              </p>
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-bold text-[#2B2C2A] mb-1">
                Which fabric catalogs are available at ROMO Furnishers?
              </h4>
              <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                ROMO Furnishers offers all furnishing fabric catalogs and fabric collections, including sofa fabric, curtain fabric, upholstery fabric, velvet, sheer, chenille, jute, organza and more. Contact us on WhatsApp at 0313 5288233 for any catalog or fabric requirement.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer with proper gap */}
      <div className="mt-auto">
        <Footer />
      </div>
    </main>
  );
}
