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

// Enter approved times with units. Empty values use project-specific wording.
const projectTiming = { apartment: "", villa: "" };

const stages = [
  {
    title: "Consultation",
    duration: "",
    action: "We visit or call to review your space, budget and timeline.",
    result: "Project brief and scope",
  },
  {
    title: "Mood Board",
    duration: "",
    action: "We bring together colours, materials and reference images for your review.",
    result: "Mood board for approval",
  },
  {
    title: "3D Design & VR",
    duration: "",
    action: "We show you the layout, lighting and finishes in 3D so you can review the space before work starts.",
    result: "3D visuals and a VR walkthrough",
  },
  {
    title: "Drawings & BOQ",
    duration: "",
    action: "We turn the approved design into technical drawings and list the materials, quantities and costs.",
    result: "Detailed drawings and bill of quantities",
  },
  {
    title: "Approvals",
    duration: "",
    action: "We submit the required drawings to the developer and relevant authorities and follow up on their comments.",
    result: "Approval updates and copies of issued permits",
  },
  {
    title: "Joinery & Fit-Out",
    duration: "",
    action: "Our factory builds the custom joinery while our site team coordinates installation, services and finishes.",
    result: "Completed interiors ready for inspection",
  },
  {
    title: "Snagging & Handover",
    duration: "",
    action: "We walk through the space with you, record outstanding items and check the corrections before handover.",
    result: "Final inspection and handover documents",
  },
];

const deliveryLinks = [
  ["Design and Build", "/design-build-services-in-dubai"],
  ["Villa Construction", "/villa-construction-dubai"],
  ["Interior Fit-Out", "/fit-out-company-dubai"],
  ["Custom Joinery", "/joinery-company-dubai"],
];

const labelStyle = "font-conthrax text-[10px] uppercase tracking-widest text-[#caa193] leading-relaxed";

