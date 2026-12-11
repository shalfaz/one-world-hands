"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  FaArrowRight,
  FaChevronLeft,
  FaChevronRight,
} from "react-icons/fa6";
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
    }, 6500);

    return () => window.clearInterval(timer);
  }, [isPaused, slides.length]);

  const goToSlide = (index: number) => {
    setActiveSlide((index + slides.length) % slides.length);
  };

  return (
    <section
      aria-label={t.home.hero.sliderLabel}
      aria-roledescription={t.home.hero.sliderRole}
      className="relative min-h-[85vh] overflow-hidden bg-[#082A45] text-white"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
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

      <div className="relative mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 pb-32 pt-20 sm:px-8 lg:px-12">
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
            <p className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-semibold tracking-[0.14em] text-white backdrop-blur-sm sm:text-sm">
              <span className="h-2 w-2 rounded-full bg-[#39C5F4]" aria-hidden="true" />
              {slide.badge}
            </p>
            <h1
              className={`mt-7 max-w-3xl text-4xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl ${
                isBn ? "leading-[1.25]" : "leading-[1.04]"
              }`}
            >
              {slide.title}
            </h1>
            <p
              className={`mt-6 max-w-2xl text-lg text-white/90 sm:text-xl ${
                isBn ? "leading-relaxed" : "leading-8"
              }`}
            >
              {slide.description}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                href={slide.primaryHref}
                tabIndex={index === activeSlide ? 0 : -1}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#0099D6] px-7 text-sm font-semibold text-white transition-colors hover:bg-[#0088be] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082A45]"
              >
                {slide.primary}
                <FaArrowRight aria-hidden="true" className="text-xs" />
              </Link>
              <Link
                href={slide.secondaryHref}
                tabIndex={index === activeSlide ? 0 : -1}
                className="inline-flex h-12 items-center justify-center rounded-full border border-white/60 bg-white/10 px-7 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#082A45]"
              >
                {slide.secondary}
              </Link>
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-x-0 bottom-0 mx-auto flex max-w-7xl items-center justify-between px-6 pb-7 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label={t.home.hero.previousSlide}
            onClick={() => goToSlide(activeSlide - 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaChevronLeft aria-hidden="true" className="text-sm" />
          </button>
          <button
            type="button"
            aria-label={t.home.hero.nextSlide}
            onClick={() => goToSlide(activeSlide + 1)}
            className="grid h-11 w-11 place-items-center rounded-full border border-white/35 bg-white/10 text-white backdrop-blur-sm transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaChevronRight aria-hidden="true" className="text-sm" />
          </button>
          <div className="ml-2 flex items-center gap-2" aria-label={t.home.hero.slideNavigation}>
            {slides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`${t.home.hero.goToSlide} ${index + 1}`}
                aria-current={index === activeSlide ? "true" : undefined}
                onClick={() => goToSlide(index)}
                className={`h-2.5 rounded-full transition-all ${
                  index === activeSlide
                    ? "w-8 bg-white"
                    : "w-2.5 bg-white/50 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </div>
        <p className="text-xs font-medium tracking-[0.16em] text-white/80 sm:text-sm" aria-live="polite">
          0{activeSlide + 1} <span className="px-1 text-white/50">/</span> 0{slides.length}
        </p>
      </div>
    </section>
  );
}
