"use client";

import {
  FaChartLine,
  FaGraduationCap,
  FaHandshake,
  FaHeartPulse,
} from "react-icons/fa6";
import { MdGroupWork } from "react-icons/md";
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

  const areas = [
    { id: "rapidResponse", label: t.home.hero.areas.rapidResponse, icon: FaChartLine },
    { id: "educationSkills", label: t.home.hero.areas.educationSkills, icon: FaGraduationCap },
    { id: "healthWellbeing", label: t.home.hero.areas.healthWellbeing, icon: FaHeartPulse },
  ];

  return (
    <section
      id="home-impact"
      aria-label={`${t.home.hero.commitmentsTitle} and ${t.home.hero.areasTitle}`}
      className="border-b border-[#D9E2EC] bg-[#F7FAFC]"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-6 py-12 md:grid-cols-2 sm:px-8 sm:py-16 lg:px-12">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#174A70]">
            {t.home.hero.commitmentsTitle}
          </h2>
          <ul className="mt-5 space-y-4">
            {commitments.map(({ id, label, detail, icon: Icon }) => (
              <li key={id} className="flex items-start gap-3">
                <Icon className="mt-0.5 shrink-0 text-base text-[#009EDB]" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-[#174A70]">{label}</p>
                  <p className={`mt-1 text-xs text-[#627D98] ${isBn ? "leading-relaxed" : "leading-5"}`}>
                    {detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-[0.12em] text-[#174A70]">
            {t.home.hero.areasTitle}
          </h2>
          <ul className="mt-5 divide-y divide-[#D9E2EC] border-y border-[#D9E2EC]">
            {areas.map(({ id, label, icon: Icon }, index) => (
              <li key={id} className="flex items-center gap-3 py-3">
                <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-[#EAF6FB] text-[#009EDB]">
                  <Icon aria-hidden="true" />
                </span>
                <p className="flex-1 text-sm font-semibold text-[#174A70]">{label}</p>
                <span className="text-xs font-medium tabular-nums text-[#627D98]">
                  0{index + 1}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
