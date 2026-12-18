"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FiCalendar, FiPhone } from "react-icons/fi";
import { FaWhatsapp } from "react-icons/fa";

// Body.jsx can provide these IDs. Until then, use the existing site pages.
const destinations = {
  services: { id: "commercial-services", fallback: "/#features" },
  visit: { id: "commercial-consultation", fallback: "/contact-us" },
  projects: { id: "commercial-projects", fallback: "/gallery" },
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

const Hero = () => (
  <section
    aria-labelledby="commercial-hero-heading"
    className="relative isolate flex min-h-[100svh] lg:min-h-[clamp(650px,56vw,900px)] w-full flex-col overflow-hidden bg-black text-white"
  >
    <Image
      src="/images/office-reception-interior-design-dubai.webp"
      alt="Commercial office reception interior design in Dubai"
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
            <span aria-current="page" className="text-white">Commercial<span className="hidden lg:inline"> Interior Design</span></span>
          </li>
        </ol>
      </nav>

      <div className="flex flex-1 flex-col justify-center pb-[7svh] pt-[17svh] lg:pb-20 lg:pt-14">
        <p className="mb-4 font-conthrax text-[9px] uppercase leading-relaxed tracking-[0.14em] text-[#caa193] sm:text-[11px] lg:text-xs">
          Offices · F&amp;B · Retail · Clinics<span className="hidden lg:inline"> · Hotels</span>
        </p>
        <h1 id="commercial-hero-heading" className="max-w-4xl font-conthrax text-[clamp(1rem,4.65vw,2rem)] leading-[1.35] lg:text-[clamp(2rem,3vw,3rem)]">
          Commercial Interior{" "}
          <span className="block">Design &amp; Fit-Out in <span className="block lg:inline">Dubai</span></span>
        </h1>

        <p className="mt-4 max-w-lg font-play text-sm leading-relaxed text-gray-200 sm:text-base lg:hidden">
          A commercial interior design and fit-out company in Dubai: offices, restaurants, retail, clinics and hotels, with joinery and approvals under one contract.
        </p>
        <p className="mt-5 hidden max-w-2xl font-play text-base leading-relaxed text-gray-200 lg:block xl:text-lg">
          WE DO is a commercial interior design and fit-out company in Dubai. Our in-house team designs offices, restaurants, retail stores, clinics and hotels, builds the joinery in our Jebel Ali factory and secures every approval under one contract.
        </p>

        <div className="mt-6 flex w-full max-w-lg flex-col gap-3 lg:mt-8 lg:max-w-none lg:flex-row lg:gap-4">
          <SectionLink target="visit" className={`${buttonStyle} border-[#caa193] bg-[#caa193] font-semibold text-[#121212] hover:border-[#a0624d] hover:bg-[#a0624d] hover:text-white`}>
            Book a Free Consultation
            <span aria-hidden="true" className="hidden text-lg lg:inline">→</span>
          </SectionLink>
          <SectionLink target="projects" className={`${buttonStyle} border-white/70 bg-black/30 hover:border-[#caa193] hover:text-[#caa193]`}>
            View Commercial Projects
          </SectionLink>
        </div>
      </div>
    </div>

    {/* Placed inside the hero so it does not cover the body or global footer. */}
    <div className="relative grid grid-cols-3 border-t border-white/15 bg-[#121212] lg:hidden">
      <a href="tel:+971588075603" className={actionStyle}>
        <FiPhone aria-hidden="true" className="text-lg text-[#caa193]" />
        Call
      </a>
      <a href="https://wa.me/971588075603" target="_blank" rel="noopener noreferrer" className={actionStyle}>
        <FaWhatsapp aria-hidden="true" className="text-xl text-[#97c38d]" />
        WhatsApp
      </a>
      <SectionLink target="visit" className={`${actionStyle} bg-[#caa193] text-[#121212]`}>
        <FiCalendar aria-hidden="true" className="text-lg" />
        Consultation
      </SectionLink>
    </div>
  </section>
);

export default Hero;
