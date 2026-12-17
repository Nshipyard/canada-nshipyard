"use client";

import { useLang } from "@/i18n";
import BrandMark from "./BrandMark";

export default function OpenSource() {
  const { t, lang } = useLang();
  const fr = lang === "fr";
  return (
    <section className="bg-paper-warm">
      <div className="mx-auto max-w-[1392px] px-6 py-16">
        <div className="mx-auto max-w-[960px] text-center">
          <BrandMark className="mx-auto mb-6 h-10 w-10" />
          <p className="mb-4 text-[13px] font-semibold uppercase tracking-[0.2em] text-canada">
            {t.opensource.kicker}
          </p>
          <h1 className="display text-[clamp(34px,4.5vw,56px)]">
            {t.opensource.title}
          </h1>
          <p className="mx-auto mt-5 max-w-[600px] text-[17px] leading-relaxed text-ink/65">
            {t.opensource.body}
          </p>
          <article
            id="semantica"
            className="my-10 scroll-mt-24 rounded-2xl bg-ink p-7 text-left text-white md:p-12"
          >
            <p className="mb-4 text-xs uppercase tracking-widest text-white/60">
              {fr ? "Projet en vedette" : "Featured project"} · Lean Canadian
              Law
            </p>
            <h2 className="display text-5xl">Semantica</h2>
            <p className="mt-4 max-w-3xl text-xl leading-relaxed">
              {fr
                ? "Quand une règle publique devient du code, un seul mot peut changer le résultat. Semantica permet de retrouver le passage qui justifie chaque choix d’interprétation."
                : "When a public rule becomes code, one word can change who qualifies. Semantica lets reviewers trace an interpretation back to the words that support it."}
            </p>
            <div className="my-8 grid gap-7 border-y border-white/20 py-7 md:grid-cols-2">
              <div>
                <h3 className="mb-3 font-semibold">
                  {fr ? "Un exemple municipal fictif" : "A city grant example"}
                </h3>
                <p className="leading-relaxed text-white/75">
                  {fr
                    ? "Imaginons une subvention pour les groupes de « 10 membres ou plus ». Si le programme exige plus de 10 membres, il exclut un groupe de 10. Relier la phrase au test permet de repérer qui serait exclu."
                    : "Suppose a grant is open to groups with “at least 10 members.” A test for more than 10 would exclude a group of exactly 10. Seeing the wording beside the test tells a reviewer which case to try."}
                </p>
              </div>
              <div>
                <h3 className="mb-3 font-semibold">
                  {fr
                    ? "Dans Lean Canadian Law"
                    : "How we use it in Lean Canadian Law"}
                </h3>
                <p className="leading-relaxed text-white/75">
                  {fr
                    ? "Nous relions les termes de la loi aux définitions formelles avec Semantica. Lean vérifie le raisonnement qui en découle. Les bénévoles peuvent discuter du sens retenu en citant le passage précis à revoir."
                    : "We use Semantica to connect statutory wording to formal definitions. Lean checks the reasoning that follows from those definitions. Reviewers can point to the exact phrase they dispute and propose a different reading."}
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-5 font-medium underline underline-offset-4">
              <a href="https://github.com/richardsondx/semantica">
                {fr ? "Code de Semantica" : "Semantica on GitHub"} ↗
              </a>
              <a href="https://law.nshipyard.com/about/">
                {fr ? "Méthode de vérification" : "How review works"} ↗
              </a>
              <a href="/impact#law">
                {fr ? "Résultats de l’audit" : "See the law audit results"} →
              </a>
            </div>
          </article>
          <ul className="mx-auto mt-8 grid max-w-[560px] grid-cols-1 gap-3 text-left sm:grid-cols-2">
            {t.opensource.points.map((p) => (
              <li
                key={p}
                className="flex items-start gap-2.5 text-[15px] text-ink/75"
              >
                <span className="mt-0.5 font-mono text-canada">✓</span>
                {p}
              </li>
            ))}
          </ul>
          <a
            href="https://github.com/Nshipyard"
            target="_blank"
            rel="noreferrer"
            className="mt-10 inline-block rounded-full bg-ink px-8 py-4 font-mono text-[16px] text-white transition hover:bg-canada"
          >
            {t.opensource.cta}
          </a>
        </div>
      </div>
    </section>
  );
}
