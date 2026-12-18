"use client";

import Image from "next/image";
import Link from "next/link";
import React, { useEffect, useRef, useState } from "react";
import { FiAward, FiFileText } from "react-icons/fi";
import { FaGoogle, FaStar, FaWhatsapp } from "react-icons/fa";

// Add your project image paths (relative to /public), individual page URLs,
// and optional MP4 video paths here. Empty fields have safe fallbacks.
const projects = [
{
  id: "il-primo",
  title: "Il Primo Penthouse",
  location: "Downtown Dubai",
  type: "Penthouse renovation",
  category: "apartments",
  image: "/images/penth19.webp",
  href: "/ii-primo-penthouse",
  award: "Award Winner 2026",
},
  {
    id: "da-vinci",
    title: "Da Vinci Tower Penthouse",
    location: "Business Bay",
    type: "Penthouse",
    category: "apartments",
    image: "/images/da-vinci-tower-1.webp",
    href: "/da-vinci-tower-pagani-furniture",
  },
  {
    id: "bleu-tower",
    title: "Bleu Tower Penthouse",
    location: "Emaar Beachfront",
    type: "Penthouse",
    category: "apartments",
    image: "/images/bt-6.jpg",
    href: "/bleu-tower-penthouse",
  },
  {
    id: "atlantis-royal",
    title: "Atlantis The Royal Duplex",
    location: "Palm Jumeirah",
    type: "Duplex apartment",
    category: "apartments",
    image: "/images/ATRD (28).webp",
    href: "/royal-atlantis-2-bedroom-apartment",
    video: "", // Optional: /videos/atlantis-the-royal.mp4
  },
  {
    id: "princess-tower",
    title: "Princess Tower Apartment",
    location: "Dubai Marina",
    type: "Apartment",
    category: "apartments",
    image: "/images/pt-2.jpg",
    href: "/princess-tower-penthouse",
    video: "", // Optional: /videos/princess-tower.mp4
  },
  {
    id: "atlantis-palm",
    title: "Atlantis The Palm Apartment",
    location: "Palm Jumeirah",
    type: "Apartment",
    category: "apartments",
    image: "/images/atlantis (7).webp",
    href: "/royal-atlantis-apartment",
    video: "", // Optional: /videos/atlantis-the-palm.mp4
  },
  {
    id: "villa-project",
    title: "Jumierah Golg Estates Villa",
    location: "Jumeirah Golf Estates",
    type: "Villa",
    category: "villas",
    image: "/images/3vl-3.png",
    href: "/jumeirah-golf-estates-villa",
    placeholder: true, // Replace this entry with your actual villa project.
  },
  {
    id: "commercial-project",
    title: "Business Bay Modern Restaurant",
    location: "Business Bay",
    type: "Restaurant & Cafe",
    category: "restaurants",
    image: "/images/5rs-2.png",
    href: "/business-bay-modern-restaurant",
    placeholder: true, // Replace with an actual project and its category.
  },
];

const categories = [
  { id: "all", label: "All" },
  { id: "villas", label: "Villas" },
  { id: "apartments", label: "Apartments & Penthouses" },
  { id: "offices", label: "Offices" },
  { id: "restaurants", label: "Restaurants & Cafes" },
  { id: "retail", label: "Retail & Clinics" },
];

const GALLERY_URL = "/gallery";
const CONTACT_URL = "/contact-us";
const WHATSAPP_URL = "https://wa.me/971588075603";

const galleryButtonClass =
  "items-center justify-center border border-[#caa193] rounded-sm px-6 py-3 text-[12px] sm:text-sm font-play text-white hover:bg-[#caa193] hover:text-[#121212] transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#caa193]";

// Update these values from your Google Business Profile.
// Leave numbers null to show a neutral link without a rating claim.
const googleReviews = {
  rating: null,
  count: null,
  href: "https://www.google.com/maps/search/?api=1&query=WE+DO+Interior+Design+and+Fit-Out+Jebel+Ali+Dubai",
};

