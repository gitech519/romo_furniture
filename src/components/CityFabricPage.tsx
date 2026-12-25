import Link from "next/link";

export type CityFaq = {
  question: string;
  answer: string;
};

export type CityPageContent = {
  eyebrow: string;
  h1: string;
  intro: string;
  facts: string[];
  aboutTitle: string;
  aboutParagraphs: string[];
  aboutCards: Array<{ title: string; text: string }>;
  rangeTitle: string;
  rangeParagraphs: string[];
  orderTitle: string;
  orderSteps: Array<{ title: string; text: string }>;
  locationTitle?: string;
  locationText?: string;
  faqTitle: string;
  faqs: CityFaq[];
  relatedLinks: Array<{ label: string; href: string }>;
  ctaTitle: string;
  ctaText: string;
  whatsappMessage: string;
};

export default function CityFabricPage({
  content,
}: {
  content: CityPageContent;
}) {
  const whatsappHref = `https://wa.me/923135288233?text=${encodeURIComponent(
    content.whatsappMessage,
  )}`;

  return (
    <main className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] font-sans selection:bg-[#484F39] selection:text-[#F5F2EB]">
      {/* HERO */}
      <section className="px-4 sm:px-6 lg:px-12 pt-10 pb-12 sm:pb-16 border-b border-[#C7B89A]/40">
        <div className="max-w-6xl mx-auto">
          <nav
            aria-label="Breadcrumb"
            className="text-[10px] uppercase tracking-[0.2em] text-[#2B2C2A]/55 font-bold mb-5"
          >
            <Link href="/" className="hover:text-[#C75A28] transition-colors">
              Home
            </Link>
            <span aria-hidden="true" className="mx-2">
              /
            </span>
            <span className="text-[#484F39]">{content.eyebrow}</span>
          </nav>

          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-3">
            {content.eyebrow}
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl lg:text-[3.4rem] text-[#2B2C2A] tracking-tight leading-[1.08] font-bold max-w-4xl">
            {content.h1}
          </h1>

          <p className="text-sm sm:text-base text-[#2B2C2A]/75 leading-relaxed max-w-3xl mt-5">
            {content.intro}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-8">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-[#484F39] hover:bg-[#C75A28] text-white text-xs uppercase tracking-widest font-bold px-6 sm:px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg"
            >
              WhatsApp for Wholesale Rates
            </a>
            <Link
              href="/products/sofa"
              className="inline-block border border-[#2B2C2A]/25 hover:border-[#484F39] hover:bg-white text-[#2B2C2A] text-xs uppercase tracking-widest font-bold px-6 sm:px-8 py-3.5 rounded-full transition-all"
            >
              View Sofa Fabric
            </Link>
          </div>

          <ul className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mt-10">
            {content.facts.map((fact) => (
              <li
                key={fact}
                className="bg-white rounded-2xl border border-[#C7B89A]/30 px-4 py-4 text-xs sm:text-sm font-semibold text-[#2B2C2A] leading-snug"
              >
                {fact}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ABOUT / LOCAL CONTEXT */}
      <section className="px-4 sm:px-6 lg:px-12 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            B2B WHOLESALE SUPPLY
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight mb-4">
            {content.aboutTitle}
          </h2>

          {content.aboutParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed max-w-3xl mb-4"
            >
              {paragraph}
            </p>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-8">
            {content.aboutCards.map((card) => (
              <div
                key={card.title}
                className="bg-white rounded-2xl border border-[#C7B89A]/30 p-5 sm:p-6"
              >
                <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2">
                  {card.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {content.locationTitle && content.locationText && (
            <div className="mt-8 bg-[#292B27] text-[#F5F2EB] rounded-2xl p-6 sm:p-8 border border-[#3E4334]">
              <h3 className="font-serif text-xl sm:text-2xl text-[#D8C3A5] mb-2">
                {content.locationTitle}
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed text-[#F5F2EB]/85 max-w-3xl">
                {content.locationText}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* FABRIC RANGE */}
      <section className="px-4 sm:px-6 lg:px-12 py-14 sm:py-20 bg-white border-y border-[#C7B89A]/30">
        <div className="max-w-6xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            CATALOG AND SHADES
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight mb-4">
            {content.rangeTitle}
          </h2>

          {content.rangeParagraphs.map((paragraph) => (
            <p
              key={paragraph}
              className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed max-w-3xl mb-4"
            >
              {paragraph}
            </p>
          ))}

          <div className="flex flex-wrap gap-3 mt-6">
            <Link
              href="/products/sofa/mosha-velvet"
              className="inline-block bg-[#484F39] hover:bg-[#C75A28] text-white text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full transition-all"
            >
              Mosha Velvet Details
            </Link>
            <Link
              href="/digital-catalog/105"
              className="inline-block border border-[#2B2C2A]/25 hover:border-[#484F39] hover:bg-[#F5F2EB] text-[#2B2C2A] text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full transition-all"
            >
              View CAT 105 Shades
            </Link>
            <Link
              href="/products/curtains"
              className="inline-block border border-[#2B2C2A]/25 hover:border-[#484F39] hover:bg-[#F5F2EB] text-[#2B2C2A] text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full transition-all"
            >
              Curtain Fabric
            </Link>
          </div>
        </div>
      </section>

      {/* HOW TO ORDER */}
      <section className="px-4 sm:px-6 lg:px-12 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            ORDER PROCESS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-[#2B2C2A] tracking-tight leading-tight mb-8">
            {content.orderTitle}
          </h2>

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {content.orderSteps.map((step, index) => (
              <li
                key={step.title}
                className="bg-white rounded-2xl border border-[#C7B89A]/30 p-5 sm:p-6"
              >
                <span className="text-[10px] font-mono font-bold text-[#484F39] uppercase tracking-wider block mb-2">
                  0{index + 1}
                </span>
                <h3 className="font-serif text-lg sm:text-xl text-[#2B2C2A] mb-2">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  {step.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-4 sm:px-6 lg:px-12 py-14 sm:py-20 bg-white border-y border-[#C7B89A]/30">
        <div className="max-w-3xl mx-auto">
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
            QUESTIONS AND ANSWERS
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-6">
            {content.faqTitle}
          </h2>

          <div className="space-y-5">
            {content.faqs.map((faq) => (
              <div
                key={faq.question}
                className="border-b border-[#C7B89A]/30 pb-5 last:border-b-0 last:pb-0"
              >
                <h3 className="text-sm sm:text-base font-bold text-[#2B2C2A] mb-1.5">
                  {faq.question}
                </h3>
                <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* RELATED LINKS + CTA */}
      <section className="px-4 sm:px-6 lg:px-12 py-14 sm:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          <div>
            <h2 className="font-serif text-2xl text-[#2B2C2A] mb-4">
              Explore More from ROMO Furnishers
            </h2>
            <ul className="flex flex-wrap gap-2.5">
              {content.relatedLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-block bg-white border border-[#C7B89A]/40 hover:border-[#484F39] text-[#2B2C2A] text-xs font-semibold px-4 py-2 rounded-full transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[#292B27] text-[#F5F2EB] rounded-2xl p-6 sm:p-8 border border-[#3E4334]">
            <h2 className="font-serif text-2xl text-[#D8C3A5] mb-2">
              {content.ctaTitle}
            </h2>
            <p className="text-xs sm:text-sm leading-relaxed text-[#F5F2EB]/85 mb-5">
              {content.ctaText}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block bg-[#C75A28] hover:bg-[#b04f22] text-white text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full transition-all"
              >
                Message 0313 5288233
              </a>
              <Link
                href="/contact"
                className="inline-block border border-white/30 hover:border-white hover:bg-white/10 text-[#F5F2EB] text-xs uppercase tracking-widest font-bold px-6 py-3 rounded-full transition-all"
              >
                Contact Page
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
