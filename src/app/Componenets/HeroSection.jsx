"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const images = [
  "/images/living-room-tv-joinery-wall-green-marble-ledge.webp",
  "/images/living-room-bronze-screens-dusk-city-view.webp",
  "/images/kitchen-dining-green-marble-island-foliage-chandelier.webp",
  "/images/bedroom-marble-feature-wall-teal-bedwater-view.webp",
  "/images/kitchen-green-marble-waterfall-island-bar-stools.webp",
  "/images/bedroom-faceted-wall-panelling-bronze-mirror-detail.webp",
  "/images/living-room-green-velvet-arm-chair-marble-floor.webp",
  "/images/living-room-curved-sofa-bronze-screens-skyline.webp",
  "/images/kitchen-marble-waterfall-island-sculptural-pendant.webp",
  "/images/bedroom-fluted-woodpanel-dubai-skyline-view.webp",
  "/images/bedroom-curved-upholstered-wall-panelling-city-view.webp",
  "/images/dubai-interior-design-companies-apartment-sitting-area.webp",
  "/images/open-plan-living-dining-room-black-marble-table.webp",
  "/images/palm-jumeirah-luxury-apartment-living-room-interior-design-dubai.webp",
  "/images/luxury-apartment-dinning-experience.webp",
  "/images/best-retaurant-interior-design-dubai.webp",
];

export default function HeroSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer;
    const sync = () => {
      window.clearInterval(timer);
      if (!motion.matches && !document.hidden) {
        timer = window.setInterval(() => {
          setCurrentIndex((index) => (index + 1) % images.length);
        }, 4000);
      }
    };
    sync();
    motion.addEventListener("change", sync);
    document.addEventListener("visibilitychange", sync);
    return () => {
      window.clearInterval(timer);
      motion.removeEventListener("change", sync);
      document.removeEventListener("visibilitychange", sync);
    };
  }, []);

  return (
    <section className="wedo-hero font-play" aria-labelledby="wedo-hero-title">
      <div aria-hidden="true" className="absolute inset-0">
        {images.map((src, index) => (
          <div
            key={src}
            className={`absolute inset-0 transition-opacity duration-[3000ms] ease-in-out motion-reduce:transition-none ${
              index === currentIndex ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={index === 0}
              sizes="100vw"
              quality={70}
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="wedo-hero-shade" aria-hidden="true" />
      <Image
        src="/images/luxury-lifestyle-awards-winner-2026.webp"
        alt="Luxury Lifestyle Awards Winner 2026"
        width={180}
        height={240}
        className="wedo-hero-award"
      />

      <div className="wedo-hero-copy">
        <p className="wedo-hero-tag">
          <span className="font-penrise">VISION AT WORK</span>
          <span aria-hidden="true">·</span>
          <span className="font-conthrax">SINCE 2015</span>
        </p>
        <h1 id="wedo-hero-title" className="font-play">
          Luxury Interior Design{" "}
          <span>Company in Dubai</span>
        </h1>
        <p className="wedo-hero-description">
          Design, fit-out, approvals and our own joinery factory — one contract,
          one team, from first sketch to final handover.
        </p>
        <div className="wedo-hero-actions">
          <Link href="/contact-us">
            Book a Free Design Consultation <span aria-hidden="true">→</span>
          </Link>
          <Link href="/gallery">View Our Projects</Link>
        </div>
      </div>

      <style>{`
        .wedo-hero {
          position: relative;
          isolation: isolate;
          overflow: hidden;
          background: black;
          color: white;
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          min-height: clamp(460px, 65svh, 580px);
          padding: 180px 4% 32px;
          text-align: left;
        }
        .wedo-hero-shade {
          position: absolute;
          inset: 0;
          background: linear-gradient(to top, rgba(0,0,0,.91), rgba(0,0,0,.55) 48%, transparent 85%),
                      linear-gradient(to right, rgba(0,0,0,.48), transparent 95%),
                      linear-gradient(to bottom, rgba(0,0,0,.55), transparent 30%);
        }
        .wedo-hero-award {
          position: absolute;
          top: 70px;
          right: 4%;
          width: 68px;
          height: auto;
          filter: drop-shadow(0 8px 22px rgba(0,0,0,.45));
        }
        .wedo-hero-copy { position: relative; }
        .wedo-hero-tag {
          display: flex;
          align-items: center;
          flex-wrap: wrap;
          gap: .6em;
          color: #caa193;
          font-size: clamp(16px, 2vw, 26px);
          letter-spacing: .06em;
          line-height: 1.4;
          margin: 0 0 12px;
        }
        .wedo-hero-tag span:last-child { font-size: .58em; letter-spacing: .15em; }
        #wedo-hero-title {
          margin: 0;
          font-size: clamp(24px, 7vw, 38px);
          line-height: 1.17;
          font-weight: 400;
          letter-spacing: .015em;
        }
        #wedo-hero-title span { display: block; }
        .wedo-hero-description {
          margin: 16px 0 0;
          max-width: 72ch;
          color: #e5e7eb;
          font-size: clamp(13px, 1.4vw, 18px);
          line-height: 1.6;
        }
        .wedo-hero-actions {
          display: grid;
          grid-template-columns: 1.65fr 1fr;
          gap: 8px;
          margin-top: 22px;
        }
        .wedo-hero-actions a {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          gap: .5em;
          min-height: 46px;
          padding: 10px 6px;
          border: 1px solid rgba(255,255,255,.75);
          border-radius: 4px;
          background: rgba(18,18,18,.42);
          color: white;
          font-size: clamp(12px, 2.9vw, 14px);
          line-height: 1.35;
          text-wrap: balance;
          transition: background-color .25s, border-color .25s;
        }
        .wedo-hero-actions a:first-child {
          background: #caa193;
          color: #121212;
          border-color: #caa193;
          font-weight: 700;
        }
        .wedo-hero-actions a:first-child:hover { background: #a0624d; color: white; border-color: #a0624d; }
        .wedo-hero-actions a:last-child:hover { background: #121212; border-color: #caa193; }
        .wedo-hero-actions a:focus-visible { outline: 2px solid white; outline-offset: 4px; }
        @media (min-width: 640px) {
          .wedo-hero { min-height: 520px; padding-block: 215px 44px; }
          .wedo-hero-award { width: 95px; top: 76px; }
          .wedo-hero-actions { display: flex; gap: 14px; margin-top: 28px; }
          .wedo-hero-actions a { padding: 14px 24px; }
        }
        @media (min-width: 1024px) {
          .wedo-hero { min-height: clamp(600px, 52vw, 700px); padding-block: 298px 56px; }
          .wedo-hero-award { width: clamp(125px, 10vw, 140px); top: 96px; }
          #wedo-hero-title { font-size: clamp(34px, 3.5vw, 56px); }
          #wedo-hero-title span { display: inline; }
          .wedo-hero-actions a { font-size: 16px; padding: 16px 28px; }
        }
      `}</style>
    </section>
  );
}
