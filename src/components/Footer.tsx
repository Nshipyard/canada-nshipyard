"use client";

import { useLang } from "@/i18n";
import BrandMark from "./BrandMark";

export default function Footer() {
  const { t, lang, setLang } = useLang();
  const groups = [
    [
      lang === "fr" ? "Explorer" : "Explore",
      [
        ["/#projects", t.nav.projects],
        ["/#tools", t.nav.tools],
        ["/showcase", t.nav.showcase],
        ["/charts", t.nav.charts],
      ],
    ],
    [
      "Nshipyard",
      [
        ["/impact", t.nav.impact],
        ["/data-fixes", t.nav.dataFixes],
        ["/press", t.nav.press],
        ["https://law.nshipyard.com/", "Lean Canadian Law"],
      ],
    ],
    [
      lang === "fr" ? "Ressources" : "Resources",
      [
        ["/support", lang === "fr" ? "Soutenir" : "Support"],
        ["/developers", t.nav.developers],
        ["/open-source", lang === "fr" ? "Code ouvert" : "Open source"],
        ["https://github.com/Nshipyard", "GitHub ↗"],
        ["#top", lang === "fr" ? "Haut de page ↑" : "Back to top ↑"],
      ],
    ],
  ] as const;
  return (
    <footer className="bg-paper">
      <div className="mx-auto max-w-[1392px] border-t border-line px-6 py-12">
        <div className="mb-9 grid grid-cols-2 gap-8 border-b border-line pb-9 sm:grid-cols-3">
          {groups.map(([label, links]) => (
            <nav key={label} aria-label={label}>
              <h2 className="mb-4 text-xs font-semibold uppercase tracking-widest text-canada">
                {label}
              </h2>
              {links.map(([url, name]) => (
                <a
                  key={url}
                  className="block w-fit py-1.5 text-sm hover:underline"
                  href={url}
                >
                  {name}
                </a>
              ))}
            </nav>
          ))}
        </div>
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-center gap-2.5">
            <BrandMark className="h-6 w-6" />
            <span className="display whitespace-nowrap text-[22px]">
              Open Nshipyard
            </span>
          </div>
          <div className="flex items-center gap-2 text-[14px] font-medium">
            {(["en", "fr"] as const).map((l) => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`rounded-full px-3 py-1.5 uppercase ${
                  lang === l
                    ? "bg-ink text-white"
                    : "text-ink/60 hover:text-ink"
                }`}
              >
                {l === "en" ? "English" : "Français"}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-8 max-w-[640px] text-[14px] leading-relaxed text-ink/55">
          {t.footer.line}
        </p>
        <a
          href="https://x.com/richardsondx"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 text-[14px] text-ink/55 transition-colors hover:text-ink"
        >
          <span>{t.footer.builtBy}</span>
          <img
            src="/richardson-avatar.jpg"
            alt="Richardson Dackam"
            width={24}
            height={24}
            className="h-6 w-6 rounded-full object-cover"
          />
          <span className="font-semibold text-ink">Richardson Dackam</span>
        </a>
      </div>
    </footer>
  );
}
