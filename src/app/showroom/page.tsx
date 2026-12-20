"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const SHOWROOM_SLIDES = [
  {
    id: 1,
    tag: "THE FABRIC WALL",
    title: "Over 200+ running rolls displayed in true daylight.",
    image: "/showroom/warehouse/showroom1.webp",
  },
  {
    id: 2,
    tag: "THE SEATING BAY",
    title: "Double Mosha Velvet & Bouclé upholstered silhouettes.",
    image: "/showroom/warehouse/showroom2.webp",
  },
  {
    id: 3,
    tag: "DRAPERY DROP GALLERY",
    title: "300cm extra-width ceiling drops hanging live.",
    image: "/showroom/warehouse/showroom3.webp",
  },
  {
    id: 4,
    tag: "SWATCH ATELIER",
    title: "Physical hardbound books, color swatches, and GSM lab scales.",
    image: "/showroom/warehouse/showroom4.webp",
  },
  {
    id: 5,
    tag: "WAREHOUSE VAULT",
    title: "Uncut roll inspection ready for continuous dispatch.",
    image: "/showroom/warehouse/showroom5.webp",
  },
];

export default function ShowroomPage() {
  const [activeSlide, setActiveSlide] = useState<number | null>(null);
  const [isVideoEnded, setIsVideoEnded] = useState(false);

  const selectVideo = () => {
    setActiveSlide(null);
    setIsVideoEnded(false);
  };

  const replayVideo = (videoId: string) => {
    const videoEl = document.getElementById(videoId) as HTMLVideoElement | null;

    if (videoEl) {
      videoEl.currentTime = 0;
      void videoEl.play().catch(() => {
        setIsVideoEnded(false);
      });
      setIsVideoEnded(false);
    }
  };

  return (
    <>
      <Navbar />

      <main
        className="overflow-hidden bg-[#F5F2EB] text-[#2B2C2A] select-none"
        aria-label="ROMO Furnishers showroom"
      >
        <style jsx global>{`
          @keyframes subtlePulse {
            0%, 100% {
              opacity: 0.95;
              transform: scale(1);
            }
            50% {
              opacity: 1;
              transform: scale(1.02);
            }
          }

          .animate-logo-pulse {
            animation: subtlePulse 6s ease-in-out infinite;
          }

          @media (prefers-reduced-motion: reduce) {
            .animate-logo-pulse {
              animation: none;
            }
          }
        `}</style>

        {/* 1. HERO */}
        <section
          className="relative overflow-hidden border-b border-[#C7B89A]/30 bg-[#F5F2EB] px-6 pt-16 pb-16 text-center lg:pt-24 lg:pb-24"
          aria-labelledby="showroom-title"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 flex select-none items-center justify-center translate-y-6 px-4 opacity-15"
          >
            <span className="whitespace-nowrap font-serif text-[35vw] font-black leading-none tracking-tighter text-[#484F39] uppercase sm:text-[500px] lg:text-[320px]">
              ROMO
            </span>
          </div>

          <div className="relative z-10 mx-auto max-w-4xl space-y-6">
            <span className="block text-[10px] font-bold tracking-[0.3em] text-[#484F39] uppercase">
              VISIT · LAHORE & KARACHI HUBS
            </span>

            <div className="space-y-1">
              <h1
                id="showroom-title"
                className="animate-logo-pulse font-serif text-5xl leading-none font-bold tracking-tight text-[#2B2C2A] uppercase sm:text-7xl lg:text-[100px]"
              >
                The ROMO Flagship.
              </h1>

              <span className="block pt-2 font-sans text-xs font-semibold tracking-[0.4em] text-[#484F39] uppercase sm:text-sm">
                E X P E R I E N C E • H U B S
              </span>
            </div>

            <p className="mx-auto max-w-2xl pt-2 font-sans text-xs leading-relaxed font-light text-[#2B2C2A]/80 sm:text-base">
              A fabric is a multi decade decision. Don’t make it from a phone
              screen. Walk our floor run your hand along a double mosha weave,
              lift a roll of textured bouclé. Inspect swatches under calibrated
              daylight. Talk to textile engineers who supply hundreds of
              showrooms across Pakistan.
            </p>
          </div>
        </section>

        {/* 2. INTERACTIVE SHOWROOM FLOOR */}
        <section
          className="bg-white px-4 py-12 sm:px-8 lg:px-12"
          aria-labelledby="gallery-heading"
        >
          <h2 id="gallery-heading" className="sr-only">
            Explore the ROMO showroom gallery
          </h2>

          <div className="mx-auto max-w-7xl">
            {/* MOBILE VIEW */}
            <div className="block space-y-4 lg:hidden">
              <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-neutral-900 shadow-xl">
                {activeSlide === null ? (
                  <>
                    <video
                      id="mobile-showroom-video"
                      aria-label="Silent video walkthrough of the ROMO Central Distribution Hub"
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      onEnded={() => setIsVideoEnded(true)}
                      onPlay={() => setIsVideoEnded(false)}
                      className="h-full w-full object-cover"
                    >
                      <source
                        src="/showroom/warehouse/showroom6.webm"
                        type="video/webm"
                      />
                      Your browser does not support the video tag.
                    </video>

                    {isVideoEnded && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-[2px] transition-all">
                        <button
                          type="button"
                          onClick={() => replayVideo("mobile-showroom-video")}
                          aria-label="Replay the silent showroom walkthrough video"
                          className="flex items-center gap-2 rounded-full border border-white/20 bg-[#484F39] px-5 py-2.5 text-xs font-bold tracking-widest text-white uppercase shadow-2xl transition-all hover:bg-[#C75A28] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#292B27] active:scale-95"
                        >
                          <span aria-hidden="true">↻</span>
                          <span>Replay Video</span>
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <img
                    src={SHOWROOM_SLIDES[activeSlide].image}
                    alt={SHOWROOM_SLIDES[activeSlide].title}
                    className="h-full w-full object-cover"
                  />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/80 to-transparent p-3 text-white">
                  <span className="block text-[8px] font-bold tracking-wider text-[#E6C687] uppercase">
                    {activeSlide === null
                      ? "LIVE WALKTHROUGH"
                      : SHOWROOM_SLIDES[activeSlide].tag}
                  </span>

                  <p className="line-clamp-1 font-serif text-xs font-medium">
                    {activeSlide === null
                      ? "Romo Central Distribution Hub"
                      : SHOWROOM_SLIDES[activeSlide].title}
                  </p>
                </div>
              </div>

              <div
                className="grid grid-cols-3 gap-2.5"
                aria-label="Showroom gallery selection"
              >
                <button
                  type="button"
                  onClick={selectVideo}
                  aria-label="View the silent showroom walkthrough video"
                  aria-pressed={activeSlide === null}
                  className={`relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl border-2 bg-neutral-900 text-white transition-all focus-visible:ring-2 focus-visible:ring-[#484F39] focus-visible:ring-offset-2 ${
                    activeSlide === null
                      ? "border-[#484F39]"
                      : "border-transparent opacity-60"
                  }`}
                >
                  <span className="text-[10px] font-bold text-[#E6C687]">
                    ▶ Video
                  </span>
                </button>

                {SHOWROOM_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${slide.tag}: ${slide.title}`}
                    aria-pressed={activeSlide === idx}
                    className={`relative aspect-[16/10] overflow-hidden rounded-xl border-2 transition-all focus-visible:ring-2 focus-visible:ring-[#484F39] focus-visible:ring-offset-2 ${
                      activeSlide === idx
                        ? "border-[#484F39]"
                        : "border-transparent opacity-60"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={`${slide.tag}: ${slide.title}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* DESKTOP VIEW */}
            <div className="hidden grid-cols-12 items-center gap-8 lg:grid">
              <div className="col-span-6 grid grid-cols-3 gap-3.5">
                <button
                  type="button"
                  onClick={selectVideo}
                  aria-label="View the silent showroom walkthrough video"
                  aria-pressed={activeSlide === null}
                  className={`relative flex aspect-[503/896] items-center justify-center overflow-hidden rounded-2xl border-2 bg-neutral-900 text-white shadow-md transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#484F39] focus-visible:ring-offset-2 ${
                    activeSlide === null
                      ? "scale-[1.02] border-[#484F39] ring-2 ring-[#484F39]/50"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <span className="block p-2 text-center text-xs font-bold tracking-wider text-[#E6C687] uppercase">
                    ▶ Video
                  </span>
                </button>

                {SHOWROOM_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setActiveSlide(idx)}
                    aria-label={`View ${slide.tag}: ${slide.title}`}
                    aria-pressed={activeSlide === idx}
                    className={`relative aspect-[503/896] overflow-hidden rounded-2xl border-2 shadow-md transition-all duration-300 focus-visible:ring-2 focus-visible:ring-[#484F39] focus-visible:ring-offset-2 ${
                      activeSlide === idx
                        ? "scale-[1.02] border-[#484F39] ring-2 ring-[#484F39]/50"
                        : "border-transparent opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={slide.image}
                      alt={`${slide.tag}: ${slide.title}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>

              <div className="relative col-span-6 mx-auto aspect-[503/896] max-h-[640px] w-full max-w-sm overflow-hidden rounded-3xl border border-white/15 bg-neutral-900 shadow-2xl">
                {activeSlide === null ? (
                  <>
                    <video
                      id="desktop-showroom-video"
                      aria-label="Silent video walkthrough of the ROMO Central Distribution Hub"
                      autoPlay
                      muted
                      playsInline
                      preload="auto"
                      onEnded={() => setIsVideoEnded(true)}
                      onPlay={() => setIsVideoEnded(false)}
                      className="h-full w-full object-cover"
                    >
                      <source
                        src="/showroom/warehouse/showroom6.webm"
                        type="video/webm"
                      />
                      Your browser does not support the video tag.
                    </video>

                    {isVideoEnded && (
                      <div className="absolute inset-0 z-20 flex items-center justify-center bg-black/50 backdrop-blur-[2px] transition-all">
                        <button
                          type="button"
                          onClick={() => replayVideo("desktop-showroom-video")}
                          aria-label="Replay the silent showroom walkthrough video"
                          className="flex items-center gap-2 rounded-full border border-white/20 bg-transparent px-6 py-3 text-xs font-bold tracking-widest text-white uppercase shadow-2xl transition-all hover:scale-105 hover:bg-[#484F39] focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#292B27]"
                        >
                          <span aria-hidden="true">↻</span>
                          <span>Replay Video</span>
                        </button>
                      </div>
                    )}
                  </>
                ) : (
                  <img
                    src={SHOWROOM_SLIDES[activeSlide].image}
                    alt={SHOWROOM_SLIDES[activeSlide].title}
                    className="h-full w-full object-cover transition-all duration-500 ease-out"
                  />
                )}

                <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/30 to-transparent p-4 text-white">
                  <span className="mb-0.5 block text-[9px] font-bold tracking-[0.2em] text-[#E6C687] uppercase">
                    {activeSlide === null
                      ? "LIVE WALKTHROUGH"
                      : SHOWROOM_SLIDES[activeSlide].tag}
                  </span>

                  <p className="line-clamp-1 font-serif text-sm leading-tight font-medium drop-shadow">
                    {activeSlide === null
                      ? "Romo Central Distribution Hub"
                      : SHOWROOM_SLIDES[activeSlide].title}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. THE STORY OF THE FLOOR */}
        <section
          className="border-b border-[#C7B89A]/30 bg-[#F5F2EB] px-6 py-20 lg:px-12 lg:py-28"
          aria-labelledby="floor-story-heading"
        >
          <div className="mx-auto max-w-7xl space-y-14">
            <div className="max-w-3xl space-y-3">
              <span className="block text-[15px] font-bold tracking-[0.25em] text-[#484F39] uppercase">
                B2B WHOLESALE SHOWROOM ARCHITECTURE
              </span>

              <h2
                id="floor-story-heading"
                className="font-serif text-3xl leading-tight tracking-tight text-[#2B2C2A] sm:text-5xl lg:text-6xl"
              >
                Designed as a working trade atelier{" "}
                <span className="font-normal text-[#484F39] italic">
                  engineered for B2B procurement.
                </span>
              </h2>

              <p className="pt-1 font-sans text-xs tracking-wide text-[#2B2C2A]/70 sm:text-sm">
                Direct mill supply for furniture makers, interior architects,
                and contract projects across Pakistan.
              </p>
            </div>

            <div className="relative mb-6">
              <div className="absolute inset-x-0 top-1/2 z-0 hidden h-[1.5px] -translate-y-1/2 bg-[#C7B89A]/40 md:block" />

              <div className="relative z-10 grid grid-cols-1 md:grid-cols-3">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="hidden items-center md:flex">
                    <span
                      aria-hidden="true"
                      className="inline-block h-4 w-4 rounded-full border-2 border-[#F5F2EB] bg-[#C75A28] shadow-md ring-2 ring-[#C75A28]/20"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3 lg:gap-14">
              <div className="space-y-3">
                <span className="block font-mono text-[15px] font-bold tracking-wider text-[#484F39] uppercase">
                  01 · TRADE SPECIFICATION
                </span>

                <p className="font-sans text-xs leading-relaxed text-[#2B2C2A]/80 sm:text-sm">
                  Bring your commercial schedules, project yardages, and room
                  mood boards. We cross-reference rub counts, Martindale
                  durability, and fire retardant contract requirements tailored
                  for bulk furniture manufacturing.
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-[15px] font-bold tracking-wider text-[#484F39] uppercase">
                  02 · LIVE ROLL INSPECTION
                </span>

                <p className="font-sans text-xs leading-relaxed text-[#2B2C2A]/80 sm:text-sm">
                  Every running volume is physically stocked on the floor 101
                  Mosha Velvet, 201 Double Mosha, Boucle, and Drapery Sheers.
                  Inspect full 50 meter rolls under 5000K calibrated daylight
                  to verify continuous dye-lots.
                </p>
              </div>

              <div className="space-y-3">
                <span className="block font-mono text-[15px] font-bold tracking-wider text-[#484F39] uppercase">
                  03 · DIRECT B2B PRICING & LOGISTICS
                </span>

                <p className="font-sans text-xs leading-relaxed text-[#2B2C2A]/80 sm:text-sm">
                  Direct consultation with senior mill partners. Benefit from
                  verified wholesale tier pricing, on-the-spot physical
                  swatches, continuous roll reserves, and immediate freight
                  dispatch from our central warehouse.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4. ADDRESSES & TIMINGS */}
        <section
          className="border-y border-[#3E4334] bg-[#292B27] px-6 py-20 text-[#F5F2EB] lg:px-12 lg:py-24"
          aria-labelledby="locations-heading"
        >
          <h2 id="locations-heading" className="sr-only">
            ROMO showroom locations, opening hours and contact information
          </h2>

          <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 md:grid-cols-3 lg:gap-16">
            {/* ADDRESSES */}
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/40 bg-[#484F39]/30 text-[#D8C3A5] shadow-md"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                    />
                  </svg>
                </div>

                <div>
                  <span className="block text-[15px] font-bold tracking-[0.2em] text-[#D8C3A5] uppercase">
                    ADDRESSES
                  </span>
                  <span className="font-mono text-[11px] tracking-wider text-[#F5F2EB]/75 uppercase">
                    CENTRAL HUBS
                  </span>
                </div>
              </div>

              <div className="space-y-5 pt-1">
                <div>
                  <h3 className="font-serif text-3xl font-bold tracking-tight text-[#F5F2EB]">
                    Lahore
                  </h3>

                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#D8C3A5] sm:text-sm">
                    Full fabric rolls & swatch archive available. Walk-ins &
                    trade consultations welcome.
                  </p>

                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm">
                    143 Main Ferozpur Road, Opposite WAPDA Hospital, Lahore,
                    Pakistan
                  </p>
                </div>

                <div className="border-t border-[#484F39]/60 pt-4">
                  <h3 className="font-serif text-3xl font-bold tracking-tight text-[#D8C3A5]">
                    Karachi
                  </h3>

                  <p className="mt-1 font-sans text-xs leading-relaxed text-[#D8C3A5] sm:text-sm">
                    Commercial distribution & live fabric inspection desk open
                    for bulk orders.
                  </p>

                  <p className="mt-2 font-sans text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm">
                    Shop No. 01, Plot No. SA-83, Karachi Administration
                    Employees Co-operative Housing Society, Block-7, Karachi,
                    Pakistan
                  </p>
                </div>
              </div>
            </div>

            {/* HOURS */}
            <div className="space-y-6 md:border-l md:border-[#484F39]/50 md:pl-10 lg:pl-14">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/40 bg-[#484F39]/30 text-[#D8C3A5] shadow-md"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>

                <div>
                  <span className="block text-[15px] font-bold tracking-[0.2em] text-[#D8C3A5] uppercase">
                    HOURS
                  </span>
                  <span className="font-mono text-[11px] tracking-wider text-[#F5F2EB]/75 uppercase">
                    TRADE DESK
                  </span>
                </div>
              </div>

              <div className="space-y-2 pt-1">
                <h3 className="font-serif text-4xl font-bold tracking-tight text-[#D8C3A5] sm:text-5xl">
                  24 / 7
                </h3>

                <h4 className="font-sans text-sm font-bold tracking-wide text-[#F5F2EB] uppercase sm:text-base">
                  Always Available For B2B Support
                </h4>

                <p className="pt-1 font-sans text-xs leading-relaxed text-[#F5F2EB]/85 sm:text-sm">
                  Direct roll dispatches, continuous wholesale bookings, and
                  private showroom viewings open round the clock.
                </p>
              </div>
            </div>

            {/* REACH US */}
            <div className="space-y-6 md:border-l md:border-[#484F39]/50 md:pl-10 lg:pl-14">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#D8C3A5]/50 bg-[#484F39]/30 text-[#D8C3A5] shadow-md"
                >
                  <svg
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                    />
                  </svg>
                </div>

                <div>
                  <span className="block text-[15px] font-bold tracking-[0.2em] text-[#D8C3A5] uppercase">
                    REACH US
                  </span>
                  <span className="font-mono text-[11px] tracking-wider text-[#F5F2EB]/75 uppercase">
                    COMMERCIAL LINE
                  </span>
                </div>
              </div>

              <div className="space-y-4 pt-1">
                <div>
                  <span className="mb-1 block font-mono text-[11px] font-bold tracking-wider text-[#D8C3A5] uppercase">
                    WHATSAPP DIRECT
                  </span>

                  <a
                    href="https://wa.me/923135288233"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Contact ROMO on WhatsApp at 0313 5288233"
                    className="block font-serif text-2xl font-bold text-[#F5F2EB] transition-colors hover:text-[#D8C3A5] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
                  >
                    0313 5288233
                  </a>
                </div>

                <div>
                  <span className="mb-1 block font-mono text-[11px] font-bold tracking-wider text-[#D8C3A5] uppercase">
                    OFFICIAL MAIL
                  </span>

                  <a
                    href="mailto:info@romofurnishers.com"
                    className="block font-sans text-sm font-medium text-[#F5F2EB] transition-colors hover:text-[#D8C3A5] focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5] sm:text-base"
                  >
                    info@romofurnishers.com
                  </a>
                </div>

                {/* SOCIAL ICONS */}
                <div className="flex items-center gap-3 pt-2">
                  <a
                    href="https://wa.me/923135288233"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="ROMO on WhatsApp"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/40 text-[#D8C3A5] shadow-md transition-all duration-300 hover:border-[#D8C3A5] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
                  >
                    <svg
                      className="h-5 w-7"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.198-.198.347-.764.966-.937 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.096 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.instagram.com/romofurnishers/"
                    aria-label="ROMO on Instagram"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/40 text-[#D8C3A5] shadow-md transition-all duration-300 hover:border-[#D8C3A5] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </a>

                  <a
                    href="https://www.tiktok.com/@romo.furnishers"
                    aria-label="ROMO on TikTok"
                    className="flex h-11 w-11 items-center justify-center rounded-full border border-[#D8C3A5]/40 text-[#D8C3A5] shadow-md transition-all duration-300 hover:border-[#D8C3A5] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8C3A5]"
                  >
                    <svg
                      className="h-5 w-5"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      focusable="false"
                    >
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 003 15.68 6.34 6.34 0 009.34 22a6.33 6.33 0 006.33-6.32V8.92a8.28 8.28 0 005.17 1.83V7.27a4.83 4.83 0 01-1.25-.58z" />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. WHAT YOU'LL SEE */}
        <section
          className="border-b border-[#C7B89A]/30 bg-white px-6 py-16 lg:px-12 lg:py-24"
          aria-labelledby="what-youll-see-heading"
        >
          <div className="mx-auto max-w-7xl space-y-12">
            <div className="max-w-3xl space-y-2">
              <span className="block text-[15px] font-bold tracking-[0.25em] text-[#484F39] uppercase">
                B2B WHOLESALE
              </span>

              <h2
                id="what-youll-see-heading"
                className="font-serif text-3xl leading-tight tracking-tight text-[#2B2C2A] sm:text-5xl lg:text-6xl"
              >
                What you will see in our showroom
              </h2>

              <p className="pt-1 font-sans text-sm text-[#2B2C2A]/75 sm:text-base">
                Bring photos of your room and sofa size our experts will help
                you pick the exact matching fabric.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
              <div className="space-y-2 border-l-2 border-[#484F39] pl-4">
                <span className="block font-mono text-xs font-bold tracking-wider text-[#484F39] uppercase">
                  01 · COLOR MATCH
                </span>

                <h3 className="font-serif text-xl font-bold text-[#2B2C2A] sm:text-2xl">
                  Room & Color Match
                </h3>

                <p className="font-sans text-sm leading-relaxed text-[#2B2C2A]/75">
                  Show us your wall paint or room photos, and we will pair the
                  best sofa and curtain weaves for your space.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#484F39] pl-4">
                <span className="block font-mono text-xs font-bold tracking-wider text-[#484F39] uppercase">
                  02 · SWATCH BOOKS
                </span>

                <h3 className="font-serif text-xl font-bold text-[#2B2C2A] sm:text-2xl">
                  Feel It In Person
                </h3>

                <p className="font-sans text-sm leading-relaxed text-[#2B2C2A]/75">
                  Never buy from a screen. Flip through our sample books and
                  feel the real weight, softness, and velvet quality.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#C75A28] pl-4">
                <span className="block font-mono text-xs font-bold tracking-wider text-[#484F39] uppercase">
                  03 · REAL STOCK
                </span>

                <h3 className="font-serif text-xl font-bold text-[#2B2C2A] sm:text-2xl">
                  2 Lac+ Meters Ready
                </h3>

                <p className="font-sans text-sm leading-relaxed text-[#2B2C2A]/75">
                  More than 200,000 meters available in our warehouse. Whatever
                  quantity you need is ready for fast dispatch.
                </p>
              </div>

              <div className="space-y-2 border-l-2 border-[#484F39] pl-4">
                <span className="block font-mono text-xs font-bold tracking-wider text-[#484F39] uppercase">
                  04 · DIRECT PRICE
                </span>

                <h3 className="font-serif text-xl font-bold text-[#2B2C2A] sm:text-2xl">
                  Factory Wholesale Rate
                </h3>

                <p className="font-sans text-sm leading-relaxed text-[#2B2C2A]/75">
                  No middleman margin. Enjoy direct factory pricing and receive
                  your itemized wholesale quote right away.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 6. THE INVITATION BANNER */}
        <section
          className="relative overflow-hidden border-t border-[#C7B89A]/30 bg-[#F5F2EB] px-6 py-12 text-center text-[#2B2C2A] lg:py-16"
          aria-labelledby="invitation-heading"
        >
          <div className="relative z-10 mx-auto max-w-4xl space-y-6">
            <span className="block text-[15px] font-bold tracking-[0.3em] text-[#484F39] uppercase">
              THE INVITATION
            </span>

            <h2
              id="invitation-heading"
              className="font-serif text-4xl leading-tight font-bold text-[#2B2C2A] sm:text-6xl lg:text-7xl"
            >
              Feel it before you order.
            </h2>

            <p className="mx-auto max-w-xl font-sans text-xs leading-relaxed font-light text-[#2B2C2A]/80 sm:text-base">
              Out-of-town visits, designer consultations, and private
              appointments are available on request. Walk-ins always welcome.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <a
                href="https://wa.me/923135288233?text=Hi%20ROMO,%20I%20would%20like%20to%20inquire%20about%20fabrics"
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-[#484F39] px-8 py-4 text-xs font-bold tracking-widest text-[#F5F2EB] uppercase shadow-xl transition-all hover:scale-105 hover:bg-[#C75A28] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#484F39]"
              >
                WHATSAPP US
              </a>

              <Link
                href="/contact"
                className="rounded-full border-2 border-[#2B2C2A] px-8 py-4 text-xs font-bold tracking-widest text-[#2B2C2A] uppercase transition-all hover:bg-[#2B2C2A] hover:text-[#F5F2EB] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#484F39]"
              >
                CONTACT US
              </Link>
            </div>

            <div className="flex items-center justify-center gap-4 pt-8">
              <a
                href="https://www.facebook.com/romofurnishers"
                aria-label="ROMO on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] shadow-sm transition-all duration-300 hover:border-[#484F39] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#484F39]"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
                </svg>
              </a>

              <a
                href="https://www.instagram.com/romofurnishers/"
                aria-label="ROMO on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] shadow-sm transition-all duration-300 hover:border-[#484F39] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#484F39]"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.tiktok.com/@romo.furnishers"
                aria-label="ROMO on TikTok"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-[#2B2C2A]/30 text-[#2B2C2A] shadow-sm transition-all duration-300 hover:border-[#484F39] hover:bg-[#484F39] hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#484F39]"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                  focusable="false"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-1-.05A6.33 6.33 0 003 15.68 6.34 6.34 0 009.34 22a6.33 6.33 0 006.33-6.32V8.92a8.28 8.28 0 005.17 1.83V7.27a4.83 4.83 0 01-1.25-.58z" />
                </svg>
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}