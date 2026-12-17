"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";

// Existing images and URLs are retained. Empty image paths display a placeholder.
// Confirm new service URLs before publishing; empty links use the contact page.
const services = {
  Residential: [
    { title: "Villa Interior Design", img: "/images/3vl-3.png", desc: "Layout, joinery, lighting and landscape planned as one scheme for villas in Emirates Hills, Al Barari and Arabian Ranches.", link: "/villa-interior-design-dubai" },
    { title: "Apartment Interior Design", img: "/images/da-vinci-tower-2.webp", desc: "Apartments and penthouses planned around building management rules and service-lift access in Dubai Marina, Business Bay and Downtown.", link: "/apartment-interior-design-dubai" },
  ],
  Commercial: [
    { title: "Office Interior Design", img: "/images/x.learning-26.webp", desc: "Workspaces in DIFC, Business Bay and Dubai Silicon Oasis, with acoustics, planning and landlord rules resolved before pricing.", link: "/office-interior-design-dubai" },
    { title: "Restaurant Interior Design", img: "/images/ht-5.png", desc: "Front-of-house atmosphere and a kitchen that still works on a busy night, with food-safety layout and approvals built into the drawings.", link: "/restaurant-interior-design" },
    { title: "Hotel Interior Design", img: "/images/hl-2.png", desc: "Guest rooms, lobbies and F&B spaces specified for the wear a hotel actually takes.", link: "/hotel-interior-design-dubai" },
    { title: "Cafe Interior Design", img: "/images/nl-2.png", desc: "Designed around your brand and your real footfall, with a counter layout that holds up in the morning rush.", link: "/cafe-interior-design-dubai" },
    { title: "Beauty Salon Designs", img: "/images/sl-2.png", desc: "Salon and spa interiors planned around wet-service plumbing, ventilation and the journey from reception chair to treatment room.", link: "/beauty-salon-interior-design-dubai" },
    { title: "Clinics Interior Design", img: "/images/cl-3.png", desc: "Medical interiors meeting DHA layout and hygiene requirements, with waiting areas that feel calm rather than clinical.", link: "/clinic-interior-design-dubai" },
    { title: "Boutique Designs", img: "/images/bt-2.png", desc: "Retail interiors built around sightlines, display density and the fitting-room moment that closes the sale.", link: "/boutique-interior-design-dubai" },
    { title: "Barber Shop Design", img: "/images/peakyblinders (9).webp", desc: "Barber shop interiors planned around customer comfort and efficient workstations.", link: "/palm-jumeirah-barber-shop" },
    { title: "Retail Interior Design", img: "/images/classyym (1).webp", desc: "Retail spaces planned around product displays, circulation and brand identity.", link: "/al-wasl-clothing-store" },
  ],
  Renovation: [
    { title: "Villa Renovation", img: "/images/villa-renovation-majlis-dubai.png", desc: "Transform your villa with coordinated design, finishes and fit-out.", link: "/villa-renovation-dubai" },
    { title: "Apartment Renovation", img: "/images/apartment in creek.png", desc: "Upgrade your apartment with practical layouts and refined finishes.", link: "/apartment-renovation-dubai" },
    { title: "Office Renovation", img: "/images/bespoke-and-boutique-style-office-interiors-in-business-bay.png", desc: "Refresh your workplace around the needs of your team.", link: "/office-renovation-dubai" },
    { title: "Retail Renovation", img: "/images/luxury-showroom-renovation-dubai.webp", desc: "Update your retail space to support your brand and customer experience.", link: "/retail-renovation-dubai" },
    { title: "Kitchen Renovation", img: "/images/semi-open-kitchen-design-dubai.webp", desc: "Improve kitchen storage, cabinetry, lighting and functionality.", link: "/kitchen-renovation-dubai" },
    { title: "Bathroom Renovation", img: "/images/modern-bathroom-interior-design-in-Dubai-Silicon-oasis.png", desc: "Rework bathroom layouts, fixtures and finishes for everyday comfort.", link: "/bathroom-renovation-dubai" },
  ],
  "Design & Build": [
   { title: "Landscape Design Dubai", img: "/images/landscape-2.webp", desc: "Gardens, pool decks and majlis terraces designed inhouse as an extension of the interior, and built to handle a Dubai summer.", link: "/landscape-design-dubai" },
 ],
};
const categories = Object.keys(services);

