"use client";

import {
  FaArrowRight,
  FaBullseye,
  FaChartLine,
  FaEye,
  FaHandshake,
} from "react-icons/fa6";
import { MdGroupWork } from "react-icons/md";
import { LuShieldCheck } from "react-icons/lu";
import { useLanguage } from "@/context/LanguageContext";

export default function HomeCommitmentsSection() {
  const { lang, t } = useLanguage();
  const isBn = lang === "bn";

  const commitments = [
    {
      id: "dignity",
      label: t.home.hero.commitments.dignityLabel,
      detail: t.home.hero.commitments.dignityDetail,
      icon: FaHandshake,
    },
    {
      id: "community",
      label: t.home.hero.commitments.communityLabel,
      detail: t.home.hero.commitments.communityDetail,
      icon: MdGroupWork,
    },
    {
      id: "accountable",
      label: t.home.hero.commitments.accountableLabel,
      detail: t.home.hero.commitments.accountableDetail,
      icon: FaChartLine,
    },
  ];

  return (
    <section
      id="home-impact"
      aria-label={`${t.home.about.eyebrow} and ${t.home.hero.commitmentsTitle}`}
      className="bg-white"
    >
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0099D6]">
            {t.home.about.eyebrow}
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-[#174A70] sm:text-4xl">
            {t.home.about.title}
          </h2>
          <p className={`mt-4 text-base text-slate-600 ${isBn ? "leading-relaxed" : "leading-7"}`}>
            {t.home.about.intro}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 md:grid-cols-3">
          <article className="h-full rounded-xl border border-slate-200/70 border-l-2 border-l-[#0099D6] border-t-[3px] border-t-[#0099D6] bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#E4F6FC] text-[#0099D6]">
                <FaEye aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-[#174A70]">
                {t.home.about.visionLabel}
              </h3>
            </div>
            <p className={`mt-4 text-sm text-slate-600 ${isBn ? "leading-relaxed" : "leading-6"}`}>
              {t.home.about.visionBody}
            </p>
          </article>

          <article className="h-full rounded-xl border border-slate-200/70 border-l-2 border-l-[#0099D6] border-t-[3px] border-t-[#0B3B60] bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#EAF1F6] text-[#174A70]">
                <FaBullseye aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold text-[#174A70]">
                {t.home.about.missionLabel}
              </h3>
            </div>
            <p className={`mt-4 text-sm text-slate-600 ${isBn ? "leading-relaxed" : "leading-6"}`}>
              {t.home.about.missionBody}
            </p>
          </article>

          <article className="h-full rounded-xl border border-slate-200/70 border-l-2 border-l-[#0099D6] border-t-[3px] border-t-[#0099D6] bg-white p-6">
            <div className="flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-[#E4F6FC] text-[#0099D6]">
                <LuShieldCheck aria-hidden="true" />
              </span>
              <h3 className="text-base font-semibold tracking-tight text-[#174A70]">
                {t.home.hero.commitmentsTitle}
              </h3>
            </div>
            <ul className="mt-5 space-y-4">
              {commitments.map(({ id, label, detail, icon: Icon }) => (
                <li key={id} className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-white text-[#0099D6] shadow-sm ring-1 ring-[#0099D6]/10">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-[#174A70]">{label}</p>
                    <p className={`mt-0.5 text-xs text-[#627D98] ${isBn ? "leading-relaxed" : "leading-5"}`}>
                      {detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </article>
        </div>

        <a
          href="/about-us"
          className="mx-auto mt-8 flex w-fit items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-2.5 text-sm font-medium text-slate-800 shadow-sm transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0099D6] focus-visible:ring-offset-2"
        >
          {t.home.about.knowMore}
          <FaArrowRight aria-hidden="true" className="text-xs" />
        </a>
      </div>
    </section>
  );
}
