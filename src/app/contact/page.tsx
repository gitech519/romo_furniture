
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const FABRIC_OPTIONS = [
  "Mosha Velvet (CAT No. 105, 220 GSM)",
  "Double Mosha Velvet",
  "Sheer",
  "Chenille",
  "Georgette",
  "Jute",
  "Organza",
  "Self Textured Velvet",
  "Suede",
  "Special Collection",
  "Other / General Wholesale Inquiry",
];

const DEFAULT_FABRIC = FABRIC_OPTIONS[0];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    city: "",
    fabricType: DEFAULT_FABRIC,
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState("");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const textMessage =
      `*New Inquiry via Website*\n\n` +
      `*Name / Studio:* ${formData.name}\n` +
      `*Phone:* ${formData.phone}\n` +
      `*City:* ${formData.city}\n` +
      `*Fabric:* ${formData.fabricType}\n` +
      `*Message:* ${formData.message || "No additional message"}`;

    const encodedMessage = encodeURIComponent(textMessage);
    const whatsappUrl = `https://wa.me/923135288233?text=${encodedMessage}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setLastWhatsAppUrl(whatsappUrl);
    setSubmitted(true);
    setFormData({
      name: "",
      phone: "",
      city: "",
      fabricType: DEFAULT_FABRIC,
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-[#F5F2EB] text-[#2B2C2A] flex flex-col justify-between select-none">
      <div>
        <Navbar />

        <main className="bg-[#F5F2EB] text-[#2B2C2A] overflow-x-hidden">
          {/* MAIN CONTACT SECTION */}
          <section
            aria-label="Contact ROMO and request a quote"
            className="py-10 lg:py-16 px-4 sm:px-6 lg:px-12 relative"
          >
            {/* Background Watermark */}
            <div
              aria-hidden="true"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none select-none z-0 overflow-hidden w-full max-w-4xl text-center px-4"
            >
              <span className="font-serif text-[10vw] sm:text-[10vw] font-bold text-[#2B2C2A]/[0.03] tracking-widest uppercase block whitespace-nowrap">
                ROMO
              </span>
            </div>

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start relative z-10">
              {/* LEFT COLUMN: CONTACT DETAILS */}
              <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                <div className="space-y-2">
                  <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] font-bold text-[#C75A28] block">
                    CONTACT & QUOTES
                  </span>

                  <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-[#2B2C2A] tracking-tight leading-[1.08] font-bold">
                    Get Fabric Rates
                  </h1>

                  <p className="text-xs sm:text-sm text-[#2B2C2A]/75 font-sans leading-relaxed max-w-md pt-1">
                    WhatsApp us for wholesale sofa fabric, curtain fabric and upholstery fabric rates. Showrooms in Lahore and Karachi. Supply all over Pakistan.
                  </p>
                </div>

                {/* CONTACT INFORMATION */}
                <div className="space-y-5 pt-1">
                  <div className="space-y-1">
                    <h2 className="text-[10px] uppercase tracking-wider font-bold text-[#484F39]">
                      WhatsApp & Call
                    </h2>
                    <a
                      href="https://wa.me/923135288233"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-sans text-2xl sm:text-3xl font-normal text-[#2B2C2A] hover:text-[#C75A28] transition-colors block tracking-wide focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                    >
                      0313 5288233
                    </a>
                    <p className="text-xs text-[#2B2C2A]/70">Fastest way to get rates, stock and catalog details.</p>
                  </div>

                  <div className="space-y-1">
                    <h2 className="text-[10px] uppercase tracking-wider font-bold text-[#484F39]">
                      Email
                    </h2>
                    <a
                      href="mailto:info@romofurnishers.com"
                      className="font-sans text-xs sm:text-sm text-[#2B2C2A] hover:text-[#C75A28] transition-colors font-medium underline underline-offset-4 break-all focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                    >
                      info@romofurnishers.com
                    </a>
                  </div>

                  <div className="space-y-3 font-sans border-t border-[#C7B89A]/30 pt-4">
                    <h2 className="text-[10px] uppercase tracking-wider font-bold text-[#484F39]">
                      Showrooms
                    </h2>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#2B2C2A]">Lahore</h3>
                      <p className="font-sans text-xs leading-relaxed text-[#2B2C2A]/75">
                        143 main Ferozpur road Opp Wapda Hospital Lahore
                      </p>
                    </div>
                    <div>
                      <h3 className="font-serif text-xl font-bold text-[#C75A28]">Karachi</h3>
                      <p className="font-sans text-xs leading-relaxed text-[#2B2C2A]/75">
                        Shop No. 01, Plot No. SA-83, Karachi Administration Employees Co-operative Housing Society, Block-7, Karachi, Pakistan
                      </p>
                    </div>
                    <p className="text-xs text-[#2B2C2A]/70">Showrooms in Lahore & Karachi. Supply all over Pakistan.</p>
                  </div>

                  {/* Social Media */}
                  <div className="pt-1 space-y-2">
                    <h2 className="text-[10px] uppercase tracking-wider font-bold text-[#484F39]">
                      Follow Our Channels
                    </h2>

                    <div className="flex items-center gap-3">
                      {/* WhatsApp */}
                      <a
                        href="https://wa.me/923135288233"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="WhatsApp"
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] hover:bg-[#484F39] hover:border-[#484F39] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                      >
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.198-.198.347-.764.966-.937 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                        </svg>
                      </a>

                      {/* Instagram */}
                      <a
                        href="https://www.instagram.com/romofurnishers"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Instagram"
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] hover:bg-[#484F39] hover:border-[#484F39] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                      >
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                        </svg>
                      </a>

                      {/* TikTok */}
                      <a
                        href="https://www.tiktok.com/@romo.furnishers"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="TikTok"
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] hover:bg-[#484F39] hover:border-[#484F39] hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                      >
                        <svg
                          aria-hidden="true"
                          focusable="false"
                          className="w-5 h-5"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 003 15.68 6.34 6.34 0 009.34 22a6.33 6.33 0 006.33-6.32V8.92a8.28 8.28 0 005.17 1.83V7.27a4.83 4.83 0 01-1.25-.58z" />
                        </svg>
                      </a>
                    </div>
                  </div>

                  {/* WhatsApp CTA */}
                  <div className="pt-2">
                    <a
                      href="https://wa.me/923135288233?text=Hi%20ROMO,%20I%20would%20like%20to%20inquire%20about%20fabric%20meterage%20and%20swatches"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block bg-[#484F39] hover:bg-[#C75A28] text-white text-xs uppercase tracking-widest font-bold px-6 sm:px-8 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg text-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                    >
                      WHATSAPP US NOW
                    </a>
                  </div>
                </div>
              </div>

              {/* RIGHT COLUMN: FORM */}
              <div className="lg:col-span-6 flex justify-center w-full order-1 lg:order-2">
                <div className="w-full max-w-lg bg-white rounded-3xl p-5 sm:p-9 shadow-md space-y-6">
                  <div>
                    <h2
                      id="quote-heading"
                      className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] font-bold"
                    >
                      Request a Quote
                    </h2>

                    <p className="text-xs text-[#2B2C2A]/70 font-sans mt-0.5">
                      Share your fabric, quantity and city. We’ll reply with the latest rate and stock.
                    </p>
                  </div>

                  {/* Confirmation Feedback */}
                  {submitted && (
                    <div
                      role="status"
                      aria-live="polite"
                      aria-atomic="true"
                      className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-sans flex items-start gap-2.5"
                    >
                      <span
                        aria-hidden="true"
                        className="text-emerald-600 font-bold text-base"
                      >
                        ✓
                      </span>

                      <div className="leading-relaxed space-y-1.5">
                        <p>
                          <strong>
                            Thank you! Your inquiry message is ready in
                            WhatsApp.
                          </strong>{" "}
                          Please review it in WhatsApp and press the Send
                          button so it reaches our team. Your message is not
                          sent until you press Send in WhatsApp.
                        </p>

                        {lastWhatsAppUrl && (
                          <p>
                            <a
                              href={lastWhatsAppUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-bold underline underline-offset-2 hover:text-emerald-950"
                            >
                              WhatsApp did not open? Tap here to open the chat again
                            </a>
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  <form
                    onSubmit={handleSubmit}
                    aria-labelledby="quote-heading"
                    className="space-y-4"
                  >
                    {/* Name */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-name"
                        className="block text-[9px] uppercase tracking-wider font-bold text-[#2B2C2A]/70 font-sans"
                      >
                        NAME / STUDIO
                      </label>

                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        placeholder="Your name or studio..."
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-[#F5F2EB]/60 rounded-xl px-3.5 py-2.5 text-xs text-[#2B2C2A] placeholder:text-[#686860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#484F39] focus:bg-white transition-all font-sans"
                      />
                    </div>

                    {/* Phone */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-phone"
                        className="block text-[9px] uppercase tracking-wider font-bold text-[#2B2C2A]/70 font-sans"
                      >
                        PHONE / WHATSAPP
                      </label>

                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        placeholder="0313 5288233"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-[#F5F2EB]/60 rounded-xl px-3.5 py-2.5 text-xs text-[#2B2C2A] placeholder:text-[#686860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#484F39] focus:bg-white transition-all font-sans"
                      />
                    </div>

                    {/* City */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-city"
                        className="block text-[9px] uppercase tracking-wider font-bold text-[#2B2C2A]/70 font-sans"
                      >
                        CITY
                      </label>

                      <input
                        id="contact-city"
                        name="city"
                        type="text"
                        autoComplete="address-level2"
                        required
                        placeholder="Lahore, Karachi, Islamabad..."
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full bg-[#F5F2EB]/60 rounded-xl px-3.5 py-2.5 text-xs text-[#2B2C2A] placeholder:text-[#686860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#484F39] focus:bg-white transition-all font-sans"
                      />
                    </div>

                    {/* Fabric Dropdown */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-fabric"
                        className="block text-[9px] uppercase tracking-wider font-bold text-[#2B2C2A]/70 font-sans"
                      >
                        FABRIC INTEREST
                      </label>

                      <select
                        id="contact-fabric"
                        name="fabricType"
                        value={formData.fabricType}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            fabricType: e.target.value,
                          })
                        }
                        className="w-full bg-[#F5F2EB]/60 rounded-xl px-3.5 py-2.5 text-xs text-[#2B2C2A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#484F39] focus:bg-white transition-all font-sans cursor-pointer"
                      >
                        {FABRIC_OPTIONS.map((fabric) => (
                          <option key={fabric} value={fabric}>
                            {fabric}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Message */}
                    <div className="space-y-1">
                      <label
                        htmlFor="contact-message"
                        className="block text-[9px] uppercase tracking-wider font-bold text-[#2B2C2A]/70 font-sans"
                      >
                        MESSAGE & METERAGE
                      </label>

                      <textarea
                        id="contact-message"
                        name="message"
                        rows={3}
                        placeholder="Tell us your required meterage or project timeline..."
                        value={formData.message}
                        onChange={(e) =>
                          setFormData({ ...formData, message: e.target.value })
                        }
                        className="w-full bg-[#F5F2EB]/60 rounded-xl p-3 text-xs text-[#2B2C2A] placeholder:text-[#686860] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#484F39] focus:bg-white transition-all font-sans"
                      />
                    </div>

                    {/* Submit Button */}
                    <button
                      type="submit"
                      className="w-full bg-[#2B2C2A] hover:bg-[#C75A28] text-white text-xs uppercase tracking-widest font-bold py-3.5 rounded-xl transition-all shadow-sm hover:shadow cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C75A28]"
                    >
                      SEND QUERY ON WHATSAPP
                    </button>

                    <p className="text-[11px] text-[#2B2C2A]/60 font-sans leading-relaxed text-center">
                      By sending this query you agree to our{" "}
                      <Link
                        href="/privacy-policy"
                        className="underline underline-offset-2 hover:text-[#C75A28] transition-colors"
                      >
                        Privacy Policy
                      </Link>
                      .
                    </p>
                  </form>
                </div>
              </div>
            </div>
          </section>

          {/* BOTTOM: TRADE ADVANTAGES */}
          <section
            aria-labelledby="trade-advantages-heading"
            className="py-14 bg-white px-4 sm:px-6 lg:px-12 border-t border-[#C7B89A]/30"
          >
            <h2 id="trade-advantages-heading" className="sr-only">
              ROMO Trade Advantages
            </h2>

            <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="space-y-2 pl-4 border-l-2 border-[#484F39]">
                <span className="text-[10px] font-mono font-bold text-[#484F39] uppercase tracking-wider block">
                  01 · SAMPLE BOOKS
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2B2C2A]">
                  Fabric Swatches
                </h3>
                <p className="text-xs text-[#2B2C2A]/75 font-sans leading-relaxed">
                  See shades and fabric feel before bulk order. Ask for catalog and swatch details on WhatsApp.
                </p>
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-[#484F39]">
                <span className="text-[10px] font-mono font-bold text-[#484F39] uppercase tracking-wider block">
                  02 · READY STOCK
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2B2C2A]">
                  All Fabrics Available
                </h3>
                <p className="text-xs text-[#2B2C2A]/75 font-sans leading-relaxed">
                  Sofa fabric, curtain fabric and upholstery fabric available for B2B orders.
                </p>
              </div>

              <div className="space-y-2 pl-4 border-l-2 border-[#C75A28]">
                <span className="text-[10px] font-mono font-bold text-[#C75A28] uppercase tracking-wider block">
                  03 · PAKISTAN SUPPLY
                </span>
                <h3 className="font-serif text-lg font-bold text-[#2B2C2A]">
                  Lahore & Karachi Showrooms
                </h3>
                <p className="text-xs text-[#2B2C2A]/75 font-sans leading-relaxed">
                  Visit our showrooms in Lahore and Karachi. We supply all over Pakistan.
                </p>
              </div>
            </div>
          </section>

          {/* SEO CONTENT: WHOLESALE FABRIC ORDER GUIDE */}
          <section
            aria-labelledby="contact-order-guide-heading"
            className="py-12 sm:py-16 bg-[#F5F2EB] px-4 sm:px-6 lg:px-12 border-t border-[#C7B89A]/30 font-sans"
          >
            <div className="max-w-3xl mx-auto">
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.25em] text-[#C75A28] font-bold block mb-2">
                QUICK ORDER GUIDE
              </span>

              <h2
                id="contact-order-guide-heading"
                className="font-serif text-2xl sm:text-3xl text-[#2B2C2A] tracking-tight leading-tight mb-4"
              >
                Order Wholesale Sofa, Curtain and Upholstery Fabric
              </h2>

              <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-4">
                ROMO Furnishers supplies sofa fabric, curtain fabric, upholstery fabric and cushion fabric for furniture makers, upholstery workshops, curtain makers and fabric dealers. All furnishing fabrics are available.
              </p>

              <p className="text-xs sm:text-sm text-[#2B2C2A]/75 leading-relaxed mb-6">
                For rates and stock, WhatsApp your fabric name, shade, quantity and city at 0313 5288233. Showrooms in Lahore and Karachi. Supply all over Pakistan.
              </p>

              <div className="flex flex-wrap gap-3">
                <Link href="/digital-catalog" className="underline underline-offset-2 text-xs sm:text-sm text-[#484F39] hover:text-[#C75A28] transition-colors">
                  Browse Digital Catalog
                </Link>
                <Link href="/products/sofa" className="underline underline-offset-2 text-xs sm:text-sm text-[#484F39] hover:text-[#C75A28] transition-colors">
                  Sofa Fabrics
                </Link>
                <Link href="/products/curtains" className="underline underline-offset-2 text-xs sm:text-sm text-[#484F39] hover:text-[#C75A28] transition-colors">
                  Curtain Fabrics
                </Link>
              </div>
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}
