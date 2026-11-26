"use client";

import { useState } from "react";

const newsData = {
  ar: [
    {
      category: "اختراقات",
      title: "تقرير تجريبي: كيف تتعامل المؤسسات مع مخاطر تسريب البيانات؟",
      desc: "نظرة تعليمية على الاستجابة للحوادث، تقليل الأضرار، وأهمية حماية المعلومات الحساسة.",
      date: "26 نوفمبر 2026",
      label: "تحليل",
      color: "border-red-500/30 text-red-400",
    },
    {
      category: "ثغرات",
      title: "فهم الثغرات الأمنية وأهمية تحديث الأنظمة",
      desc: "لماذا تمثل تحديثات البرمجيات خط الدفاع الأول، وكيف تساعد إدارة الثغرات على تقليل المخاطر؟",
      date: "26 نوفمبر 2026",
      label: "توعية",
      color: "border-yellow-500/30 text-yellow-400",
    },
    {
      category: "الذكاء الاصطناعي",
      title: "الذكاء الاصطناعي وتطور التهديدات الرقمية",
      desc: "استكشاف الاستخدامات الأمنية للذكاء الاصطناعي والتحديات الجديدة التي يفرضها.",
      date: "25 نوفمبر 2026",
      label: "تقنية",
      color: "border-purple-500/30 text-purple-400",
    },
    {
      category: "أمن المعلومات",
      title: "المصادقة متعددة العوامل: طبقة حماية إضافية",
      desc: "تعرف على كيفية تعزيز حماية الحسابات باستخدام أكثر من وسيلة للتحقق من الهوية.",
      date: "25 نوفمبر 2026",
      label: "دليل",
      color: "border-green-500/30 text-green-400",
    },
    {
      category: "اختراقات",
      title: "ماذا يحدث بعد اكتشاف حادثة أمنية؟",
      desc: "مراحل التعامل مع الحوادث الرقمية، من اكتشاف المشكلة إلى التعافي وتقييم الأضرار.",
      date: "24 نوفمبر 2026",
      label: "تحليل",
      color: "border-red-500/30 text-red-400",
    },
    {
      category: "ثغرات",
      title: "ما هو التصحيح الأمني وكيف يعمل؟",
      desc: "شرح مبسط لدور التصحيحات الأمنية في إصلاح نقاط الضعف في البرمجيات.",
      date: "24 نوفمبر 2026",
      label: "تعليمي",
      color: "border-yellow-500/30 text-yellow-400",
    },
  ],
  en: [
    {
      category: "Breaches",
      title: "Demo Report: How Organizations Handle Data Breach Risks",
      desc: "An educational overview of incident response, damage reduction and protecting sensitive information.",
      date: "November 26, 2026",
      label: "Analysis",
      color: "border-red-500/30 text-red-400",
    },
    {
      category: "Vulnerabilities",
      title: "Understanding Vulnerabilities and System Updates",
      desc: "Why software updates are a first line of defense and how vulnerability management reduces risks.",
      date: "November 26, 2026",
      label: "Awareness",
      color: "border-yellow-500/30 text-yellow-400",
    },
    {
      category: "AI Security",
      title: "Artificial Intelligence and Evolving Cyber Threats",
      desc: "Exploring AI security applications and the new challenges it introduces.",
      date: "November 25, 2026",
      label: "Technology",
      color: "border-purple-500/30 text-purple-400",
    },
    {
      category: "Information Security",
      title: "Multi-Factor Authentication: An Extra Layer of Protection",
      desc: "Learn how multiple verification methods can strengthen account security.",
      date: "November 25, 2026",
      label: "Guide",
      color: "border-green-500/30 text-green-400",
    },
    {
      category: "Breaches",
      title: "What Happens After a Security Incident?",
      desc: "Incident response stages, from detection and containment to recovery and review.",
      date: "November 24, 2026",
      label: "Analysis",
      color: "border-red-500/30 text-red-400",
    },
    {
      category: "Vulnerabilities",
      title: "What Is a Security Patch?",
      desc: "A simple explanation of how security patches fix weaknesses in software.",
      date: "November 24, 2026",
      label: "Learning",
      color: "border-yellow-500/30 text-yellow-400",
    },
  ],
};

