"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const slides = [
  { src: "/hero/fiorelli.jpg", alt: "Fiorelli Beautiful — shop now" },
  { src: "/hero/super-sale.jpg", alt: "Super Sale: up to 70% off" },
  { src: "/hero/main-sale.jpg", alt: "Up to 75% off with free shipping" },
];

const sideBanners = [
  { src: "/hero/handbags.jpg", alt: "Shop online exclusives: handbags" },
  { src: "/hero/collection.jpg", alt: "New trend collection" },
  { src: "/hero/fashion-sale.jpg", alt: "New collection: sale off 50 percent" },
];

export default function Hero() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 2000);
    return () => window.clearInterval(timer);
  }, [paused]);

  const showSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section aria-label="Featured promotions" className="bg-white px-4 py-6 sm:py-8">
      <div className="mx-auto grid max-w-[1054px] lg:max-w-[1200px] grid-cols-1 gap-4 md:grid-cols-[2.08fr_1fr] md:gap-6">
        <div
          className="card-hover overflow-hidden rounded-[14px] bg-white shadow-[0_12px_30px_rgba(0,0,0,0.06)]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocus={() => setPaused(true)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
          }}
        >
          <div className="relative aspect-[2.166/1] w-full overflow-hidden">
            <Image
              key={slides[activeSlide].src}
              src={slides[activeSlide].src}
              alt={slides[activeSlide].alt}
              fill
              priority={activeSlide === 0}
              sizes="(max-width: 767px) 100vw, 66vw"
              className="hero-slide-in object-cover"
            />
          </div>
          <div className="flex h-[66px] items-center justify-between px-5 sm:px-6">
            <div className="flex items-center gap-2.5" aria-label={`Slide ${activeSlide + 1} of ${slides.length}`}>
              {slides.map((slide, index) => (
                <button
                  key={slide.src}
                  type="button"
                  onClick={() => showSlide(index)}
                  aria-label={`Show slide ${index + 1}`}
                  aria-current={activeSlide === index ? "true" : undefined}
                  className={`grid h-[18px] w-[18px] place-items-center rounded-full ${activeSlide === index ? "border border-[#ef5b19]" : ""}`}
                >
                  <span className={`rounded-full ${activeSlide === index ? "h-2 w-2 bg-[#ef5b19]" : "h-[9px] w-[9px] bg-[#eeeeee]"}`} />
                </button>
              ))}
            </div>
            <div className="flex gap-3">
              <button type="button" onClick={() => showSlide(activeSlide - 1)} aria-label="Previous promotion" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#333] shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#ef5b19] hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              <button type="button" onClick={() => showSlide(activeSlide + 1)} aria-label="Next promotion" className="grid h-10 w-10 place-items-center rounded-full bg-white text-[#333] shadow-[0_2px_12px_rgba(0,0,0,0.08)] transition-colors hover:bg-[#ef5b19] hover:text-white">
                <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className="h-4 w-4"><path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:grid-cols-1">
          {sideBanners.map((banner) => (
            <div key={banner.src} className="card-hover relative aspect-[2.85/1] overflow-hidden rounded-[14px]">
              <Image src={banner.src} alt={banner.alt} fill sizes="(max-width: 767px) 100vw, 32vw" className="object-cover" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