function TrustBar() {
  const { rating, count } = googleReviews;
  const rated = Number.isFinite(rating) && rating > 0 && rating <= 5;
  const items = [
    {
      icon: <span className="grid h-6 w-6 place-items-center rounded-full border-2 border-current"><FaGoogle size={13} /></span>,
      title: rated ? `${rating.toFixed(1)} on Google` : "126 Google Reviews",
      detail: Number.isInteger(count) && count > 0
        ? `${count.toLocaleString("en-US")} Google reviews`
        : "Find WE DO on Google Maps",
      href: googleReviews.href,
      external: true,
    },
    {
      icon: <FiAward size={26} />,
      title: "Luxury Lifestyle Awards 2026",
      detail: <>Best Luxury Residential Renovation<span className="hidden lg:inline"> Interior Design</span></>,
      href: projects.find((project) => project.id === "il-primo")?.href || GALLERY_URL,
    },
    {
      icon: <FiFileText size={25} />,
      title: "Approvals handled for you",
      detail: <><span className="lg:hidden">DM</span><span className="hidden lg:inline">Dubai Municipality</span> · Civil Defence · Emaar · Damac</>,
      href: "/about-us",
    },
  ];

  return (
    <nav
      aria-label="Reviews, awards and approvals"
      className="mt-7 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 bg-[#1c1c1c] font-play lg:mt-10 lg:grid-cols-3 lg:divide-x lg:divide-y-0"
    >
      {items.map((item) => (
        <Link
          key={item.title}
          href={item.href}
          target={item.external ? "_blank" : undefined}
          rel={item.external ? "noopener noreferrer" : undefined}
          className="group flex min-w-0 items-center gap-3 px-3 py-5 transition-colors hover:bg-white/5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#caa193] sm:px-6 lg:px-4 xl:gap-4 xl:px-7"
        >
          <span aria-hidden="true" className="flex w-7 shrink-0 justify-center text-[#caa193]">
            {item.icon}
          </span>
          <span className="min-w-0 flex-1">
            <span className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] font-semibold leading-snug text-white sm:text-sm lg:text-[13px] xl:text-sm">
              {item.external && rated && (
                <span aria-hidden="true" className="relative inline-flex text-white/20">
                  {[0, 1, 2, 3, 4].map(i => <FaStar key={i} size={12} />)}
                  <span className="absolute inset-y-0 left-0 flex overflow-hidden text-[#caa193]" style={{ width: `${rating * 20}%` }}>
                    {[0, 1, 2, 3, 4].map(i => <FaStar key={i} size={12} className="shrink-0" />)}
                  </span>
                </span>
              )}
              {item.title}
            </span>
            <span className="mt-1 block text-[12px] leading-relaxed text-gray-300 lg:text-[11px] xl:text-xs">
              {item.detail}
              <span aria-hidden="true" className="hidden text-[#caa193] lg:inline"> →</span>
            </span>
          </span>
          <span aria-hidden="true" className="shrink-0 text-lg text-[#caa193] lg:hidden">→</span>
        </Link>
      ))}
    </nav>
  );
}

