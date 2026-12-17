"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { FaStar } from "react-icons/fa";
import { HiChevronLeft, HiChevronRight } from "react-icons/hi";

// Set these only after verifying your Google Business Profile details.
const googleReviews = { rating: null, count: null, href: "" };
// Set to your verified callback API endpoint before publishing.
const callbackEndpoint = "";

const testimonials = [
  { name: "Ghanshyam Nishad", location: "BUSINESS BAY, DUBAI - UAE", image: "/images/sobha.png", message: " I worked with we do interior design company for my office for out in business bay Dubai. It was a nice experience. I was just looking for a premium for out solution for my office space. From 3D design to execution everythingwas aligned with my vision. For my commercialspace I can see something nicer than before. Highly recommended for interior design." },
  { name: "Hasnain ALI Jabbar", location: "GREEN COMMUNITY, DUBAI - UAE", image: "/images/2.png", message: "Working with WE DO on our villa renovation in Green Community was a great experience. They completely transformed the space while keeping our lifestyle and preferences in mind. We especially appreciated their attention to detail, creative ideas and the way the team managed the project from design through execution. The finished villa feels modern, comfortable and truly personal to us." },
  { name: "Burhan Udeen", location: "DOWNTOWN DUBAI, DUBAI - UAE", image: "/images/3.png", message: "I was looking for my penthouse in Downtown Dubai and we do interior design handled the whole thing from design concept through to handover. The 3D visuals were the part that sold me. They looked so natural and real that I knew exactly what I was getting before anything started and the finished home matched them. Execution was excellent and the management and delivery were exactly as promised. I would work with them again and would recommend them to anyone who is looking for an interior design company especially in Downtown Dubai." },
  { name: "zahid afridi", location: "BUSINESS BAY, DUBAI - UAE", image: "/images/4.png", message: "We hired We Do interior Design for the complete interior design of our apartment in Business Bay, Dubai and result is outstanding. They handled it as proper turnkey solution, concept design, 3D visuals, material and finish selection, joinery, MEP and full site execution. So we never had to run behind multiple contractors. What impressed me most was the balance between looks and practicality. The space planning made the apartment feel noticeably longer, the finishes are premium and the quality of workmanship shows in the small details. The team kept the schedule kept the site clean and communicated clearly at every stage. If you are looking for a reliable interior design company for apartment interior design, especially in Business Bay, I highly recommend them. Very happy with the experience." },
  { name: "MUDDASSIR ALI", location: "BUSINESS BAY, DUBAI - UAE", image: "/images/5.png", message: "We worked with WE DO for our apartment interior design in Business Bay, and the experience was excellent. The team helped us rethink the layout and created a modern, refined interior that suits our lifestyle. They were attentive throughout the process and took care of the details that made a real difference. We are very pleased with how the apartment turned out." },
  { name: "Muhammad Imran", location: "PALM JUMEIRAH, DUBAI - UAE", image: "/images/6.png", message: "Working with WE DO on our apartment in Palm Jumeirah was an exceptional experience. They transformed the space into a modern and luxurious home while keeping our personal preferences at the centre of the design. From the layout to the final finishes, the team showed great attention to detail and creativity. We are extremely happy with the finished interior and the overall quality of the work." },
];

