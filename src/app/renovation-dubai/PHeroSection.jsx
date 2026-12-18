"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

// Body.jsx can provide these IDs. Until then, use the existing site pages.
const destinations = {
  services: { id: "renovation-services", fallback: "/#features" },
  visit: { id: "renovation-site-visit", fallback: "/contact-us" },
  projects: { id: "renovation-projects", fallback: "/gallery" },
};

function SectionLink({ target, children, className }) {
  const { id, fallback } = destinations[target];

  function navigate(event) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const section = document.getElementById(id);
    if (!section) return;
    event.preventDefault();
    const navbar = document.querySelector('nav[aria-label="Primary navigation"]');
    const offset = navbar?.getBoundingClientRect().height || 84;
    window.scrollTo({
      top: window.scrollY + section.getBoundingClientRect().top - offset - 12,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
    if (!section.hasAttribute("tabindex")) section.tabIndex = -1;
    section.focus({ preventScroll: true });
  }

  return (
    <Link href={fallback} onClick={navigate} className={className}>
      {children}
    </Link>
  );
}

const buttonStyle =
  "inline-flex min-h-[50px] items-center justify-center gap-3 rounded-sm border px-5 py-3 text-center font-play text-sm transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white lg:px-6";

const actionStyle =
  "flex min-h-[62px] flex-col items-center justify-center gap-1.5 py-2 font-play text-xs focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-white";

const PHeroSection = () => (
  <section
    aria-labelledby="renovation-hero-heading"
    className="relative isolate flex min-h-screen min-h-[100svh] w-full flex-col overflow-hidden bg-black text-white"
  >
    <Image
      src="/images/renovation-company-dubai.webp"
      alt="Luxury villa renovation interior in Dubai"
      fill
      priority
      sizes="100vw"
      className="object-cover object-center"
    />
    <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/20 to-black/90 lg:bg-gradient-to-r lg:from-black/90 lg:via-black/60 lg:to-black/10" />
    <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_17%,rgba(0,0,0,0.72)_49%,rgba(0,0,0,0.87)_100%)] lg:bg-[linear-gradient(to_bottom,rgba(0,0,0,0.55),transparent_28%)]" />

    {/* The global fixed navbar occupies 58px on mobile and 84px on desktop. */}
    <div className="relative mx-auto flex w-full max-w-[1600px] flex-1 flex-col px-5 pt-[78px] sm:px-6 md:px-12 lg:px-20 lg:pt-[112px] xl:px-28">
      <nav aria-label="Breadcrumb" className="font-play text-[11px] text-gray-300 sm:text-xs">
        <ol className="flex flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-[#caa193]">Home</Link></li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#caa193]">›</span>
            <SectionLink target="services" className="hover:text-[#caa193]">Services</SectionLink>
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="text-[#caa193]">›</span>
            <span aria-current="page" className="text-white">Renovation</span>
          </li>
        </ol>
      </nav>

      <div className="flex flex-1 flex-col justify-center pb-[10svh] pt-[22svh] lg:pb-20 lg:pt-14">
        <p className="mb-4 font-conthrax text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#caa193] sm:text-[11px] lg:text-xs">
          Villas · Apartments · Offices
        </p>
        <h1 id="renovation-hero-heading" className="max-w-3xl font-conthrax text-[clamp(1.125rem,4.8vw,2rem)] leading-[1.35] lg:text-[clamp(2rem,3vw,3rem)]">
          Renovation Company in <span className="block">Dubai</span>
        </h1>

        <p className="mt-4 max-w-lg font-play text-sm leading-relaxed text-gray-200 sm:text-base lg:hidden">
          Interior renovation and design for Dubai villas, apartments and offices, under one contract.
        </p>
        <p className="mt-5 hidden max-w-2xl font-play text-base leading-relaxed text-gray-200 lg:block xl:text-lg">
          Interior renovation and design for villas, apartments and commercial spaces in Dubai.
          One team handles the design, approvals, MEP, kitchens, bathrooms and full refits, under one contract.
        </p>

        <div className="mt-6 flex w-full max-w-lg flex-col gap-3 lg:mt-8 lg:max-w-none lg:flex-row lg:gap-4">
          <SectionLink target="visit" className={`${buttonStyle} border-[#caa193] bg-[#caa193] font-semibold text-[#121212] hover:border-[#a0624d] hover:bg-[#a0624d] hover:text-white`}>
            Book Your Free Site Visit
            <span aria-hidden="true" className="hidden text-lg lg:inline">→</span>
          </SectionLink>
          <SectionLink target="projects" className={`${buttonStyle} border-white/70 bg-black/30 hover:border-[#caa193] hover:text-[#caa193]`}>
            View Renovation Projects
          </SectionLink>
        </div>
        <p className="mt-5 hidden max-w-2xl font-play text-sm leading-relaxed text-gray-300 lg:block">
          Free site visit and itemized quote · Most renovations take 1 week to 8 months, depending on scope.
        </p>
      </div>
    </div>


  </section>
);

export default PHeroSection;
