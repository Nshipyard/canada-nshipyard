// One public date per project: the date its GitHub repo was created
// (made public). Keyed by repo name, with a name fallback for the one
// card that has no repo. Electron Economy and Toronto Build Check have
// no public repo, so their dates are their local build dates
// (2026-10-10 and 2026-10-09, from their workspace files).
export const PROJECT_DATES: Record<string, string> = {
  "canada-tech-jobs": "2026-11-11",
  "canada-capital-files": "2026-10-23",
  "canada-tax-stack": "2026-10-23",
  "canada-drug-shortages": "2026-10-10",
  "canada-facility-crosswalk": "2026-10-10",
  "canada-fraud-dashboard": "2026-10-10",
  "canada-power-trade": "2026-10-10",
  "nshipyard-electron-economy": "2026-10-10",
  "ontario-facility-emissions": "2026-10-10",
  "canada-drug-prices": "2026-10-10",
  "canada-vendor-ownership": "2026-10-10",
  "canada-labour-tightness": "2026-10-10",
  "canada-occupation-vacancies": "2026-10-10",
  "ontario-er-waits": "2026-10-10",
  "ai-work-canada": "2026-10-10",
  "canada-housing-cost-drivers": "2026-10-10",
  "toronto-geo-concordances": "2026-10-08",
  "toronto-licence-naics": "2026-10-08",
  "toronto-watermain-codebook": "2026-10-08",
  "toronto-parcel-spine": "2026-10-08",
  "toronto-311-taxonomy": "2026-10-08",
  "toronto-parking-tickets-geocoded": "2026-10-08",
  "toronto-civic-codebooks": "2026-10-08",
  "toronto-development-pipeline": "2026-10-08",
  "my-street": "2026-10-08",
  earthquery: "2026-10-08",
  cyclonewatch: "2026-10-08",
  "toronto-procurement-spending": "2026-10-09",
  "canada-flood-watch": "2026-10-09",
  "canada-land-housing": "2026-10-09",
  "canada-wildfire-watch": "2026-10-09",
  "canada-transit-supply": "2026-10-09",
  "toronto-ttc-delays": "2026-10-09",
  "canada-contagion-tracker": "2026-10-09",
  "canada-livable-area": "2026-10-09",
  "canada-camera-postmortem": "2026-10-09",
  "canada-ai-adoption-inversion": "2026-10-09",
  "canada-landlord-index": "2026-10-09",
  "canada-dinesafe-report-card": "2026-10-09",
  "canada-gpu-premium": "2026-10-09",
  "canada-ai-spending-receipt": "2026-10-09",
  CRED: "2026-10-09",
  hazardlens: "2026-10-09",
  citysignal: "2026-10-09",
};

export const PROJECT_DATES_BY_NAME: Record<string, string> = {
  "Toronto Build Check": "2026-10-09",
};

export function projectDate(repo: string, name: string): string | undefined {
  return PROJECT_DATES[repo] ?? PROJECT_DATES_BY_NAME[name];
}

export function formatProjectDate(iso: string, lang: string): string {
  const d = new Date(`${iso}T12:00:00`);
  return new Intl.DateTimeFormat(lang === "fr" ? "fr-CA" : "en-CA", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(d);
}
