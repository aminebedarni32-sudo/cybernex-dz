"use client";

import { useState } from "react";

export default function Home() {
  const [lang, setLang] = useState<"ar" | "en">("ar");
  const ar = lang === "ar";

  const sections = ar
    ? [
        {
          n: "01",
          icon: "◈",
          title: "الأخبار الأمنية",
          desc: "تابع أحدث الاختراقات والثغرات والهجمات السيبرانية من مصادر موثوقة.",
          tag: "THREAT INTELLIGENCE",
          color: "text-red-400",
        },
        {
          n: "02",
          icon: "⌘",
          title: "أكاديمية Cyber",
          desc: "تعلم الأمن السيبراني خطوة بخطوة، من أساسيات الشبكات إلى التخصص.",
          tag: "LEARNING",
          color: "text-blue-400",
        },
        {
          n: "03",
          icon: "⚒",
          title: "مختبر الأدوات",
          desc: "اكتشف أدوات الأمن السيبراني مفتوحة المصدر وتعرّف على استخداماتها.",
          tag: "OPEN SOURCE",
          color: "text-cyan-400",
        },
        {
          n: "04",
          icon: "◉",
          title: "الوعي الرقمي",
          desc: "نصائح عملية لحماية بياناتك وأجهزتك وحساباتك على الإنترنت.",
          tag: "CYBER AWARENESS",
          color: "text-green-400",
        },
      ]
    : [
        {
          n: "01",
          icon: "◈",
          title: "Security News",
          desc: "Follow the latest breaches, vulnerabilities and cyber threats from trusted sources.",
          tag: "THREAT INTELLIGENCE",
          color: "text-red-400",
        },
        {
          n: "02",
          icon: "⌘",
          title: "Cyber Academy",
          desc: "Learn cybersecurity step by step, from networking fundamentals to specialization.",
          tag: "LEARNING",
          color: "text-blue-400",
        },
        {
          n: "03",
          icon: "⚒",
          title: "Tools Lab",
          desc: "Discover open-source security tools and learn how they work.",
          tag: "OPEN SOURCE",
          color: "text-cyan-400",
        },
        {
          n: "04",
          icon: "◉",
          title: "Digital Awareness",
          desc: "Practical advice to protect your data, devices and online accounts.",
          tag: "CYBER AWARENESS",
          color: "text-green-400",
        },
      ];

  return (
    <main
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#050816] text-white"
    >
      {/* Background */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-600/10 blur-[120px]" />
        <div className="absolute right-0 top-[40%] h-[350px] w-[350px] rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(rgba(59,130,246,.5)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,.5)_1px,transparent_1px)] [background-size:40px_40px]" />
      </div>

      {/* Header */}
      <header className="relative z-10 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <a href="#" className="text-xl font-black tracking-wider">
            <span className="text-blue-400">CYBER</span>NEX
            <span className="text-red-500"> DZ</span>
          </a>

          <button
            onClick={() => setLang(ar ? "en" : "ar")}
            className="rounded-lg border border-blue-400/30 bg-blue-500/5 px-4 py-2 text-sm text-blue-300 transition hover:bg-blue-500/20"
          >
            {ar ? "EN | English" : "AR | العربية"}
          </button>
        </div>

        <nav className="mx-auto flex max-w-7xl gap-7 overflow-x-auto px-5 pb-4 text-sm text-gray-400">
          {(ar
            ? ["الرئيسية", "الأخبار", "الأكاديمية", "الأدوات", "الوعي الرقمي"]
            : ["Home", "News", "Academy", "Tools", "Awareness"]
          ).map((item, i) => (
            <a
              key={item}
              href={i === 0 ? "#" : "#explore"}
              className="whitespace-nowrap transition hover:text-blue-400"
            >
              {item}
            </a>
          ))}
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 md:grid-cols-2 md:py-28">
        <div>
          <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-blue-400/20 bg-blue-500/10 px-4 py-2 text-xs text-blue-300">
            <span className="h-2 w-2 animate-pulse rounded-full bg-green-400" />
            {ar
              ? "منصة المعرفة والأمن السيبراني"
              : "CYBERSECURITY & KNOWLEDGE PLATFORM"}
          </div>

          <h1 className="text-4xl font-black leading-[1.4] md:text-6xl md:leading-tight">
            {ar ? (
              <>
                عالم رقمي
                <span className="block text-blue-400">أكثر أماناً.</span>
                يبدأ من المعرفة.
              </>
            ) : (
              <>
                A safer digital
                <span className="block text-blue-400">world.</span>
                Begins with knowledge.
              </>
            )}
          </h1>

          <p className="mt-7 max-w-xl text-base leading-8 text-gray-400 md:text-lg">
            {ar
              ? "اكتشف الأخبار الأمنية، تعلّم مهارات الحماية الرقمية، واستكشف أدوات وتقنيات الأمن السيبراني في منصة واحدة."
              : "Explore security news, learn digital protection skills, and discover cybersecurity tools and technologies in one place."}
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#explore"
              className="rounded-xl bg-blue-600 px-6 py-4 font-bold shadow-lg shadow-blue-600/20 transition hover:bg-blue-500"
            >
              {ar ? "اكتشف المنصة ←" : "Explore platform →"}
            </a>

            <a
              href="#academy"
              className="rounded-xl border border-white/15 px-6 py-4 font-bold transition hover:border-blue-400 hover:bg-blue-500/10"
            >
              {ar ? "ابدأ التعلّم" : "Start learning"}
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4 text-xs text-gray-500">
            <span className="text-red-500">●</span>
            CYBERNEX DZ
            <span className="text-blue-500">●</span>
            KNOWLEDGE IS YOUR FIRST WEAPON
          </div>
        </div>

        {/* Visual */}
        <div className="relative mx-auto flex aspect-square w-full max-w-lg items-center justify-center">
          <div className="absolute inset-3 rounded-full border border-blue-500/20" />
          <div className="absolute inset-12 rounded-full border border-cyan-400/20" />
          <div className="absolute inset-20 animate-pulse rounded-full border border-blue-400/30" />

          <div className="absolute h-64 w-64 rounded-full bg-blue-600/20 blur-[100px]" />

          <div className="relative flex h-52 w-52 items-center justify-center rounded-full border border-blue-400/40 bg-[#0b1225] shadow-[0_0_80px_rgba(37,99,235,0.25)] md:h-60 md:w-60">
            <div className="text-center">
              <div className="text-7xl font-black tracking-widest">
                <span className="text-blue-400">C</span>
                <span className="text-white">N</span>
              </div>
              <div className="mt-3 text-xs tracking-[0.4em] text-gray-400">
                CYBERNEX DZ
              </div>
              <div className="mt-5 text-3xl text-red-500">⌁</div>
            </div>
          </div>

          <div className="absolute left-0 top-12 rounded-xl border border-blue-400/20 bg-[#0b1225]/90 px-4 py-3 text-xs shadow-xl">
            <span className="text-green-400">●</span> SECURITY
          </div>

          <div className="absolute bottom-12 right-0 rounded-xl border border-red-400/20 bg-[#0b1225]/90 px-4 py-3 text-xs shadow-xl">
            <span className="text-red-400">●</span> THREAT INTELLIGENCE
          </div>
        </div>
      </section>

      {/* Platform sections */}
      <section
        id="explore"
        className="relative z-10 border-t border-white/10 bg-[#080d1c] px-5 py-20"
      >
        <div className="mx-auto max-w-7xl">
          <div className="mb-12">
            <p className="text-xs font-bold tracking-[0.3em] text-blue-400">
              {ar ? "اكتشف منصتنا" : "EXPLORE OUR PLATFORM"}
            </p>

            <h2 className="mt-5 text-3xl font-black md:text-4xl">
              {ar ? "معرفة. حماية. تطوير." : "Knowledge. Security. Growth."}
            </h2>

            <p className="mt-4 max-w-2xl leading-7 text-gray-400">
              {ar
                ? "كل ما تحتاجه لاكتشاف العالم الرقمي وفهم تحديات الأمن السيبراني."
                : "Everything you need to explore the digital world and understand cybersecurity."}
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {sections.map((s, i) => (
              <a
                href={i === 1 ? "#academy" : "#"}
                id={i === 1 ? "academy" : undefined}
                key={s.n}
                className="group rounded-2xl border border-white/10 bg-[#0b1225] p-6 transition duration-300 hover:-translate-y-1 hover:border-blue-400/40 hover:bg-blue-950/30"
              >
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold tracking-widest text-blue-400">
                    {s.n}
                  </span>
                  <span className={`text-3xl ${s.color}`}>{s.icon}</span>
                </div>

                <div className={`mt-6 text-xs tracking-widest ${s.color}`}>
                  {s.tag}
                </div>

                <h3 className="mt-4 text-xl font-bold transition group-hover:text-blue-400">
                  {s.title}
                </h3>

                <p className="mt-4 leading-7 text-gray-400">{s.desc}</p>

                <div className="mt-7 flex items-center justify-between">
                  <span className="text-xs text-gray-500">
                    {ar ? "استكشف القسم" : "Explore section"}
                  </span>
                  <span className="text-xl text-blue-400 transition group-hover:translate-x-1">
                    ↗
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Brand */}
      <section className="relative z-10 px-5 py-20">
        <div className="mx-auto max-w-7xl overflow-hidden rounded-3xl border border-blue-400/20 bg-gradient-to-br from-blue-950/60 to-[#0b1225] p-8 md:p-14">
          <div className="text-sm font-bold tracking-widest text-red-400">
            CYBERNEX DZ
          </div>

          <h2 className="mt-6 text-3xl font-black leading-relaxed md:text-4xl">
            {ar
              ? "المعرفة سلاحك الأول في العالم الرقمي."
              : "Knowledge is your first weapon in the digital world."}
          </h2>

          <p className="mt-6 max-w-2xl leading-8 text-gray-400">
            {ar
              ? "تعلم، اكتشف، وكن جزءاً من مجتمع يسعى إلى نشر الوعي الرقمي وتعزيز الأمن السيبراني."
              : "Learn, explore, and be part of a community dedicated to digital awareness and cybersecurity."}
          </p>

          <div className="mt-8 h-1 w-24 rounded-full bg-blue-500" />
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-5 py-10 text-center text-sm text-gray-500">
        <div className="text-lg font-black tracking-wider">
          <span className="text-blue-400">CYBER</span>NEX
          <span className="text-red-500"> DZ</span>
        </div>

        <p className="mt-4">
          {ar
            ? "المعرفة سلاحك الأول في العالم الرقمي."
            : "Knowledge is your first weapon in the digital world."}
        </p>

        <div className="mt-6 text-xs text-gray-600">
          © {new Date().getFullYear()} CYBERNEX DZ
        </div>
      </footer>
    </main>
  );
}
