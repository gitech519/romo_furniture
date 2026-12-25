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
  theme: "lahore" | "karachi";
  eyebrow: string;
  h1: string;
  intro: string;
  heroImage: string;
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

const THEMES = {
  lahore: {
    accentText: "text-[#C75A28]",
    primaryBtn: "bg-[#484F39] hover:bg-[#C75A28]",
    categoryBg: "bg-[#F5F2EB]",
    textOrder: "lg:order-1",
    imageOrder: "lg:order-2",
    ctaBand: "bg-[#292B27]",
    ctaButton: "bg-[#C75A28] hover:bg-[#b04f22]",
  },
  karachi: {
    accentText: "text-[#C75A28]",
    primaryBtn: "bg-[#C75A28] hover:bg-[#484F39]",
    categoryBg: "bg-[#F1EFE7]",
    textOrder: "lg:order-2",
    imageOrder: "lg:order-1",
    ctaBand: "bg-[#292B27]",
    ctaButton: "bg-[#C75A28] hover:bg-[#b04f22]",
  },
} as const;

const CATEGORIES = [
  {
    name: "Sofa Fabric",
    text: "Velvet, chenille and suede for sofa upholstery.",
    image: "/fabrics/velvet.webp",
    href: "/products/sofa",
    cta: "Shop Sofa Fabric",
  },
  {
    name: "Curtain Fabric",
    text: "Sheer, organza and velvet for curtains and drapery.",
    image: "/fabrics/sheer.webp",
    href: "/products/curtains",
    cta: "Shop Curtain Fabric",
  },
  {
    name: "Cushion Fabric",
    text: "Fabric for cushions and matching headboards.",
    image: "/fabrics/Self%20textured%20Velvet.webp",
    href: null,
    cta: "Ask on WhatsApp",
  },
  {
    name: "Sofa Cover Fabric",
    text: "Fabric for sofa covers and cushion covers.",
    image: "/fabrics/Chenille.webp",
    href: null,
    cta: "Ask on WhatsApp",
  },
] as const;

