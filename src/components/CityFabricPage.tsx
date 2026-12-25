import Image from "next/image";
import Link from "next/link";

export type CityFaq = {
  question: string;
  answer: string;
};

export type CityShowroom = {
  city: string;
  address: string;
};

export type CityPageContent = {
  city: string;
  eyebrow: string;
  h1: string;
  intro: string;
  highlights: string[];
  categoryTitle: string;
  categoryIntro: string;
  fabricTitle: string;
  fabricIntro: string;
  catalogTitle: string;
  catalogIntro: string;
  showroomTitle: string;
  showroomIntro: string;
  showrooms: CityShowroom[];
  seoTitle: string;
  seoParagraphs: string[];
  faqTitle: string;
  faqs: CityFaq[];
  ctaTitle: string;
  ctaText: string;
  whatsappMessage: string;
};

const WHATSAPP_NUMBER = "923135288233";

const CATEGORIES = [
  {
    name: "Sofa Fabric",
    text: "Velvet, chenille, suede and textured upholstery fabric.",
    image: "/products/Sofa%20product.webp",
    href: "/products/sofa",
    cta: "Shop Sofa Fabric",
  },
  {
    name: "Curtain Fabric",
    text: "Sheer, organza and velvet for curtains and drapery.",
    image: "/products/curtain%20product.webp",
    href: "/products/curtains",
    cta: "Shop Curtain Fabric",
  },
  {
    name: "Cushion Fabric",
    text: "Matching fabric for cushions and headboards.",
    image: "/Gallery/Romo%20Cushions.webp",
    href: null,
    cta: "Ask on WhatsApp",
  },
  {
    name: "Sofa Cover Fabric",
    text: "Fabric for making sofa covers and cushion covers.",
    image: "/Gallery/Romo%20Sofa.webp",
    href: null,
    cta: "Ask on WhatsApp",
  },
] as const;

const FABRICS = [
  {
    name: "Velvet",
    tag: "Sofa upholstery, cushions and drapery",
    image: "/fabrics/velvet.webp",
  },
  {
    name: "Sheer",
    tag: "Curtain and drapery fabric",
    image: "/fabrics/sheer.webp",
  },
  {
    name: "Chenille",
    tag: "Sofa and upholstery fabric",
    image: "/fabrics/Chenille.webp",
  },
  {
    name: "Georgette",
    tag: "Furnishing fabric for wholesale buyers",
    image: "/fabrics/Georgette.webp",
  },
  {
    name: "Jute",
    tag: "Furnishing fabric for wholesale buyers",
    image: "/fabrics/Jute.webp",
  },
  {
    name: "Organza",
    tag: "Curtain and drapery fabric",
    image: "/fabrics/Organza.webp",
  },
  {
    name: "Self Textured Velvet",
    tag: "Sofa, cushion and drapery fabric",
    image: "/fabrics/Self%20textured%20Velvet.webp",
  },
  {
    name: "Suede",
    tag: "Sofa upholstery and cushion fabric",
    image: "/fabrics/Suede.webp",
  },
] as const;

const CATALOGS = [
  {
    no: "101",
    name: "Mosha Velvet",
    tag: "Heavy Knitted Upholstery",
    image: "/catalog101/101book.webp",
    href: null,
  },
  {
    no: "105",
    name: "Mosha Velvet",
    tag: "Heavy Knitted Upholstery, 220 GSM, 36 shades",
    image: "/catalog105/105book.webp",
    href: "/digital-catalog/105",
  },
  {
    no: "201",
    name: "Double Mosha",
    tag: "280 GSM Pure Velvet",
    image: "/catalog201/201book.webp",
    href: null,
  },
  {
    no: "202",
    name: "Self Print",
    tag: "Printed Floral Knitted",
    image: "/catalog202/202book.webp",
    href: null,
  },
  {
    no: "301",
    name: "Sheer Drapery",
    tag: "Room Lightening Voiles",
    image: "/catalog301/301book.webp",
    href: null,
  },
  {
    no: "401",
    name: "Special Collection",
    tag: "Textured Bouclé and Jacquards",
    image: "/catalog401/401book.webp",
    href: null,
  },
] as const;

