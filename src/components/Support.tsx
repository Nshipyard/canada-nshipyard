"use client";
import Image from "next/image";
import { useLang } from "@/i18n";

export default function Support() {
  const fr = useLang().lang === "fr";
  const costs = fr
    ? [
        [
          "Serveurs et hébergement",
          "Stocker les fichiers sources, servir les cartes et maintenir les API accessibles.",
        ],
        [
          "Calcul et jetons d’IA",
          "Traiter les mises à jour, comparer les textes et préparer des vérifications pour les bénévoles.",
        ],
        [
          "Produits et services",
          "Financer les outils de développement, la surveillance des pannes et l’envoi de l’infolettre.",
        ],
      ]
    : [
        [
          "Servers and hosting",
          "Store source files, serve maps and keep public APIs online.",
        ],
        [
          "Compute and AI tokens",
          "Process dataset updates, compare texts and prepare checks for volunteers to review.",
        ],
        [
          "Products and services",
          "Pay for development tools, uptime monitoring and newsletter delivery.",
        ],
      ];
  return (
    <div className="mx-auto max-w-[1160px] px-5 py-16 md:py-24">
      <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-canada">
        Open Nshipyard
      </p>
      <h1 className="display max-w-4xl text-5xl md:text-7xl">
        {fr
          ? "Aidez-nous à rendre les données publiques plus faciles à utiliser"
          : "Help make public data easier to use"}
      </h1>
      <p className="mt-5 max-w-2xl text-lg text-ink/70">
        {fr
          ? "Nous nettoyons et relions les données publiques pour que vous puissiez repérer les travaux dans votre rue ou comparer les versions française et anglaise d’une loi. Votre soutien nous aide à garder ces outils gratuits et à jour."
          : "We clean and connect public records so you can look up roadwork on your street or compare the English and French versions of a law. Your support keeps these tools free and up to date."}
      </p>
      <div className="my-12 grid gap-5 md:grid-cols-2">
        <article className="flex flex-col items-start rounded-2xl border border-line bg-muted p-8 md:p-10">
          <h2 className="flex items-center gap-3 text-3xl font-bold">
            <svg aria-hidden width="48" height="48" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="24" fill="#72d4ff" />
              <circle
                cx="35"
                cy="22"
                r="6"
                stroke="white"
                strokeWidth="4"
                fill="none"
              />
              <path fill="white" d="M8 14H34V29Q34 36 27 36H15Q8 36 8 29Z" />
              <path
                fill="#ff5151"
                d="M21 31L14 24C10 19 17 15 21 20C25 15 32 19 28 24Z"
              />
            </svg>
            Ko-fi
          </h2>
          <p className="my-6 leading-relaxed text-ink/75">
            {fr
              ? "Contribuez aux dépenses courantes du projet, des serveurs aux services qui nous préviennent en cas de panne."
              : "Help cover everyday costs, from hosting the sites to the services that alert us when something goes offline."}
          </p>
          <a
            className="mt-auto rounded-full bg-ink px-6 py-3 font-semibold text-white hover:bg-canada"
            href="https://ko-fi.com/richardsondx"
          >
            {fr ? "Soutenir sur Ko-fi" : "Support on Ko-fi"} ↗
          </a>
        </article>
        <article className="flex flex-col items-start rounded-2xl bg-ink bg-[radial-gradient(ellipse_at_top_right,#624019,transparent_65%)] p-8 text-white md:p-10">
          <h2 className="flex items-center gap-2 text-3xl font-bold">
            <Image src="/tokenfuel-logo.svg" alt="" width={48} height={48} />
            TokenFuel
          </h2>
          <p className="my-6 leading-relaxed text-white/80">
            {fr
              ? "Financez le calcul et les jetons d’IA utilisés pour traiter les sources et préparer les comparaisons que nos bénévoles examinent."
              : "Fund the compute and AI tokens used to process source files and prepare side-by-side comparisons for human review."}
          </p>
          <a
            className="mt-auto rounded-full bg-[#ffc53d] px-6 py-3 font-semibold text-ink hover:bg-white"
            href="https://tkfuel.com/p/nshipyard"
          >
            {fr ? "Financer le calcul" : "Fund compute on TokenFuel"} ↗
          </a>
        </article>
      </div>
      <h2 className="display text-4xl">
        {fr ? "Ce que finance votre soutien" : "What your support covers"}
      </h2>
      <div className="mt-6 grid gap-7 md:grid-cols-3">
        {costs.map(([title, body]) => (
          <div key={title} className="border-t border-line pt-5">
            <h3 className="font-semibold">{title}</h3>
            <p className="mt-2 text-ink/70">{body}</p>
          </div>
        ))}
      </div>
      <a
        className="mt-10 inline-block font-medium text-canada hover:underline"
        href="/impact"
      >
        {fr ? "Voir les résultats" : "See what this makes possible"} →
      </a>
    </div>
  );
}
