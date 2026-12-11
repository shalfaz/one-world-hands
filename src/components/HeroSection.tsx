"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { FaArrowRight } from "react-icons/fa6";
import { useLanguage } from "@/context/LanguageContext";

const slideImages = [
  "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=2400&q=85",
  "https://images.unsplash.com/photo-1531206715517-5c0ba140b2b8?auto=format&fit=crop&w=2400&q=85",
];

export default function HeroSection() {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";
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
      primary: t.home.hero.slides.community.primary,
      secondary: t.home.hero.slides.community.secondary,
      primaryHref: "/programs",
      secondaryHref: "#quick-donation",
    },
    {
      id: "sustainable-impact",
      badge: t.home.hero.slides.impact.badge,
      title: t.home.hero.slides.impact.title,
      description: t.home.hero.slides.impact.description,
      primary: t.home.hero.slides.impact.primary,
      secondary: t.home.hero.slides.impact.secondary,
      primaryHref: "#home-impact",
      secondaryHref: "/contact",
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
        className="absolute inset-0 bg-gradient-to-r from-[#082A45]/90 via-[#082A45]/65 to-transparent"
        aria-hidden="true"
      />
      <div
        className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#082A45]/45 to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto flex h-full max-w-7xl items-center px-4 pb-16 pt-16 sm:px-8 md:pb-32 sm:pt-20 lg:px-12">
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
            <p className="inline-flex whitespace-nowrap items-center gap-2 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-semibold tracking-[0.14em] text-white backdrop-blur-sm sm:px-4 sm:py-2 sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#39C5F4]" aria-hidden="true" />
              {slide.badge}
            </p>
            <h1
              className={`mt-5 max-w-3xl text-2xl font-bold leading-tight tracking-tight text-white sm:mt-7 sm:text-3xl md:text-4xl lg:text-[42px] ${
                isBn ? "leading-[1.25]" : ""
              }`}
            >
              {slide.title}
            </h1>
            <p
              className={`mt-4 max-w-2xl text-lg text-white/90 sm:mt-6 sm:text-xl ${
                isBn ? "leading-relaxed" : "leading-8"
              }`}
            >
              {slide.description}
            </p>
            <div className="mt-6 flex flex-col gap-2 sm:mt-9 sm:flex-row sm:gap-3">
              <Link
                href={slide.primaryHref}
                tabIndex={index === activeSlide ? 0 : -1}
                className="inline-flex min-h-10 items-center justify-center gap-2 rounded-full bg-[#0099D6] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0088be] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082A45] sm:h-12 sm:px-7 sm:py-0"
              >
                {slide.primary}
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </Link>
              <Link
                href={slide.secondaryHref}
                tabIndex={index === activeSlide ? 0 : -1}
                className="inline-flex min-h-10 items-center justify-center rounded-full border border-white/60 bg-white/10 px-5 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082A45] sm:h-12 sm:px-7 sm:py-0"
              >
                {slide.secondary}
              </Link>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
