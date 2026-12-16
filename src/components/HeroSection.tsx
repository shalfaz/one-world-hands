"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

const slideImages = [
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2400&q=85",
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2400&q=85",
];

export default function HeroSection() {
  const { t } = useLanguage();
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const mouseStartX = useRef<number | null>(null);
  const touchStartX = useRef<number | null>(null);
  const lastTouchAt = useRef(0);
  const suppressClick = useRef(false);

  const slides = [
    {
      id: "community-support",
      badge: t.home.hero.slides.community.badge,
      title: t.home.hero.slides.community.title,
      description: t.home.hero.slides.community.description,
    },
    {
      id: "sustainable-impact",
      badge: t.home.hero.slides.impact.badge,
      title: t.home.hero.slides.impact.title,
      description: t.home.hero.slides.impact.description,
    },
  ];

  useEffect(() => {
    if (isPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 4000);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  const isInteractiveTarget = (target: EventTarget | null) =>
    target instanceof Element &&
    Boolean(target.closest("a, button, input, select, textarea"));

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    lastTouchAt.current = Date.now();
    touchStartX.current = isInteractiveTarget(event.target)
      ? null
      : event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;

    const delta = event.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 50) {
      goToSlide(activeSlide + (delta < 0 ? 1 : -1));
    }
  };

  return (
    <section
      aria-label={t.home.hero.sliderLabel}
      aria-roledescription={t.home.hero.sliderRole}
      className="relative h-[460px] min-h-[76vh] overflow-hidden bg-[#082A45] text-white sm:h-[500px] md:h-[560px] md:min-h-0"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onMouseDown={(event) => {
        mouseStartX.current = isInteractiveTarget(event.target)
          ? null
          : event.clientX;
      }}
      onMouseUp={(event) => {
        if (mouseStartX.current === null) return;

        const delta = event.clientX - mouseStartX.current;
        mouseStartX.current = null;
        if (Math.abs(delta) > 50) {
          suppressClick.current = true;
          goToSlide(activeSlide + (delta < 0 ? 1 : -1));
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={(event) => {
        if (suppressClick.current) {
          suppressClick.current = false;
          event.preventDefault();
          return;
        }
        if (
          Date.now() - lastTouchAt.current < 800 ||
          event.detail === 0 ||
          isInteractiveTarget(event.target)
        ) {
          return;
        }
        goToSlide(activeSlide + 1);
      }}
    >
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          aria-hidden={index !== activeSlide}
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
            index === activeSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{ backgroundImage: `url("${slideImages[index]}")` }}
        />
      ))}
      <div
        className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/85 via-[#0A2540]/45 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#082A45]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 py-8 sm:px-8 sm:pt-20 md:pb-32 lg:px-12">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            aria-hidden={index !== activeSlide}
            className={`max-w-3xl transition-all duration-700 ${
              index === activeSlide
                ? "translate-y-0 opacity-100"
                : "pointer-events-none absolute translate-y-3 opacity-0"
            }`}
          >
            <p className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white backdrop-blur-sm sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#39C5F4]" aria-hidden="true" />
              {slide.badge}
            </p>
            <h2 className="mt-4 max-w-xl text-xl font-bold leading-snug text-white sm:text-2xl md:text-3xl">
              {slide.title}
            </h2>
            <p className="mt-3 max-w-lg text-xs leading-relaxed text-white/85 sm:text-sm md:text-base">
              {slide.description}
            </p>
          </div>
        ))}
      </div>

    </section>
  );
}