function ProjectCard({ project, onPlay }) {
  const href = project.href || GALLERY_URL;
  const linkLabel = project.href ? "View project" : "View gallery";
  const details = [project.location, project.type, project.size]
    .filter(Boolean)
    .join(" \u00b7 ");

  return (
    <article
      className="w-[82%] sm:w-[58%] lg:w-full flex-none snap-start min-w-0"
    >
      {/* Project image / optional video */}
      <div
        className="relative isolate w-full overflow-hidden rounded-sm bg-[#1c1c1c]
          aspect-[4/5] sm:aspect-[4/5] lg:aspect-auto lg:h-[clamp(230px,26vw,380px)]"
      >
        <Link
          href={href}
          aria-label={`${linkLabel}: ${project.title}`}
          className="group/image absolute inset-0 block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[#caa193]"
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.alt || `${project.title} interior design`}
              fill
              sizes="(min-width: 1440px) 440px, (min-width: 1024px) 31vw, (min-width: 640px) 58vw, 82vw"
              className="object-cover transition-transform duration-700 motion-safe:group-hover/image:scale-105"
            />
          ) : (
            <div className="absolute inset-0 bg-[repeating-linear-gradient(135deg,#1c1c1c_0px,#1c1c1c_10px,#202020_10px,#202020_20px)]">
              <span className="absolute top-3 left-3 right-3 text-[11px] sm:text-xs font-play text-white/50">
                [Photo: {project.title}]
              </span>
            </div>
          )}
        </Link>

        {/* Award badge: bottom-left on mobile, top-right on desktop */}
        {project.award && (
          <span className="pointer-events-none absolute bottom-3 left-3 lg:bottom-auto lg:left-auto lg:top-3 lg:right-3 z-10 rounded-sm bg-[#caa193] px-3 py-1.5 text-[#121212] text-[10px] sm:text-xs font-play font-semibold">
            {project.award}
          </span>
        )}

        {/* Play control only appears when an actual video URL is supplied */}
        {project.video && (
          <button
            type="button"
            aria-label={`Play video of ${project.title}`}
            onClick={() => onPlay(project)}
            className="absolute z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 grid place-items-center w-12 h-12 sm:w-14 sm:h-14 rounded-full border border-white/80 bg-black/40 text-white hover:bg-[#a0624d] hover:border-[#caa193] transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#caa193]"
          >
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M8 5v14l11-7z" />
            </svg>
          </button>
        )}
      </div>

      {/* Project name and information */}
      <div className="pt-3 lg:pt-2">
        <div className="flex items-start justify-between gap-3">
          <h3 className="min-w-0 text-[15px] sm:text-base lg:text-[13px] xl:text-[14px] leading-snug text-white font-play font-medium">
            <Link href={href} className="hover:text-[#caa193] transition-colors">
              {project.title}
            </Link>
          </h3>
          <Link
            href={href}
            aria-label={`${linkLabel}: ${project.title}`}
            className="hidden lg:inline-flex shrink-0 items-center gap-1 pt-0.5 text-[10px] xl:text-[11px] font-play text-[#caa193] hover:text-white transition-colors"
          >
            {linkLabel} <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
        {details && (
          <p className="mt-1 text-[11px] sm:text-xs lg:text-[11px] text-white/60 font-play leading-relaxed">
            {details}
          </p>
        )}
      </div>
    </article>
  );
}

