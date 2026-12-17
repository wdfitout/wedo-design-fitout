"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { HiOutlineHome, HiOutlineOfficeBuilding, HiOutlineDocumentText, HiOutlineBadgeCheck } from "react-icons/hi";

// Add the actual factory or team photograph from your public folder.
const factoryImage = "/images/da-vinci-tower-3.webp";

const features = [
  {
    icon: HiOutlineHome,
    title: "One Roof, All Solutions",
    desc: "Interior, architectural and landscape design, smart home, joinery and fit-out are all in-house, priced in one bill of quantities.",
    footer: "1 contract · 1 team",
  },
  {
    icon: HiOutlineOfficeBuilding,
    title: "Our Own Designers and Factory",
    desc: "Layouts, 3D visuals and VR walkthroughs before work starts; joinery made in our Dubai factory with checks during production.",
    footer: "In-house joinery factory",
  },
  {
    icon: HiOutlineDocumentText,
    title: "Approvals Handled for You",
    desc: "We prepare and submit drawings to Dubai Municipality, Dubai Civil Defence and developers such as Emaar and Damac.",
    footer: "DM · DCD · Emaar · Damac",
  },
  {
    icon: HiOutlineBadgeCheck,
    title: "Certified and Award-Winning",
    desc: "Externally audited ISO certification for quality, environment and safety, and a 2026 Luxury Lifestyle Award.",
    footer: "ISO ×3 · Winner 2026",
  },
];

const Services = () => {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    align: "start",
    containScroll: "trimSnaps",
    loop: false,
    breakpoints: { "(min-width: 1024px)": { active: false } },
  });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);

  useEffect(() => {
    if (!emblaApi) return;
    const sync = () => {
      setSelected(emblaApi.selectedScrollSnap());
      setSnaps(emblaApi.scrollSnapList());
    };
    sync();
    emblaApi.on("select", sync);
    emblaApi.on("reInit", sync);
    return () => {
      emblaApi.off("select", sync);
      emblaApi.off("reInit", sync);
    };
  }, [emblaApi]);

  return (
    <section id="services" aria-labelledby="why-wedo-heading" className="bg-black bg-[url('/images/bg-f-m.png')] sm:bg-[url('/images/bg-svc-d.webp')] bg-cover bg-center bg-no-repeat text-white overflow-hidden py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-[0.85fr_1.15fr] gap-x-10 xl:gap-x-14 gap-y-5 lg:items-start">
        <div className="lg:col-start-1 lg:row-start-1">
          <p className="font-conthrax text-[10px] tracking-[0.2em] text-[#caa193] mb-4">WHY WE DO</p>
          <h2 id="why-wedo-heading" className="font-conthrax text-[15px] sm:text-xl xl:text-2xl uppercase tracking-wide leading-relaxed mb-4">
            Why Choose WE DO as Your Interior Design Company in Dubai
          </h2>
          <p className="font-play text-[12px] sm:text-base text-gray-300 leading-relaxed">
            Most interior designers in Dubai hand your drawings to separate contractors. We keep design, manufacturing, approvals and fit-out in one team, so nothing is lost between the concept and the finished space.
          </p>
          <div className="relative mt-6 aspect-[3/2] rounded-lg overflow-hidden bg-[#1c1c1c] border border-white/10">
            {factoryImage ? (
              <Image src={factoryImage} alt="WE DO joinery factory or design team in Dubai" fill sizes="(max-width: 1023px) 100vw, 42vw" className="object-cover" />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center p-4 text-center font-play text-xs text-white/40">Factory or team photograph</div>
            )}
          </div>
          <Link href="/about-us" className="hidden lg:inline-block mt-5 font-play text-sm text-[#caa193] hover:text-white transition-colors">About WE DO &rarr;</Link>
        </div>

        <div className="min-w-0 lg:col-start-2 lg:row-start-1">
          <div ref={emblaRef} className="overflow-hidden -mr-4 sm:mr-0 lg:overflow-visible">
            <div className="flex touch-pan-y -ml-3 lg:ml-0 lg:grid lg:grid-cols-2 lg:gap-5 lg:touch-auto">
              {features.map(({ icon: Icon, title, desc, footer }) => (
                <div key={title} className="min-w-0 shrink-0 grow-0 basis-[82%] sm:basis-[48%] pl-3 lg:pl-0 flex">
                  <article className="w-full flex flex-col rounded-lg border border-white/10 bg-[#121212]/95 p-5 xl:p-6 hover:border-[#caa193]/60 transition-colors">
                    <Icon aria-hidden="true" className="text-[#caa193] w-8 h-8 mb-4 shrink-0" />
                    <h3 className="font-conthrax text-[11px] sm:text-xs uppercase tracking-wide leading-relaxed text-white mb-3">{title}</h3>
                    <p className="font-play text-[12px] sm:text-sm text-gray-300 leading-relaxed flex-1">{desc}</p>
                    <p className="mt-5 pt-4 border-t border-white/10 font-play text-xs sm:text-sm text-[#caa193]">{footer}</p>
                  </article>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:hidden flex justify-center items-center gap-1 mt-3" aria-label="Feature carousel pagination">
            {snaps.map((_, index) => (
              <button key={index} type="button" onClick={() => emblaApi?.scrollTo(index)} aria-label={`Go to feature ${index + 1}`} aria-current={selected === index ? "true" : undefined} className="flex items-center justify-center min-w-[20px] h-8">
                <span className={`block h-1.5 rounded-full transition-all ${selected === index ? "w-5 bg-[#caa193]" : "w-1.5 bg-white/25"}`} />
              </button>
            ))}
          </div>
        </div>
        <Link href="/about-us" className="lg:hidden font-play text-sm text-[#caa193] hover:text-white transition-colors">About WE DO &rarr;</Link>
      </div>
    </section>
  );
};

export default Services;
