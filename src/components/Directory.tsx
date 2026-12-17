"use client";

import { useState } from "react";
import { useLang } from "@/i18n";
import { projectDate, formatProjectDate } from "@/data/project-dates";

export default function Directory({ kind }: { kind: "projects" | "tools" }) {
  const { lang, t } = useLang();
  const fr = lang === "fr";
  const copy = t[kind];
  const [query, setQuery] = useState("");
  const rows = copy.items.filter((p) =>
    [p.name, p.tag, p.user, p.desc, copy.status[p.status]]
      .join(" ")
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const search = fr ? "Rechercher dans la liste" : "Search this table";
  return (
    <section
      id={kind}
      className="mx-auto max-w-[1250px] scroll-mt-20 px-5 py-12"
    >
      <div className="flex flex-wrap items-end justify-between gap-5 pb-6">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-canada">
            {copy.kicker} / <span aria-live="polite">{rows.length}</span>
          </p>
          <h2 className="display text-4xl md:text-5xl">
            {kind === "projects"
              ? fr
                ? "Répertoire des projets"
                : "Project directory"
              : t.nav.tools}
          </h2>
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={search}
          aria-label={search + " · " + copy.kicker}
          className="w-full rounded-lg border border-ink/20 px-4 py-3 sm:w-72"
        />
      </div>
      <table
        aria-label={copy.kicker}
        className="w-full table-fixed text-left text-sm"
      >
        <thead className="border-y border-line bg-muted text-xs uppercase tracking-wider text-ink/65">
          <tr>
            <th className="w-[32%] p-3 max-md:w-[64%]">{t.nav[kind]}</th>
            <th className="max-md:hidden">Description</th>
            <th className="w-28 max-md:hidden">{fr ? "État" : "Status"}</th>
            <th className="w-32 text-right pr-3">{fr ? "Liens" : "Links"}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((p) => {
            const date = projectDate(p.repo, p.name);
            const status = (
              <span
                className={
                  p.status === "live" ? "text-green-800" : "text-canada"
                }
              >
                {copy.status[p.status]}
              </span>
            );
            return (
              <tr
                key={p.name}
                className="border-b border-line align-top hover:bg-muted/60"
              >
                <th scope="row" className="px-3 py-5 font-normal">
                  <span className="block text-xs text-ink/60">
                    {p.tag} {date && " · " + formatProjectDate(date, lang)}
                  </span>
                  <span className="mt-1 block text-base font-semibold">
                    {p.name}
                  </span>
                  <div className="mt-2 md:hidden">
                    {status}
                    <details>
                      <summary className="cursor-pointer py-2">
                        Description
                      </summary>
                      {p.desc} {p.user}
                    </details>
                  </div>
                </th>
                <td className="py-5 pr-7 leading-relaxed text-ink/75 max-md:hidden">
                  {p.desc}
                  <small className="mt-1 block text-ink/60">{p.user}</small>
                </td>
                <td className="py-5 max-md:hidden">{status}</td>
                <td className="py-4 pr-3 text-right font-medium">
                  {p.status === "live" && (
                    <a
                      className="block py-1 text-canada hover:underline"
                      href={p.url}
                    >
                      {copy[p.cta]} ↗
                    </a>
                  )}
                  {p.repo && (
                    <a
                      className="block py-1 text-ink/65 hover:underline"
                      href={"https://github.com/Nshipyard/" + p.repo}
                    >
                      {copy.source} ↗
                    </a>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {!rows.length && (
        <p className="py-6">
          {fr ? "Aucun résultat" : "No results"} ·{" "}
          <button className="underline" onClick={() => setQuery("")}>
            {fr ? "Effacer" : "Clear search"}
          </button>
        </p>
      )}
    </section>
  );
}