const OurWork = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeVideo, setActiveVideo] = useState(null);
  const projectListRef = useRef(null);
  const videoDialogRef = useRef(null);
  const lastVideoTriggerRef = useRef(null);

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.category === activeCategory);

  const changeCategory = (category) => {
    setActiveCategory(category);
    if (projectListRef.current) projectListRef.current.scrollLeft = 0;
  };

  const openVideo = (project) => {
    lastVideoTriggerRef.current = document.activeElement;
    setActiveVideo(project);
  };

  useEffect(() => {
    const dialog = videoDialogRef.current;
    if (activeVideo && dialog && !dialog.open) dialog.showModal();
  }, [activeVideo]);

  const closeVideo = () => {
    setActiveVideo(null);
    lastVideoTriggerRef.current?.focus();
  };

  return (
    <section
      id="our-work"
      aria-labelledby="our-work-title"
      className="bg-[#121212] text-white overflow-hidden py-10 sm:py-12 lg:py-16"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28">
        {/* Section intro */}
        <div className="flex items-end justify-between gap-6 mb-6 lg:mb-7">
          <div className="max-w-3xl">
            <p className="mb-3 text-[#caa193] text-[10px] sm:text-xs uppercase tracking-[0.2em] font-conthrax">
              Our Work
            </p>
            <h2
              id="our-work-title"
              className="max-w-2xl text-[16px] sm:text-xl lg:text-2xl leading-[1.6] tracking-wide uppercase text-white font-conthrax"
            >
              Recent Interior Design Projects in Dubai
            </h2>
            <p className="max-w-xl mt-3 text-[12px] sm:text-base font-play text-gray-300 leading-relaxed">
              From penthouses in Downtown Dubai to apartments on the Palm,
              every project here was designed, built and furnished by our own
              teams. Filter by type to find a space like yours.
            </p>
          </div>

          {/* Desktop View All Projects */}
          <Link href={GALLERY_URL} className={`hidden lg:inline-flex shrink-0 ${galleryButtonClass}`}>
            View All Projects
          </Link>
        </div>

        {/* Category filters - horizontal scrolling on smaller screens */}
        <div
          aria-label="Filter projects by type"
          role="group"
          className="flex gap-2 overflow-x-auto -mr-4 pr-4 sm:mr-0 sm:pr-0 lg:flex-wrap lg:overflow-visible pb-2 mb-4 lg:mb-5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {categories.map((category) => {
            const isActive = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => changeCategory(category.id)}
                className={`shrink-0 whitespace-nowrap rounded-full border px-4 py-2 sm:px-5 text-[12px] lg:text-[11px] xl:text-[12px] font-play transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-white ${
                  isActive
                    ? "bg-[#caa193] border-[#caa193] text-[#121212] font-semibold"
                    : "border-white/20 text-white/80 hover:border-[#caa193] hover:text-[#caa193]"
                }`}
              >
                {category.label}
              </button>
            );
          })}
        </div>

        <p className="sr-only" aria-live="polite">
          {filteredProjects.length} project {filteredProjects.length === 1 ? "result" : "results"}
        </p>

        {/* Mobile: swipeable cards. Desktop: equal-size three-column grid. */}
        {filteredProjects.length > 0 ? (
          <div
            ref={projectListRef}
            aria-label="Projects"
            className="flex items-start gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory
              -mr-4 pr-4 sm:mr-0 sm:pr-0 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden
              lg:grid lg:grid-cols-3 lg:auto-rows-fr lg:items-stretch lg:gap-x-4 lg:gap-y-7 lg:overflow-visible lg:pb-0 lg:snap-none"
          >
            {filteredProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onPlay={openVideo}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 px-5 text-center border border-white/10 rounded-sm font-play">
            <p className="text-sm sm:text-base text-gray-300">
              No projects are currently listed in this category.
            </p>
            <Link href={GALLERY_URL} className="inline-block mt-3 text-[#caa193] text-sm hover:text-white transition-colors">
              Explore our full portfolio &rarr;
            </Link>
          </div>
        )}

        {/* Mobile View All Projects */}
        <div className="lg:hidden mt-5">
          <Link href={GALLERY_URL} className={`inline-flex ${galleryButtonClass} w-full`}>
            View All Projects
          </Link>
        </div>

        {/* Consultation CTA */}
        <div className="mt-7 lg:mt-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5 rounded-md border border-[#caa193]/25 bg-[#1c1c1c] p-5 sm:p-6 lg:px-7 lg:py-6">
          <div className="min-w-0">
            <h3 className="text-[#caa193] text-[13px] sm:text-base font-conthrax uppercase tracking-wide leading-relaxed">
              Planning a similar project?
            </h3>
            <p className="mt-2 text-[12px] sm:text-sm font-play text-gray-300 leading-relaxed">
              Tell us about your space and we&apos;ll show you comparable work from
              our portfolio.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row lg:shrink-0 gap-3">
            <Link
              href={CONTACT_URL}
              className="inline-flex justify-center items-center rounded-sm bg-[#caa193] border border-[#caa193] px-5 py-3 text-[12px] sm:text-sm font-play font-semibold text-[#121212] hover:bg-white hover:border-white transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#caa193]"
            >
              Book a Consultation
            </Link>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with WE DO on WhatsApp"
              className="inline-flex justify-center items-center gap-2 rounded-sm border border-[#97c38d] px-5 py-3 text-[12px] sm:text-sm font-play text-white hover:bg-[#97c38d]/10 transition-colors duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#97c38d]"
            >
              <FaWhatsapp aria-hidden="true" className="text-[#97c38d] text-base" />
              Chat on WhatsApp
            </a>
          </div>
        </div>

        <TrustBar />
      </div>

      {/* Optional project video modal; native Escape and focus handling */}
      <dialog
        ref={videoDialogRef}
        onClose={closeVideo}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        aria-labelledby="our-work-video-title"
        className="m-auto w-[92vw] max-w-4xl max-h-[90dvh] overflow-auto rounded-md border border-[#caa193]/30 bg-[#121212] text-white p-0 backdrop:bg-black/85"
      >
        {activeVideo && (
          <div className="p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 mb-4">
              <h3 id="our-work-video-title" className="text-sm sm:text-base font-play text-[#caa193]">
                {activeVideo.title}
              </h3>
              <button
                type="button"
                onClick={() => videoDialogRef.current?.close()}
                aria-label="Close video"
                className="w-10 h-10 shrink-0 text-2xl text-white hover:text-[#caa193] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#caa193]"
              >
                <span aria-hidden="true">&times;</span>
              </button>
            </div>
            <video
              key={activeVideo.id}
              src={activeVideo.video}
              poster={activeVideo.image || undefined}
              controls
              autoPlay
              playsInline
              preload="metadata"
              className="w-full max-h-[70dvh] bg-black"
            >
              Your browser does not support HTML video.
            </video>
          </div>
        )}
      </dialog>
    </section>
  );
};

export default OurWork;
