
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";

/* ============================================================
   SETTINGS
   ============================================================ */

const CLIENT_PROJECTS = [
  { id: 1, name: "Silaj", image: "/projects/project1.webp" },
  { id: 2, name: "Sheikh Jee", image: "/projects/project2.webp" },
  { id: 3, name: "Classic Interior", image: "/projects/project3.webp" },
  { id: 4, name: "Nevi Home", image: "/projects/project4.webp" },
  { id: 5, name: "Mr. Barry", image: "/projects/project5.webp" },
  { id: 6, name: "Bilal Interior", image: "/projects/project6.webp" },
];

export default function ColorVibrancy() {
  return (
    <section className="w-full bg-[#2E3525] border-y border-white/10 select-none">
      <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-6 lg:gap-12 px-5 sm:px-10 py-7 lg:py-14">

        {/* LEFT: text */}
        <div className="lg:col-span-6 text-center lg:text-left">
          <span className="inline-block text-[10px] sm:text-[11px] font-bold tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#DDB978] mb-2 lg:mb-3">
            TRUSTED BUSINESS RELATIONSHIPS
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl xl:text-5xl font-medium leading-[1.12] text-[#F5F2EB] mb-3 lg:mb-4">
            Trusted Wholesale Fabric Supplier for Furnishing Businesses.
          </h2>

          <p className="text-xs sm:text-base leading-relaxed text-[#F5F2EB]/75 max-w-xl mx-auto lg:mx-0 mb-4 lg:mb-6">
            ROMO Furnishers supplies sofa fabric, curtain fabric and upholstery fabric to showrooms, interior designers and furnishing businesses all over Pakistan.
          </p>

          <Link
            href="/about"
            className="group inline-flex items-center justify-center gap-1.5 sm:gap-2 border-b border-[#DDB978] pb-1 text-[10px] sm:text-sm font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#DDB978] transition-colors duration-300 hover:text-[#F5F2EB] hover:border-[#F5F2EB]"
          >
            <span>Discover Our Story</span>
            <span
              className="text-xs sm:text-base transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden="true"
            >
              →
            </span>
          </Link>
        </div>

        {/* RIGHT: logo tiles */}
        <div className="lg:col-span-6 mt-2 lg:mt-0">
          <div className="grid grid-cols-3 gap-3 sm:gap-5 max-w-[420px] lg:max-w-[560px] mx-auto lg:ml-auto lg:mr-0 pb-2 lg:pb-8">
            {CLIENT_PROJECTS.map((project, idx) => (
              <div
                key={project.id}
                title={project.name}
                className={`mx-auto w-full max-w-[100px] sm:max-w-[130px] lg:max-w-none aspect-square rounded-xl sm:rounded-2xl bg-[#F2E5CE] p-[2px] sm:p-1 shadow-lg shadow-black/30 ${
                  idx % 3 === 1
                    ? "translate-y-2 lg:translate-y-8"
                    : "-translate-y-1 lg:translate-y-0"
                }`}
              >
                <div className="relative w-full h-full rounded-[10px] sm:rounded-[13px] overflow-hidden bg-white">
                  <Image
                    src={project.image}
                    alt={project.name}
                    fill
                    sizes="(max-width: 640px) 100px, (max-width: 1024px) 130px, 170px"
                    className="object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
