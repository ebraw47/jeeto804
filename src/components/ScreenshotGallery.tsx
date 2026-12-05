"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";

type Shot = {
  src: string;
  alt: string;
  title: string;
  width: number;
  height: number;
};

export default function ScreenshotGallery({ items }: { items: readonly Shot[] }) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const goTo = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const slides = el.querySelectorAll<HTMLElement>("[data-slide]");
    const target = slides[index];
    if (!target) return;
    target.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    setActive(index);
  }, []);

  const scrollByDir = useCallback(
    (dir: -1 | 1) => {
      const next = (active + dir + items.length) % items.length;
      goTo(next);
    },
    [active, goTo, items.length],
  );

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const onScroll = () => {
      const slides = [...el.querySelectorAll<HTMLElement>("[data-slide]")];
      if (!slides.length) return;
      const mid = el.scrollLeft + el.clientWidth / 2;
      let best = 0;
      let bestDist = Infinity;
      slides.forEach((slide, i) => {
        const center = slide.offsetLeft + slide.offsetWidth / 2;
        const dist = Math.abs(center - mid);
        if (dist < bestDist) {
          bestDist = dist;
          best = i;
        }
      });
      setActive(best);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 flex items-center pl-1 sm:pl-0">
        <button
          type="button"
          onClick={() => scrollByDir(-1)}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-secondary/90 text-accent shadow-lg backdrop-blur-sm transition hover:bg-card"
          aria-label="Previous screenshot"
        >
          ←
        </button>
      </div>
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 flex items-center pr-1 sm:pr-0">
        <button
          type="button"
          onClick={() => scrollByDir(1)}
          className="pointer-events-auto flex h-10 w-10 items-center justify-center rounded-full border border-accent/40 bg-secondary/90 text-accent shadow-lg backdrop-blur-sm transition hover:bg-card"
          aria-label="Next screenshot"
        >
          →
        </button>
      </div>

      <div
        ref={scrollerRef}
        className="screenshot-scroller -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-12 pb-3 sm:mx-0 sm:gap-6 sm:px-14"
      >
        {items.map((shot, index) => (
          <figure
            key={shot.src}
            data-slide
            className={`w-[58vw] max-w-[210px] shrink-0 snap-center transition duration-300 sm:w-[220px] sm:max-w-[220px] ${
              active === index ? "scale-100 opacity-100" : "scale-[0.94] opacity-70"
            }`}
          >
            <div className="phone-frame mx-auto max-w-[210px] sm:max-w-[220px]">
              <span aria-hidden="true" className="phone-frame__side phone-frame__side--left" />
              <span aria-hidden="true" className="phone-frame__side phone-frame__side--right" />
              <div aria-hidden="true" className="phone-frame__notch">
                <span className="phone-frame__speaker" />
                <span className="phone-frame__camera" />
              </div>
              <div className="phone-frame__screen">
                <Image
                  src={shot.src}
                  alt={shot.alt}
                  title={shot.title}
                  width={shot.width}
                  height={shot.height}
                  className="h-auto w-full object-cover object-top"
                  loading={index === 0 ? "eager" : "lazy"}
                  quality={85}
                  sizes="(max-width: 640px) 58vw, 220px"
                />
              </div>
              <span aria-hidden="true" className="phone-frame__home" />
            </div>
            <figcaption className="mt-3 text-center text-xs font-semibold text-gray-200 sm:text-sm">
              {shot.title}
            </figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-4 flex items-center justify-center gap-2">
        {items.map((shot, index) => (
          <button
            key={shot.src}
            type="button"
            aria-label={`Go to ${shot.title}`}
            aria-current={active === index}
            onClick={() => goTo(index)}
            className={`h-2.5 rounded-full transition-all ${
              active === index
                ? "w-6 bg-accent"
                : "w-2.5 bg-accent/35 hover:bg-accent/60"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
