"use client";

import { useLang } from "@/i18n";

import CivicScene from "./CivicScene";
import MapleLeaf from "./MapleLeaf";
import "./city.css";

export default function Hero() {
  const { t, lang } = useLang();
  const fr = lang === "fr";
  return (
    <>
      <section className="civic-hero">
        <CivicScene />
        <div className="civic-copy">
          <div className="mb-7 flex items-center gap-3 text-xs font-semibold uppercase tracking-[.18em] max-[900px]:justify-center">
            <MapleLeaf className="size-6 text-[#ff384d]" /> Open Nshipyard{" "}
            <span className="text-white/40">/</span> Canada
          </div>
          <h1 lang={lang} className="display">
            {fr ? (
              <>
                Des données <br />
                publiques{" "}
                <em>
                  plus <br />
                  faciles à utiliser
                </em>
              </>
            ) : (
              <>
                Make public <br />
                data <em>easier</em> <br />
                <em>to use</em>
              </>
            )}
          </h1>
          <p className="mt-6 max-w-[min(40vw,495px)] text-lg leading-relaxed text-white/80 max-[900px]:mx-auto max-[900px]:max-w-lg max-sm:text-base">
            {fr
              ? "Nous relions les données publiques pour vous aider à explorer votre quartier, à comprendre les lois et à vérifier les sources."
              : "We turn scattered public records into free tools to explore your neighbourhood, understand Canadian law and check the sources yourself."}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 max-[900px]:justify-center">
            <a
              href="#projects"
              className="rounded-full bg-canada px-5 py-3.5 font-medium text-white hover:bg-canada-dark max-sm:px-3 max-sm:text-sm"
            >
              {t.hero.cta1} ↓
            </a>
            <a
              href="/showcase"
              className="rounded-full border border-white/40 px-5 py-3.5 font-medium hover:bg-white/15 max-sm:px-3 max-sm:text-sm"
            >
              {t.hero.cta2} →
            </a>
          </div>
        </div>
      </section>
      <div className="px-5">
        <a
          href="https://law.nshipyard.com/"
          className="group mx-auto mt-12 flex max-w-[1210px] flex-wrap items-center justify-between gap-6 rounded-xl bg-ink px-7 py-9 text-left text-white md:px-12"
        >
          <div>
            <span className="text-xs font-semibold uppercase tracking-widest text-white/70">
              {lang === "fr" ? "Projet en vedette" : "Featured project"}
            </span>
            <h2 className="display mt-4 text-4xl md:text-5xl">
              Lean Canadian Law
            </h2>
            <p className="mt-2 max-w-[640px] text-white/75">
              {lang === "fr"
                ? "Parcourez les lois canadiennes et testez des règles traduites en code vérifié par Lean."
                : "Explore Canadian statutes and test how a rule applies using code checked by Lean."}
            </p>
          </div>
          <span className="rounded-full bg-canada px-6 py-3 font-medium group-hover:bg-canada-dark">
            {lang === "fr" ? "Explorer les lois" : "Explore the law"} ↗
          </span>
        </a>
      </div>
    </>
  );
}