function ServiceCard({ card }) {
  return (
    <Link href={card.link || "/contact-us"} className="group flex h-full flex-col text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#caa193]">
      <div className="relative aspect-[8/5] overflow-hidden rounded-md bg-[#1c1c1c]">
        {card.img ? (
          <Image src={card.img} alt={card.title} fill sizes="(max-width: 767px) 80vw, 33vw" quality={70} className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[repeating-linear-gradient(135deg,#1c1c1c_0px,#1c1c1c_12px,#222222_12px,#222222_24px)] p-4 text-center font-play text-xs text-white/40">[Photo: {card.title}]</div>
        )}
      </div>
      <h3 className="mt-3 font-conthrax text-[12px] uppercase tracking-wide text-white md:text-sm">{card.title}</h3>
      <p className="mt-2 font-play text-[12px] leading-relaxed text-gray-300 md:text-sm">{card.desc}</p>
      <span className="mt-auto pt-3 font-play text-[12px] text-[#caa193] transition-colors group-hover:text-white md:text-sm">Explore service <span aria-hidden="true">→</span></span>
    </Link>
  );
}

function MobileServices({ cards }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", containScroll: "trimSnaps", loop: false });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);
  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => { setSelected(emblaApi.selectedScrollSnap()); setSnaps(emblaApi.scrollSnapList()); };
    sync();
    emblaApi.on("select", sync).on("reInit", sync);
    return () => { emblaApi.off("select", sync).off("reInit", sync); };
  }, [emblaApi]);
  return (
    <div className="md:hidden">
      <div ref={emblaRef} className="overflow-hidden -mr-4 sm:-mr-6">
        <div className="flex touch-pan-y gap-3 pr-4 sm:pr-6">
          {cards.map(card => <div key={card.title} className="min-w-0 flex-[0_0_82%]"><ServiceCard card={card} /></div>)}
        </div>
      </div>
      <div className="mt-5 flex justify-center gap-1" aria-label="Service carousel pagination">
        {snaps.map((_, index) => <button key={index} type="button" onClick={() => emblaApi?.scrollTo(index)} aria-label={`Go to slide ${index + 1}`} aria-current={selected === index ? "true" : undefined} className="flex h-8 min-w-[18px] items-center justify-center"><span className={`h-1.5 rounded-full transition-all ${selected === index ? "w-5 bg-[#caa193]" : "w-1.5 bg-white/25"}`} /></button>)}
      </div>
    </div>
  );
}

export default function Features() {
  const [active, setActive] = useState(categories[0]);
  const tabs = useRef([]);
  const cards = services[active];
  const onTabKey = (event, index) => {
    let next;
    if (event.key === "ArrowRight") next = (index + 1) % categories.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + categories.length) % categories.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = categories.length - 1;
    else return;
    event.preventDefault(); setActive(categories[next]); tabs.current[next]?.focus();
  };
  return (
    <section id="features" className="overflow-hidden bg-black bg-[url('/images/bg-f-m.png')] bg-cover bg-center bg-no-repeat py-10 text-white sm:bg-[url('/images/bg-f-d.webp')] md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="font-conthrax text-[10px] tracking-[0.2em] text-[#caa193] md:text-xs">WHAT WE DO</p>
        <h2 className="mt-4 max-w-3xl font-conthrax text-[14px] uppercase leading-relaxed tracking-wide text-white sm:text-xl">Interior Design and Fit-Out Services in Dubai</h2>
        <p className="mt-3 max-w-3xl font-play text-[12px] leading-relaxed text-gray-300 sm:text-base">Whether you are furnishing a penthouse, renovating a villa or opening a restaurant, one team handles interior design in Dubai from concept to handover. Choose your project type.</p>
        <div role="tablist" aria-label="Service categories" className="mt-6 flex gap-4 overflow-x-auto border-b border-white/10 font-play [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:gap-8">
          {categories.map((category, index) => (
            <button key={category} ref={el => { tabs.current[index] = el; }} id={`features-tab-${index}`} role="tab" type="button" aria-selected={active === category} aria-controls="features-panel" tabIndex={active === category ? 0 : -1} onKeyDown={event => onTabKey(event, index)} onClick={() => setActive(category)} className={`shrink-0 whitespace-nowrap border-b-2 px-2 py-3 text-[12px] transition-colors md:text-sm ${active === category ? "border-[#caa193] text-[#caa193]" : "border-transparent text-white/80 hover:text-[#caa193]"}`}>
              {category}<span className="ml-1 hidden text-[10px] text-white/40 md:inline">{services[category].length}</span>
            </button>
          ))}
        </div>
        <div id="features-panel" role="tabpanel" aria-labelledby={`features-tab-${categories.indexOf(active)}`} className="mt-6">
          <div className="hidden grid-cols-3 gap-x-6 gap-y-9 md:grid">
            {cards.map(card => <ServiceCard key={card.title} card={card} />)}
          </div>
          <MobileServices key={active} cards={cards} />
        </div>
        <div className="mt-8 flex flex-col gap-5 rounded-md bg-gradient-to-r from-[#caa193] to-[#a0624d] p-5 md:mt-12 md:flex-row md:items-center md:justify-between md:p-7">
          <div className="text-[#121212]">
            <h3 className="font-conthrax text-[13px] uppercase leading-relaxed md:text-base">Not sure which service you need?</h3>
            <p className="mt-2 font-play text-[12px] leading-relaxed md:text-sm">Tell a designer about your space and we'll suggest the right scope.</p>
          </div>
          <Link href="/contact-us" className="shrink-0 rounded-sm bg-[#121212] px-7 py-4 text-center font-play text-sm text-white transition-colors hover:bg-black hover:text-[#caa193]">Talk to a Designer</Link>
        </div>
      </div>
    </section>
  );
}
