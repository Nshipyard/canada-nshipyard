"use client";

import { useEffect, useState } from "react";
import { useLang } from "@/i18n";

import ParkingCases from "./usecases/ParkingCases";
import Cases311 from "./usecases/Cases311";
import PermitCases from "./usecases/PermitCases";
import HousingCases from "./usecases/HousingCases";
import {
  ParcelCases,
  LicenceCases,
  WatermainCases,
  CodebookCases,
} from "./usecases/StaticCases";
import CrosscuttingCases from "./usecases/CrosscuttingCases";
import NewerCases from "./usecases/NewerCases";
import type { CiteLabels } from "./CiteShare";

const topics = [
  {
    en: "Streets and transport",
    fr: "Rues et transports",
    ids: ["parking", "my-street", "supply", "cameras", "livable"],
  },
  {
    en: "Housing and construction",
    fr: "Habitation et construction",
    ids: [
      "housing",
      "housing-costs",
      "permits",
      "rentals",
      "parcels",
      "contagion",
    ],
  },
  {
    en: "City services and business",
    fr: "Services municipaux et entreprises",
    ids: ["311", "watermains", "licences", "procurement", "foodsafety"],
  },
  { en: "Environment", fr: "Environnement", ids: ["flood", "fire"] },
  {
    en: "Technology",
    fr: "Technologie",
    ids: ["aiadoption", "aispending", "gpuprices"],
  },
  {
    en: "Connecting datasets",
    fr: "Croisement de données",
    ids: ["crosscutting", "geo", "codebooks"],
  },
] as const;
type DatasetId = (typeof topics)[number]["ids"][number];
const DATASET_IDS: DatasetId[] = topics.flatMap((group) => [...group.ids]);

// use-case anchors per dataset, for deep-link resolution
const DATASET_CASES: Record<DatasetId, string[]> = {
  crosscutting: [
    "growth-vs-pipes",
    "pipes-vs-water311",
    "enforcement-density",
    "service-wait",
    "open-business",
    "construction-tickets",
    "builders-vs-vendors",
  ],
  parking: ["worst-time-to-park", "when-tickets-happen"],
  "311": ["ward-311-backlog"],
  permits: ["permit-wait-time"],
  housing: ["homes-gained"],
  parcels: ["stacked-parcels"],
  licences: ["business-mix"],
  watermains: ["pipe-age"],
  codebooks: ["code-meaning"],
  procurement: ["procurement-vendors"],
  supply: ["supply-stations"],
  flood: ["flood-history"],
  fire: ["fire-watch"],
  livable: ["livable-isochrone"],
  contagion: ["contagion-ripple"],
  "my-street": ["my-street-live"],
  geo: ["geo-crosswalk"],
  cameras: ["camera-postmortem"],
  rentals: ["landlord-index"],
  foodsafety: ["dinesafe-chains"],
  aiadoption: ["adoption-inversion"],
  gpuprices: ["gpu-premium"],
  aispending: ["ai-receipt"],
  "housing-costs": ["cost-drivers", "wage-chase", "lumber-boom-bust"],
};

const jumpLabels: Record<string, [string, string]> = {
  "worst-time-to-park": ["Street lookup", "Par rue"],
  "when-tickets-happen": ["Ticket patterns", "Tendances des contraventions"],
  "growth-vs-pipes": ["Housing and pipes", "Logements et conduites"],
  "pipes-vs-water311": ["Water complaints", "Plaintes liées à l’eau"],
  "enforcement-density": ["Parking enforcement", "Stationnement"],
  "service-wait": ["Service waits", "Délais de service"],
  "open-business": ["Business locations", "Emplacement des commerces"],
  "construction-tickets": ["Construction zones", "Chantiers"],
  "builders-vs-vendors": [
    "Builders and vendors",
    "Constructeurs et fournisseurs",
  ],
  "cost-drivers": ["Cost drivers", "Facteurs de coût"],
  "wage-chase": ["Wages", "Salaires"],
  "lumber-boom-bust": ["Lumber prices", "Prix du bois"],
};

function readHash(): DatasetId {
  if (typeof window === "undefined") return "parking";
  const h = window.location.hash.replace("#", "");
  for (const d of DATASET_IDS) {
    if (h === d || DATASET_CASES[d].includes(h)) return d;
  }
  return "parking";
}