function ProcessSection() {
  const [active, setActive] = useState(0);
  const [viewport, api] = useEmblaCarousel({
    align: "start",
    loop: false,
    containScroll: "trimSnaps",
    breakpoints: { "(min-width: 1024px)": { active: false } },
  });

  useEffect(() => {
    if (!api) return;
    const sync = () => setActive(api.selectedScrollSnap());
    api.on("select", sync);
    return () => { api.off("select", sync); };
  }, [api]);

  useEffect(() => {
    if (!api) return;
    const restore = () => {
      if (api.scrollSnapList().length > active) api.scrollTo(active, true);
    };
    api.on("reInit", restore);
    return () => { api.off("reInit", restore); };
  }, [api, active]);

  const current = stages[active];
  const timing = [
    projectTiming.apartment && `Apartment: ${projectTiming.apartment}`,
    projectTiming.villa && `Villa: ${projectTiming.villa}`,
  ].filter(Boolean).join(" · ");

  return (
    <section aria-labelledby="wedo-process-title" className="mx-auto mt-12 max-w-7xl px-4 font-play sm:px-6 lg:mt-20 lg:px-8">
      <div className="grid grid-cols-1 items-end gap-x-8 lg:grid-cols-[1fr_auto]">
        <div className="max-w-2xl">
          <p className="mb-4 font-conthrax text-[10px] tracking-[0.2em] text-[#caa193]">HOW WE WORK</p>
          <h2 id="wedo-process-title" className="font-conthrax text-[15px] uppercase tracking-wide leading-relaxed text-white sm:text-xl xl:text-2xl">
            How Your Project Runs, From Consultation to Handover
          </h2>
          <p className="mt-3 text-[12px] leading-relaxed text-gray-300 sm:text-base">
            Seven stages, one team and one point of contact.{" "}
            {timing || "We discuss your timeline at the first consultation."}
          </p>
        </div>

        <div className="mt-6 min-w-0 lg:col-span-2 lg:mt-9">
          {/* Desktop timeline */}
          <div role="group" aria-label="Project stages" className="hidden grid-cols-7 lg:grid">
            {stages.map((stage, i) => (
              <button
                key={stage.title}
                type="button"
                aria-pressed={active === i}
                aria-controls="wedo-stage-details"
                onClick={() => setActive(i)}
                className="group relative flex flex-col items-start text-left focus-visible:outline-[#caa193]"
              >
                {i < stages.length - 1 && <span aria-hidden="true" className="absolute left-10 top-5 right-0 h-px bg-[#caa193]/30" />}
                <span className={`grid h-10 w-10 place-items-center rounded-full border text-sm transition-colors group-hover:border-[#caa193] ${active === i ? "border-[#caa193] bg-[#caa193] text-[#121212]" : "border-white/25 bg-[#121212] text-gray-300"}`}>
                  {i + 1}
                </span>
                <span className={`mt-3 pr-2 text-[13px] xl:text-sm ${active === i ? "text-[#caa193]" : "text-white"}`}>{stage.title}</span>
                {stage.duration && <span className="mt-1 text-xs text-white/60">{stage.duration}</span>}
              </button>
            ))}
          </div>
          <dl id="wedo-stage-details" aria-live="polite" aria-atomic="true" className="mt-7 hidden grid-cols-[2fr_1fr_1.25fr] gap-8 rounded-lg border border-white/10 bg-[#121212]/95 p-6 text-sm leading-relaxed text-gray-300 lg:grid">
            {[
              [`Stage ${active + 1} · What happens`, current.action],
              ["Duration", current.duration || "Confirmed per project"],
              ["You receive", current.result],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className={labelStyle}>{label}</dt>
                <dd className="mt-2">{value}</dd>
              </div>
            ))}
          </dl>

          {/* Mobile stage selectors and swipeable cards */}
          <div className="lg:hidden">
            <div role="group" aria-label="Select a project stage" className="relative flex justify-between">
              <span aria-hidden="true" className="absolute inset-x-5 top-1/2 h-px bg-[#caa193]/30" />
              {stages.map((stage, i) => (
                <button
                  type="button"
                  key={stage.title}
                  aria-label={`Stage ${i + 1}: ${stage.title}`}
                  aria-pressed={active === i}
                  onClick={() => api?.scrollTo(i)}
                  className="relative grid h-11 w-11 place-items-center rounded-full focus-visible:outline-[#caa193]"
                >
                  <span className={`grid place-items-center rounded-full text-xs transition-colors ${active === i ? "h-8 w-8 bg-[#caa193] text-[#121212]" : "h-2.5 w-2.5 bg-[#735449]"}`}>
                    {active === i && i + 1}
                  </span>
                </button>
              ))}
            </div>
            <div ref={viewport} className="mt-4 overflow-hidden -mr-4 sm:-mr-6">
              <div className="flex touch-pan-y gap-3">
                {stages.map((stage, i) => (
                  <article key={stage.title} className={`flex min-w-0 flex-[0_0_82%] flex-col rounded-lg border bg-[#121212]/95 p-5 sm:p-6 ${active === i ? "border-[#caa193]/70" : "border-white/15"}`}>
                    <p className={labelStyle}>Stage {i + 1}{stage.duration && ` · ${stage.duration}`}</p>
                    <h3 className="mt-3 font-conthrax text-xs uppercase leading-relaxed tracking-wide text-white">{stage.title}</h3>
                    <p className="mt-3 flex-1 text-[12px] leading-relaxed text-gray-300 sm:text-sm">{stage.action}</p>
                    <p className="mt-4 border-t border-white/10 pt-3 text-[12px] leading-relaxed text-gray-300 sm:text-sm">
                      <span className="text-[#caa193]">You receive: </span>{stage.result}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>

        <nav aria-label="Project delivery services" className="mt-6 grid grid-cols-2 gap-2 lg:col-span-2 lg:flex lg:flex-wrap lg:items-center lg:gap-3">
          <span className="hidden text-sm text-gray-300 lg:inline">Delivered through:</span>
          {deliveryLinks.map(([label, href]) => (
            <Link key={href} href={href} className="flex min-h-[44px] items-center justify-center rounded-full border border-white/20 bg-[#121212] px-2 py-2 text-center text-[12px] transition-colors hover:border-[#caa193] hover:text-[#caa193] focus-visible:outline-[#caa193] sm:px-5 sm:text-sm">
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/contact-us" className="mt-5 rounded-sm border border-[#caa193] bg-[#caa193] px-5 py-3.5 text-center text-sm font-semibold text-[#121212] transition-colors hover:border-[#a0624d] hover:bg-[#a0624d] hover:text-white focus-visible:outline-[#caa193] lg:col-start-2 lg:row-start-1 lg:mt-0 lg:px-7">
          Start With a Free Consultation
        </Link>
      </div>
    </section>
  );
}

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
      <ProcessSection />
    </section>
  );
};

export default Services;