function ReviewCard({ item }) {
  const [expanded, setExpanded] = useState(false);
  const words = item.message.trim().split(/\s+/);
  const isLong = words.length > 50;
  const excerpt = item.message.trim().match(/^\S+(?:\s+\S+){0,49}/)?.[0] || "";
  return (
    <article className="flex h-full flex-col rounded-md border border-white/10 bg-[#181818] p-4 sm:p-6">
      <span aria-hidden="true" className="font-serif text-5xl leading-none text-[#caa193]">“</span>
      <p className="mt-2 text-[12px] sm:text-sm leading-relaxed text-gray-300">
        {expanded || !isLong ? item.message : `${excerpt}…`}
      </p>
      {isLong && <button type="button" aria-expanded={expanded} onClick={() => setExpanded(!expanded)} className="mt-2 self-start text-[11px] text-[#caa193] underline">{expanded ? "Read less" : "Read more"}</button>}
      <div className="mt-auto pt-5">
        <div className="flex items-center gap-3 border-t border-white/10 pt-4">
          <Image src={item.image} alt="" width={44} height={44} className="h-11 w-11 shrink-0 rounded-md object-cover" />
          <div className="min-w-0">
            <h3 className="text-xs sm:text-sm font-medium text-white">{item.name}</h3>
            <p className="mt-1 text-[10px] text-white/60">{item.location}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function CallbackForm() {
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const fieldClass = "w-full rounded-sm border border-white/15 bg-[#121212] px-3 py-3 text-sm text-white outline-none focus:border-[#caa193]";
  async function handleSubmit(event) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget));
    if (!callbackEndpoint) {
      const message = `Hello WE DO, I would like to request a callback from a designer.\nName: ${data.name || "Not provided"}\nMobile: ${data.phone}\nProject type: ${data.projectType}`;
      window.location.href = `https://wa.me/971588075603?text=${encodeURIComponent(message)}`;
      return;
    }
    setBusy(true);
    setStatus("");
    try {
      const response = await fetch(callbackEndpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!response.ok) throw new Error("Request failed");
      setStatus("Your callback request has been submitted.");
    } catch {
      setStatus("Unable to submit. Please try again or contact us on WhatsApp.");
    } finally { setBusy(false); }
  }
  return (
    <div className="rounded-md border border-[#caa193]/30 bg-[#1c1c1c] p-5 sm:p-7">
      <h3 className="font-conthrax text-sm sm:text-base leading-relaxed tracking-wide text-white">GET A CALL BACK FROM A DESIGNER</h3>
      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <label className="block text-xs text-gray-300">Full name<input name="name" autoComplete="name" className={`${fieldClass} mt-2`} /></label>
        <label className="block text-xs text-gray-300">Mobile number *<input name="phone" type="tel" autoComplete="tel" required pattern="[+0-9 ()\\-]{7,20}" placeholder="+971 5X XXX XXXX" className={`${fieldClass} mt-2`} /></label>
        <label className="block text-xs text-gray-300">Project type<select name="projectType" defaultValue="Villa" className={`${fieldClass} mt-2`}>
          {['Villa','Apartment','Penthouse','Office','Restaurant & Cafe','Retail & Clinic','Other'].map(type => <option key={type}>{type}</option>)}
        </select></label>
        <button disabled={busy} type="submit" className="w-full rounded-sm bg-gradient-to-r from-[#caa193] to-[#a0624d] px-4 py-3.5 text-sm font-medium text-black hover:opacity-90 disabled:opacity-50">{busy ? "Submitting…" : "Get a Call Back"}</button>
        <p className="text-center text-[11px] leading-relaxed text-white/60">{callbackEndpoint ? "Our team will contact you to discuss your project." : "Continue on WhatsApp to send your callback request."}</p>
        {status && <p role="status" className="text-xs text-white/80">{status}</p>}
      </form>
    </div>
  );
}

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "start", loop: false, slidesToScroll: "auto", containScroll: "trimSnaps" });
  const [selected, setSelected] = useState(0);
  const [snaps, setSnaps] = useState([]);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);
  const sync = useCallback(api => {
    setSelected(api.selectedScrollSnap());
    setSnaps(api.scrollSnapList());
    setCanPrev(api.canScrollPrev());
    setCanNext(api.canScrollNext());
  }, []);
  useEffect(() => {
    if (!emblaApi) return;
    sync(emblaApi);
    emblaApi.on("select", sync).on("reInit", sync);
    return () => { emblaApi.off("select", sync).off("reInit", sync); };
  }, [emblaApi, sync]);
  return (
    <section id="testimonials" className="overflow-hidden bg-[#121212] py-10 md:py-16 text-white font-play">
      <div className="mx-auto max-w-[1600px] px-4 sm:px-6 md:px-12 lg:px-20 xl:px-28">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:gap-10">
          <div className="min-w-0">
            <p className="text-[10px] sm:text-xs uppercase tracking-[0.2em] text-[#caa193]">Client Reviews</p>
            <h2 className="mt-3 font-conthrax text-sm sm:text-xl tracking-widest">WHAT OUR CLIENTS SAY</h2>
            <div className="mt-4 flex flex-wrap items-end justify-between gap-3">
              <p className="hidden sm:block max-w-md text-xs sm:text-sm leading-relaxed text-gray-300">Homeowners and business owners across Dubai on working with our interior designers.</p>
              {googleReviews.rating !== null && googleReviews.count !== null && <div className="text-xs text-white/70"><div className="flex items-center gap-1 text-[#caa193]" aria-label={`Google rating ${googleReviews.rating} out of 5`}>{Array.from({length:5}, (_,i) => <FaStar key={i} className={i < Math.round(googleReviews.rating) ? "text-[#caa193]" : "text-white/20"} />)}<span className="ml-1 text-white">{googleReviews.rating}</span></div><p className="mt-1">{googleReviews.count} Google reviews</p></div>}
              {googleReviews.href && <a href={googleReviews.href} target="_blank" rel="noopener noreferrer" className="text-xs text-[#caa193] hover:underline">Read Google reviews →</a>}
            </div>
            <div ref={emblaRef} className="mt-6 overflow-hidden" aria-label="Client testimonials">
              <div className="flex touch-pan-y -ml-3 sm:-ml-4">
                {testimonials.map(item => <div key={item.name} className="min-w-0 shrink-0 grow-0 basis-[85%] pl-3 sm:basis-1/2 sm:pl-4"><ReviewCard item={item} /></div>)}
              </div>
            </div>
            <div className="mt-5 flex items-center justify-center gap-3 sm:justify-start">
              <div className="hidden sm:flex gap-2">
                <button type="button" disabled={!canPrev} onClick={() => emblaApi?.scrollPrev()} aria-label="Previous reviews" className="rounded-full border border-white/20 p-2 text-[#caa193] disabled:opacity-30"><HiChevronLeft size={20}/></button>
                <button type="button" disabled={!canNext} onClick={() => emblaApi?.scrollNext()} aria-label="Next reviews" className="rounded-full border border-[#caa193]/60 p-2 text-[#caa193] disabled:opacity-30"><HiChevronRight size={20}/></button>
              </div>
              <div className="flex items-center gap-1" aria-label="Review pages">{snaps.map((_,i) => <button key={i} type="button" aria-label={`Go to review page ${i+1}`} aria-current={selected === i ? "true" : undefined} onClick={() => emblaApi?.scrollTo(i)} className="flex h-8 items-center px-1"><span className={`h-1.5 rounded-full transition-all ${selected === i ? "w-5 bg-[#caa193]" : "w-1.5 bg-white/25"}`} /></button>)}</div>
            </div>
          </div>
          <CallbackForm />
        </div>
      </div>
    </section>
  );
}
