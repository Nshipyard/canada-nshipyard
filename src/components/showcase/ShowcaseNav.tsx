"use client";

import { usePathname } from "next/navigation";
import { useLang } from "@/i18n";
import Link from "next/link";

export default function ShowcaseNav() {
  const { lang, t } = useLang();
  const fr = lang === "fr";
  const path = usePathname();
  const sections = [
    [
      "/showcase",
      fr ? "Explorer les données" : "Explore data",
      fr
        ? "Choisissez un sujet et comparez les résultats."
        : "Choose a dataset and compare results.",
    ],
    [
      "/showcase/stories",
      fr ? "Analyses" : "Data stories",
      fr
        ? "Parcourez les conclusions de tous les projets."
        : "Read findings from across all projects.",
    ],
  ];
  return (
    <div className="mx-auto max-w-[928px] px-5 pt-10 pb-7 sm:px-6">
      <h1 className="display text-5xl md:text-6xl">{t.storiesPage.kicker}</h1>
      <nav
        aria-label={t.storiesPage.kicker}
        className="mt-5 grid grid-cols-2 gap-3"
      >
        {sections.map(([href, title, description]) => (
          <Link
            key={href}
            href={href}
            aria-current={path === href ? "page" : undefined}
            className="rounded-xl border border-line p-3 transition-colors hover:border-ink aria-[current=page]:border-ink aria-[current=page]:bg-ink aria-[current=page]:text-white sm:p-5"
          >
            <span className="flex justify-between gap-1 font-semibold md:text-lg">
              {title}
              <span aria-hidden>{path === href ? "✓" : "→"}</span>
            </span>
            <span className="mt-1 block text-sm opacity-75">{description}</span>
          </Link>
        ))}
      </nav>
    </div>
  );
}