export default function NewsPage() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const ar = lang === "ar";

  const categories = ar
    ? ["الكل", "اختراقات", "ثغرات", "الذكاء الاصطناعي", "أمن المعلومات"]
    : ["All", "Breaches", "Vulnerabilities", "AI Security", "Information Security"];

  const [filter, setFilter] = useState(categories[0]);

  const items = newsData[lang];
  const filtered = items.filter(
    (item) => filter === categories[0] || item.category === filter
  );

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#050816] text-white"
    >
      <div className="pointer-events-none fixed inset-0">
        <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute left-0 top-1/2 h-96 w-96 rounded-full bg-red-500/5 blur-[120px]" />
      </div>

      <header className="relative z-10 border-b border-white/10 bg-[#050816]/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="/" className="text-xl font-black tracking-wider">
            <span className="text-blue-400">CYBER</span>NEX
            <span className="text-red-500"> DZ</span>
          </a>

          <button
            onClick={() => {
              setLang(ar ? "en" : "ar");
              setFilter(ar ? "All" : "الكل");
            }}
            className="rounded-lg border border-blue-400/30 px-4 py-2 text-sm text-blue-300 hover:bg-blue-500/10"
          >
            {ar ? "EN | English" : "AR | العربية"}
          </button>
        </div>
      </header>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16 md:py-24">
        <div className="mb-5 flex items-center gap-3">
          <span className="h-1 w-10 rounded-full bg-red-500" />
          <span className="text-xs font-bold tracking-[0.25em] text-red-400">
            CYBER SECURITY NEWS
          </span>
        </div>

        <h1 className="text-4xl font-black md:text-6xl">
          {ar ? "المشهد الأمني" : "Cyber Intelligence"}
          <span className="mt-3 block text-blue-400">
            {ar ? "في العالم الرقمي" : "News & Analysis"}
          </span>
        </h1>

        <p className="mt-7 max-w-2xl text-base leading-8 text-gray-400 md:text-lg">
          {ar
            ? "تابع آخر التطورات في الأمن السيبراني، الاختراقات، الثغرات، والتهديدات الرقمية من خلال محتوى تحليلي وتوعوي."
            : "Stay informed about cybersecurity incidents, vulnerabilities, digital threats and security developments through informative analysis."}
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl border border-white/10 bg-[#0b1225] p-5">
            <div className="text-xs text-gray-500">
              {ar ? "تغطية" : "Coverage"}
            </div>
            <div className="mt-3 text-lg font-bold text-blue-400">
              {ar ? "تهديدات رقمية" : "Digital Threats"}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0b1225] p-5">
            <div className="text-xs text-gray-500">
              {ar ? "محتوى" : "Content"}
            </div>
            <div className="mt-3 text-lg font-bold text-red-400">
              {ar ? "تحليل وتوعية" : "Analysis & Awareness"}
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#0b1225] p-5">
            <div className="text-xs text-gray-500">
              {ar ? "منهج" : "Approach"}
            </div>
            <div className="mt-3 text-lg font-bold text-green-400">
              {ar ? "مصادر موثوقة" : "Trusted Sources"}
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 border-y border-red-500/20 bg-red-950/10 px-5 py-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-500/10 text-red-400">
              !
            </span>
            <div>
              <div className="text-xs font-bold tracking-widest text-red-400">
                {ar ? "تنبيه تحريري" : "EDITORIAL NOTICE"}
              </div>
              <div className="mt-1 font-bold">
                {ar ? "مساحة الأخبار العاجلة" : "Breaking News Desk"}
              </div>
            </div>
          </div>

          <p className="text-sm leading-7 text-gray-400 sm:mr-auto sm:ml-auto">
            {ar
              ? "ستعرض هنا الحوادث الأمنية العاجلة بعد التحقق من المصادر."
              : "Verified cybersecurity incidents and breaking updates will appear here."}
          </p>
        </div>
      </section>

      <section className="relative z-10 mx-auto max-w-7xl px-5 py-16">
        <div className="mb-8">
          <h2 className="text-2xl font-black">
            {ar ? "تصفح حسب التصنيف" : "Browse Categories"}
          </h2>
          <p className="mt-3 text-sm text-gray-500">
            {ar ? "اختر المجال الذي يهمك" : "Choose a topic of interest"}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`rounded-xl border px-4 py-3 text-sm transition ${
                filter === c
                  ? "border-blue-500 bg-blue-600 text-white"
                  : "border-white/10 bg-[#0b1225] text-gray-400 hover:border-blue-400/40 hover:text-white"
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="mb-10 mt-14 flex items-center justify-between">
          <h2 className="text-2xl font-black">
            {ar ? "آخر المستجدات" : "Latest Updates"}
          </h2>
          <span className="text-sm text-blue-400">
            {filtered.length} {ar ? "مواضيع" : "Topics"}
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item, i) => (
            <article
              key={item.title}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-[#0b1225] transition hover:-translate-y-1 hover:border-blue-400/30"
            >
              <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/5 bg-gradient-to-br from-[#0d1c38] to-[#050816]">
                <div className="absolute h-32 w-32 rounded-full bg-blue-500/10 blur-3xl" />
                <div className="relative text-6xl font-black text-blue-400/30">
                  0{i + 1}
                </div>
                <div className="absolute bottom-4 right-4 rounded-lg border border-white/10 bg-[#050816]/80 px-3 py-2 text-xs text-gray-400">
                  CYBERNEX DZ
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`rounded-full border px-3 py-1 text-xs ${item.color}`}
                  >
                    {item.category}
                  </span>
                  <span className="text-xs text-gray-500">{item.date}</span>
                </div>

                <h3 className="mt-5 text-xl font-bold leading-8 transition group-hover:text-blue-400">
                  {item.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-gray-400">
                  {item.desc}
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <span className="text-xs font-bold tracking-widest text-blue-400">
                    {item.label}
                  </span>
                  <span className="float-left text-blue-400">↗</span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="py-12 text-center text-gray-500">
            {ar ? "لا توجد مواضيع في هذا التصنيف." : "No topics in this category."}
          </p>
        )}
      </section>

      <footer className="relative z-10 border-t border-white/10 px-5 py-10 text-center text-sm text-gray-500">
        <a href="/" className="font-black tracking-wider">
          <span className="text-blue-400">CYBER</span>NEX
          <span className="text-red-500"> DZ</span>
        </a>
        <p className="mt-4">
          {ar
            ? "المعرفة سلاحك الأول في العالم الرقمي."
            : "Knowledge is your first weapon in the digital world."}
        </p>
      </footer>
    </main>
  );
}