export default function ShowcasePage() {
  const { lang, t } = useLang();
  const s = t.storiesPage;
  // Initialize to the server-rendered default so hydration matches; the URL
  // hash is applied after mount (see effect below).
  const [dataset, setDataset] = useState<DatasetId>("parking");
  const labels: CiteLabels & { howWeKnow: string } = {
    howWeKnow: s.howWeKnow,
    cite: s.cite,
    copy: s.copy,
    copied: s.copied,
    share: s.share,
    copyLink: s.copyLink,
    exploreProject: s.exploreProject,
  };

  const fr = lang === "fr";
  useEffect(() => {
    let pending: MutationObserver | undefined;
    function sync() {
      pending?.disconnect();
      const id = window.location.hash.slice(1);
      const next = readHash();
      setDataset(next);
      if (!DATASET_CASES[next].includes(id)) return;
      // Some questions render only after their dataset has loaded.
      function reveal() {
        const card = document.getElementById(id);
        if (!card) return;
        pending?.disconnect();
        card.scrollIntoView();
      }
      pending = new MutationObserver(reveal);
      pending.observe(document.getElementById("usecases")!, {
        childList: true,
        subtree: true,
      });
      reveal();
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => {
      pending?.disconnect();
      window.removeEventListener("hashchange", sync);
    };
  }, []);

  return (
    <>
      <div
        id="usecases"
        className="mx-auto max-w-[928px] scroll-mt-24 px-5 sm:px-6"
      >
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4 rounded-xl bg-muted p-4 sm:p-5">
          <label htmlFor="topic" className="font-semibold">
            {fr ? "Jeu de données" : "Dataset"}
            <span
              className="mt-1 block text-sm font-normal text-ink/65"
              aria-live="polite"
            >
              {fr ? "Questions sur ce sujet" : "Questions in this dataset"} ·{" "}
              {DATASET_CASES[dataset].length}
            </span>
          </label>
          <select
            id="topic"
            value={dataset}
            className="min-w-0 w-full rounded-lg border border-ink/20 bg-white px-3 py-3 font-medium sm:w-80"
            onChange={(e) => {
              window.location.hash = e.target.value;
            }}
          >
            {topics.map((group) => (
              <optgroup key={group.en} label={group[lang]}>
                {group.ids.map((id) => (
                  <option key={id} value={id}>
                    {s.datasets[id]}
                  </option>
                ))}
              </optgroup>
            ))}
          </select>
        </div>
        {DATASET_CASES[dataset].length > 1 && (
          <nav
            aria-label={fr ? "Accès rapide" : "Jump to a question"}
            className="mb-6 flex flex-wrap items-center gap-2"
          >
            <span className="mr-2 text-sm font-medium">
              {fr ? "Aller à la question" : "Jump to question"}
            </span>
            {DATASET_CASES[dataset].map((id, i) => (
              <a
                className="rounded-full border border-line px-4 py-2 text-sm font-medium hover:bg-ink hover:text-white"
                key={id}
                href={"#" + id}
              >
                {jumpLabels[id]?.[fr ? 1 : 0] ?? i + 1}
              </a>
            ))}
          </nav>
        )}
        <div key={dataset}>
          {dataset === "crosscutting" ? (
            <CrosscuttingCases labels={labels} lang={lang} />
          ) : dataset === "parking" ? (
            <ParkingCases labels={labels} lang={lang} />
          ) : dataset === "311" ? (
            <Cases311 labels={labels} lang={lang} />
          ) : dataset === "permits" ? (
            <PermitCases labels={labels} lang={lang} />
          ) : dataset === "housing" ? (
            <HousingCases labels={labels} lang={lang} />
          ) : dataset === "parcels" ? (
            <ParcelCases labels={labels} lang={lang} />
          ) : dataset === "licences" ? (
            <LicenceCases labels={labels} lang={lang} />
          ) : dataset === "watermains" ? (
            <WatermainCases labels={labels} lang={lang} />
          ) : dataset === "codebooks" ? (
            <CodebookCases labels={labels} lang={lang} />
          ) : (
            <NewerCases dataset={dataset} labels={labels} lang={lang} />
          )}
        </div>

        <a
          href="#usecases"
          className="mb-6 inline-block font-medium text-canada hover:underline"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById("topic")?.focus({ preventScroll: true });
            document.getElementById("usecases")?.scrollIntoView();
          }}
        >
          {fr ? "Changer de jeu de données" : "Choose another dataset"} ↑
        </a>
      </div>
      <section className="mx-auto max-w-[880px] px-6 pb-24 pt-4 text-center">
        <p className="text-[15px] leading-relaxed text-ink/55">{s.footer}</p>
      </section>
    </>
  );
}
