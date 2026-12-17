"use client";

import { useState } from "react";
import { useLang } from "@/i18n";

export default function Showcase({ full = false }: { full?: boolean }) {
  const { t, lang } = useLang();
  const fr = lang === "fr";
  const [query, setQuery] = useState("");
  const stories = t.showcase.items.filter((s) => s.url && s.answer);
  const term = query.trim().toLowerCase();
  const matches = stories.filter((s) =>
    [s.q, s.answer, s.needs].join(" ").toLowerCase().includes(term),
  );
  return (
    <section id="showcase" className="scroll-mt-16 bg-ink text-white">
      <div className="mx-auto grid max-w-[1250px] gap-10 px-6 py-16 ">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-5 text-xs uppercase tracking-widest text-white/65">
              {full
                ? fr
                  ? "Tous les projets"
                  : "All projects"
                : t.showcase.kicker}
            </p>
            <h2 className="display text-4xl md:text-5xl">
              {fr ? "Que révèlent les données?" : "What do the numbers reveal?"}
            </h2>
          </div>
          {!full && (
            <a
              className="inline-block rounded-full bg-white px-5 py-3 font-medium text-ink"
              href="/showcase/stories"
            >
              {t.showcase.all} →
            </a>
          )}
        </div>
        <div>
          {full && (
            <div className="mb-6 flex flex-wrap items-center gap-4">
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={
                  fr ? "Rechercher dans les analyses" : "Search data stories"
                }
                placeholder={
                  fr
                    ? "Rechercher un sujet, une question ou une source"
                    : "Search by topic, question or source"
                }
                className="w-full rounded-lg bg-white px-4 py-3 text-ink sm:max-w-md"
              />
              <span role="status">
                {matches.length} / {stories.length}{" "}
                {fr ? "analyses" : "stories"}
              </span>
              {query && (
                <button className="underline" onClick={() => setQuery("")}>
                  {fr ? "Effacer" : "Clear search"}
                </button>
              )}
            </div>
          )}
          {matches.slice(0, full ? matches.length : 4).map((s, i) => (
            <details
              key={s.q}
              name="stories"
              open={!full && i === 0}
              className="group border-t border-white/25 py-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-lg font-medium">
                <span className="flex items-baseline gap-5">
                  <span className="font-mono text-sm text-white/55">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  {s.q}
                </span>
                <span aria-hidden className="text-2xl group-open:rotate-45">
                  +
                </span>
              </summary>
              <div className="my-5 grid gap-6 md:ml-9 md:grid-cols-[2fr_1fr]">
                <p className="leading-relaxed text-white/80 md:text-lg">
                  {s.answer}
                </p>
                <div className="border-l border-white/25 pl-5">
                  <p className="mb-2 text-xs uppercase tracking-widest text-white/55">
                    {fr ? "Sources et méthode" : "Data and method"}
                  </p>
                  <p className="mb-4">{s.needs}</p>
                  <a href={s.url} className="underline underline-offset-4">
                    {t.showcase.explore} ↗
                  </a>
                </div>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