export default function CityFabricPage({
  content,
}: {
  content: CityPageContent;
}) {
  const whatsappHref = (message: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const heroWhatsapp = whatsappHref(content.whatsappMessage);
  const { city } = content;

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] font-sans selection:bg-[#484F39] selection:text-[#F5F2EB]">
      {/* HERO */}
      <section className="px-4 sm:px-6 lg:px-10 pt-8 pb-10 sm:pb-14 border-b border-[#C7B89A]/40">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] text-[#2B2C2A]/55 font-medium mb-5"
          >
            <Link href="/" className="hover:text-[#C75A28] transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="text-[#484F39]">{content.eyebrow}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-3">
                {content.eyebrow}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl lg:text-[3rem] text-[#2B2C2A] tracking-tight leading-[1.08] font-semibold">
                {content.h1}
              </h1>

              <p className="text-sm sm:text-base text-[#2B2C2A]/70 leading-relaxed mt-4 max-w-xl">
                {content.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 mt-7">
                <a
                  href={heroWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-xs sm:text-[13px] uppercase tracking-widest font-bold px-6 sm:px-7 py-3.5 rounded-full transition-colors"
                >
                  WhatsApp for Wholesale Rates
                </a>
                <Link
                  href="/digital-catalog"
                  className="inline-flex items-center justify-center bg-white border border-[#2B2C2A]/15 hover:border-[#484F39] text-[#2B2C2A] text-xs sm:text-[13px] uppercase tracking-widest font-bold px-6 sm:px-7 py-3.5 rounded-full transition-colors"
                >
                  View Catalogs
                </Link>
              </div>

              <ul className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-8">
                {content.highlights.map((item) => (
                  <li
                    key={item}
                    className="bg-white rounded-xl border border-[#C7B89A]/35 px-3 py-2.5 text-[11px] sm:text-xs font-semibold text-[#2B2C2A] leading-snug"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#EFECE6] border border-[#C7B89A]/35">
              <Image
                src="/Gallery/Romo%20Sofa.webp"
                alt={`Wholesale sofa fabric, curtain fabric and cushion fabric for ${city}`}
                fill
                priority
                sizes="(max-width: 1023px) 100vw, 560px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SHOP BY CATEGORY */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
                Shop by Category
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight">
                {content.categoryTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 max-w-md leading-relaxed">
              {content.categoryIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {CATEGORIES.map((category) => (
              <article
                key={category.name}
                className="group bg-white rounded-2xl border border-[#C7B89A]/35 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={`${category.name} in ${city}`}
                    fill
                    sizes="(max-width: 1023px) 50vw, 280px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                  <h3 className="font-serif text-base sm:text-xl text-[#2B2C2A] leading-tight">
                    {category.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#2B2C2A]/65 leading-relaxed mt-1.5 mb-3.5 flex-1">
                    {category.text}
                  </p>
                  {category.href ? (
                    <Link
                      href={category.href}
                      className="inline-flex items-center justify-center bg-[#F5F2EB] hover:bg-[#484F39] hover:text-white text-[#2B2C2A] text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
                    >
                      {category.cta}
                    </Link>
                  ) : (
                    <a
                      href={whatsappHref(
                        `Hi ROMO, I am a trade buyer in ${city} and want ${category.name.toLowerCase()} rates and shade availability.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-[#F5F2EB] hover:bg-[#484F39] hover:text-white text-[#2B2C2A] text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
                    >
                      {category.cta}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FABRICS */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14 bg-white border-y border-[#C7B89A]/35">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
                8 Fabric Collections
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight">
                {content.fabricTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 max-w-md leading-relaxed">
              {content.fabricIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {FABRICS.map((fabric) => (
              <article
                key={fabric.name}
                className="group flex flex-col bg-[#F5F2EB]/60 rounded-2xl border border-[#C7B89A]/30 overflow-hidden"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={fabric.image}
                    alt={`${fabric.name} wholesale furnishing fabric`}
                    fill
                    sizes="(max-width: 1023px) 50vw, 280px"
                    className="object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                  <h3 className="font-serif text-base sm:text-xl text-[#2B2C2A] leading-tight">
                    {fabric.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#2B2C2A]/65 leading-relaxed mt-1.5 mb-3.5 flex-1">
                    {fabric.tag}
                  </p>
                  <a
                    href={whatsappHref(
                      `Hi ROMO, I am a trade buyer in ${city} and want wholesale rates and shade availability for ${fabric.name} fabric.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
                  >
                    Ask Rate on WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CATALOGS */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <div>
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
                6 Fabric Catalogs
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight">
                {content.catalogTitle}
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 max-w-md leading-relaxed">
              {content.catalogIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
            {CATALOGS.map((catalog) => (
              <article
                key={catalog.no}
                className="group bg-white rounded-2xl border border-[#C7B89A]/35 overflow-hidden flex flex-col"
              >
                <div className="relative aspect-square w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={catalog.image}
                    alt={`ROMO Furnishers CAT No. ${catalog.no} ${catalog.name} fabric catalog cover`}
                    fill
                    sizes="(max-width: 1023px) 50vw, 360px"
                    className="object-contain group-hover:scale-[1.02] transition-transform duration-500"
                  />
                  {catalog.href && (
                    <span className="absolute top-3 left-3 bg-[#484F39] text-white text-[10px] uppercase tracking-wider font-bold px-2.5 py-1 rounded-full">
                      Online Catalog
                    </span>
                  )}
                </div>
                <div className="p-3.5 sm:p-4 flex flex-col flex-1">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C75A28] font-bold">
                    CAT No. {catalog.no}
                  </span>
                  <h3 className="font-serif text-base sm:text-xl text-[#2B2C2A] leading-tight mt-1">
                    {catalog.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#2B2C2A]/65 leading-relaxed mt-1.5 mb-3.5 flex-1">
                    {catalog.tag}
                  </p>
                  {catalog.href ? (
                    <Link
                      href={catalog.href}
                      className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
                    >
                      View Catalog {catalog.no}
                    </Link>
                  ) : (
                    <a
                      href={whatsappHref(
                        `Hi ROMO, I am a trade buyer in ${city} and want the CAT No. ${catalog.no} ${catalog.name} catalog with wholesale rates.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center bg-[#F5F2EB] hover:bg-[#484F39] hover:text-white text-[#2B2C2A] text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
                    >
                      Request Catalog {catalog.no}
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHOWROOMS */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14 bg-white border-y border-[#C7B89A]/35">
        <div className="max-w-6xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            Lahore and Karachi Showrooms
          </span>
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 mb-6">
            <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight">
              {content.showroomTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 max-w-md leading-relaxed">
              {content.showroomIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {content.showrooms.map((showroom) => (
              <article
                key={showroom.city}
                className="bg-[#F5F2EB]/60 rounded-2xl border border-[#C7B89A]/35 p-5 sm:p-6 flex flex-col"
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C75A28] font-bold block mb-1.5">
                  Showroom
                </span>
                <h3 className="font-serif text-xl sm:text-2xl text-[#2B2C2A] leading-tight">
                  {showroom.city}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/70 leading-relaxed mt-2 mb-4 flex-1">
                  {showroom.address}
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="tel:+923135288233"
                    className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    Call 0313 5288233
                  </a>
                  <a
                    href={whatsappHref(
                      `Hi ROMO, I am a trade buyer in ${city} and want to confirm stock at the ${showroom.city} showroom.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-white hover:bg-[#EFECE6] border border-[#2B2C2A]/15 text-[#2B2C2A] text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-4 py-2.5 rounded-lg transition-colors"
                  >
                    WhatsApp Stock Check
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SHORT SEO TEXT */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-4">
            {content.seoTitle}
          </h2>
          {content.seoParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-xs sm:text-sm text-[#2B2C2A]/70 leading-relaxed mb-3 last:mb-0"
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14 bg-white border-y border-[#C7B89A]/35">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-6">
            {content.faqTitle}
          </h2>

          <div className="divide-y divide-[#C7B89A]/35 border-y border-[#C7B89A]/35">
            {content.faqs.map((faq) => (
              <div key={faq.question} className="py-4">
                <h3 className="text-sm sm:text-base font-bold text-[#2B2C2A] leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/70 leading-relaxed mt-1.5">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="px-4 sm:px-6 lg:px-10 py-10 sm:py-14">
        <div className="max-w-6xl mx-auto bg-[#292B27] text-[#F5F2EB] rounded-2xl px-5 sm:px-8 py-7 sm:py-9 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <h2 className="font-serif text-2xl sm:text-3xl text-[#D8C3A5] leading-tight">
              {content.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#F5F2EB]/80 mt-2 max-w-2xl">
              {content.ctaText}
            </p>
          </div>
          <div className="flex flex-wrap gap-2.5 shrink-0">
            <a
              href={heroWhatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center bg-[#C75A28] hover:bg-[#b04f22] text-white text-xs uppercase tracking-widest font-bold px-5 sm:px-6 py-3 rounded-full transition-colors"
            >
              WhatsApp 0313 5288233
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center border border-white/25 hover:border-white hover:bg-white/10 text-[#F5F2EB] text-xs uppercase tracking-widest font-bold px-5 sm:px-6 py-3 rounded-full transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