const FABRICS = [
  {
    name: "Velvet",
    tag: "Sofa, cushion and drapery fabric",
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
    tag: "Wholesale furnishing fabric",
    image: "/fabrics/Georgette.webp",
  },
  {
    name: "Jute",
    tag: "Wholesale furnishing fabric",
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
  const theme = THEMES[content.theme];
  const whatsappHref = (message: string) =>
    `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const heroWhatsapp = whatsappHref(content.whatsappMessage);
  const { city } = content;

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] font-sans selection:bg-[#484F39] selection:text-[#F5F2EB]">
      {/* HERO */}
      <section className="px-4 sm:px-6 lg:px-10 pt-5 pb-8 sm:pb-12">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="text-[11px] text-[#2B2C2A]/55 font-medium mb-4"
          >
            <Link href="/" className="hover:text-[#C75A28] transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="text-[#484F39]">{content.eyebrow}</span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-center">
            <div className={theme.textOrder}>
              <span
                className={`text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-bold block mb-2.5 ${theme.accentText}`}
              >
                {content.eyebrow}
              </span>

              <h1 className="font-serif text-[1.9rem] sm:text-4xl lg:text-[2.9rem] text-[#2B2C2A] tracking-tight leading-[1.08] font-semibold">
                {content.h1}
              </h1>

              <p className="text-[13px] sm:text-[15px] text-[#2B2C2A]/75 leading-relaxed mt-3.5 max-w-xl">
                {content.intro}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 mt-5">
                <a
                  href={heroWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex items-center justify-center text-white text-[11px] sm:text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full transition-colors ${theme.primaryBtn}`}
                >
                  WhatsApp for Wholesale Rates
                </a>
                <Link
                  href="/digital-catalog"
                  className="inline-flex items-center justify-center bg-white hover:bg-[#EFECE6] text-[#2B2C2A] text-[11px] sm:text-xs uppercase tracking-widest font-bold px-6 py-3.5 rounded-full transition-colors"
                >
                  View Catalogs
                </Link>
              </div>

              <p className="text-[10px] sm:text-[11px] uppercase tracking-[0.16em] font-semibold text-[#2B2C2A]/55 mt-5 leading-relaxed">
                Sofa Fabric, Curtain Fabric, Cushion Fabric and Sofa Cover
                Fabric
              </p>
            </div>

            <div
              className={`relative aspect-video w-full rounded-2xl overflow-hidden bg-[#EFECE6] ${theme.imageOrder}`}
            >
              <Image
                src={content.heroImage}
                alt={`Wholesale curtain, cushion and sofa fabrics in ${city} by ROMO Furnishers`}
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
      <section className="bg-white px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              Shop by Category
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight">
              {content.categoryTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 leading-relaxed mt-2 max-w-2xl">
              {content.categoryIntro}
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
            {CATEGORIES.map((category) => (
              <article
                key={category.name}
                className={`group rounded-2xl overflow-hidden flex flex-col ${theme.categoryBg}`}
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={category.image}
                    alt={`${category.name} for ${city} by ROMO Furnishers`}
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
                      className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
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
                      className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors"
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
      <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              8 Fabric Collections
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight">
              {content.fabricTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 leading-relaxed mt-2 max-w-2xl">
              {content.fabricIntro}
            </p>
          </div>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-4 sm:gap-5 sm:overflow-visible">
            {FABRICS.map((fabric) => (
              <article
                key={fabric.name}
                className="snap-start shrink-0 w-[46%] sm:w-auto bg-white rounded-2xl overflow-hidden flex flex-col"
              >
                <div className="relative aspect-[4/3] w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={fabric.image}
                    alt={`${fabric.name} wholesale furnishing fabric in ${city}`}
                    fill
                    sizes="(max-width: 639px) 46vw, (max-width: 1023px) 50vw, 280px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <h3 className="font-serif text-base sm:text-xl text-[#2B2C2A] leading-tight">
                    {fabric.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#2B2C2A]/65 leading-relaxed mt-1 mb-3 flex-1">
                    {fabric.tag}
                  </p>
                  <a
                    href={whatsappHref(
                      `Hi ROMO, I am a trade buyer in ${city} and want wholesale rates and shade availability for ${fabric.name} fabric.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors text-center"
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
      <section className="bg-white px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              6 Fabric Catalogs
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight">
              {content.catalogTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 leading-relaxed mt-2 max-w-2xl">
              {content.catalogIntro}
            </p>
          </div>

          <div className="flex gap-3 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible">
            {CATALOGS.map((catalog) => (
              <article
                key={catalog.no}
                className={`snap-start shrink-0 w-[46%] sm:w-auto rounded-2xl overflow-hidden flex flex-col ${theme.categoryBg}`}
              >
                <div className="relative aspect-square w-full bg-[#EFECE6] overflow-hidden">
                  <Image
                    src={catalog.image}
                    alt={`ROMO Furnishers CAT No. ${catalog.no} ${catalog.name} fabric catalog cover`}
                    fill
                    sizes="(max-width: 639px) 46vw, (max-width: 1023px) 33vw, 360px"
                    className="object-cover"
                  />
                </div>
                <div className="p-3 sm:p-4 flex flex-col flex-1">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#C75A28] font-bold">
                    CAT No. {catalog.no}
                  </span>
                  <h3 className="font-serif text-base sm:text-xl text-[#2B2C2A] leading-tight mt-1">
                    {catalog.name}
                  </h3>
                  <p className="text-[11px] sm:text-xs text-[#2B2C2A]/65 leading-relaxed mt-1.5 mb-3 flex-1">
                    {catalog.tag}
                  </p>
                  {catalog.href ? (
                    <Link
                      href={catalog.href}
                      className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors text-center"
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
                      className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[9px] sm:text-[10px] uppercase tracking-wider font-bold px-3 py-2.5 rounded-lg transition-colors text-center"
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
      <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="max-w-6xl mx-auto">
          <div className="mb-5">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
              Lahore and Karachi Showrooms
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight">
              {content.showroomTitle}
            </h2>
            <p className="text-xs sm:text-sm text-[#2B2C2A]/65 leading-relaxed mt-2 max-w-2xl">
              {content.showroomIntro}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
            {content.showrooms.map((showroom, index) => (
              <article
                key={showroom.city}
                className={`rounded-2xl p-5 sm:p-6 flex flex-col ${
                  index === 0 ? theme.categoryBg : "bg-white"
                }`}
              >
                <span className="text-[10px] uppercase tracking-[0.22em] text-[#C75A28] font-bold block mb-1">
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
                    className="inline-flex items-center justify-center bg-[#484F39] hover:bg-[#C75A28] text-white text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-4 py-2.5 rounded-full transition-colors"
                  >
                    Call 0313 5288233
                  </a>
                  <a
                    href={whatsappHref(
                      `Hi ROMO, I am a trade buyer in ${city} and want to confirm stock at the ${showroom.city} showroom.`,
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center bg-white hover:bg-[#EFECE6] text-[#2B2C2A] text-[10px] sm:text-[11px] uppercase tracking-wider font-bold px-4 py-2.5 rounded-full transition-colors"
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
      <section className="bg-white px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-3">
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
      <section className="px-4 sm:px-6 lg:px-10 py-8 sm:py-12">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            Frequently Asked Questions
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-5">
            {content.faqTitle}
          </h2>

          <div className="space-y-4">
            {content.faqs.map((faq) => (
              <div key={faq.question}>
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
      <section className="px-4 sm:px-6 lg:px-10 pb-10">
        <div
          className={`max-w-6xl mx-auto text-[#F5F2EB] rounded-2xl px-5 sm:px-8 py-7 sm:py-9 flex flex-col md:flex-row md:items-center md:justify-between gap-5 ${theme.ctaBand}`}
        >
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
              className={`inline-flex items-center justify-center text-white text-xs uppercase tracking-widest font-bold px-5 sm:px-6 py-3 rounded-full transition-colors ${theme.ctaButton}`}
            >
              WhatsApp 0313 5288233
            </a>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center bg-white/10 hover:bg-white/20 text-[#F5F2EB] text-xs uppercase tracking-widest font-bold px-5 sm:px-6 py-3 rounded-full transition-colors"
            >
              Contact
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
