"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { useLang } from "@/i18n";
import BrandMark from "./BrandMark";

export default function Nav() {
  const { t, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  // Section anchors live on the homepage; prefix with / when on a subpage like /showcase.
  const prefix = pathname === "/" ? "" : "/";

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const links = [
    { href: `${prefix}#projects`, label: t.nav.projects },
    { href: `${prefix}#tools`, label: t.nav.tools },
    { href: "/showcase", label: t.nav.showcase },
    { href: "/impact", label: t.nav.impact },
    { href: "/data-fixes", label: t.nav.dataFixes },
    { href: "/charts", label: t.nav.charts },
    { href: "/developers", label: t.nav.developers },
    {
      href: "/open-source",
      label: lang === "fr" ? "Code ouvert" : "Open source",
    },
  ];

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur transition-shadow ${
          scrolled ? "shadow-[0_12px_32px_rgba(10,15,30,0.10)]" : ""
        }`}
      >
        <div className="mx-auto flex max-w-[1392px] items-center justify-between gap-2 px-3 py-4 sm:px-6">
          <a
            href={pathname === "/" ? "#top" : "/"}
            className="flex items-center gap-2.5"
          >
            <BrandMark className="h-7 w-7" />
            <span className="display whitespace-nowrap text-[18px] max-[370px]:hidden sm:text-[24px]">
              Open Nshipyard
            </span>
          </a>

          <nav className="hidden items-center gap-3 xl:flex">
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="text-sm font-medium text-ink/70 hover:text-ink"
              >
                {l.label}
              </a>
            ))}
            <a
              aria-label="GitHub"
              href="https://github.com/Nshipyard"
              target="_blank"
              rel="noreferrer"
              className="w-fit rounded-full bg-ink p-2.5 text-[15px] font-medium text-white transition hover:bg-canada"
            >
              <svg
                aria-hidden="true"
                height="21"
                width="21"
                viewBox="0 0 16 16"
                fill="currentColor"
              >
                <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
              </svg>
            </a>
            <div className="flex items-center rounded-full border border-line text-[14px] font-medium">
              {(["en", "fr"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`rounded-full px-3 py-1.5 uppercase ${
                    lang === l
                      ? "bg-ink text-white"
                      : "text-ink/60 hover:text-ink"
                  }`}
                  aria-pressed={lang === l}
                >
                  {l}
                </button>
              ))}
            </div>
          </nav>
          <a
            href="/support"
            className="rounded-full bg-canada px-4 py-2.5 text-sm font-semibold text-white hover:bg-canada-dark max-xl:ml-auto"
          >
            {lang === "fr" ? "Soutenir" : "Support"}
          </a>

          <button
            className="rounded-full border border-line px-3 py-2 text-sm font-medium xl:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
          >
            {open ? t.nav.close : t.nav.menu}
          </button>
        </div>

        {open && (
          <div className="absolute inset-x-0 top-full border-b border-line bg-paper/95 px-6 py-4 shadow-[0_24px_48px_rgba(10,15,30,0.12)] backdrop-blur xl:hidden">
            <div className="flex flex-col gap-3">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="text-[16px] font-medium"
                >
                  {l.label}
                </a>
              ))}
              <a
                aria-label="GitHub"
                href="https://github.com/Nshipyard"
                target="_blank"
                rel="noreferrer"
                className="w-fit rounded-full bg-ink p-2.5 text-center text-[15px] font-medium text-white"
              >
                <svg
                  aria-hidden="true"
                  height="21"
                  width="21"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  <path d="M8 0C3.58 0 0 3.58 0 8a8 8 0 0 0 5.47 7.59c.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.5 7.5 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8 8 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
                </svg>
              </a>
              <div className="flex items-center gap-2 pt-1 text-[14px] font-medium">
                {(["en", "fr"] as const).map((l) => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`rounded-full border px-3 py-1.5 uppercase ${
                      lang === l
                        ? "border-ink bg-ink text-white"
                        : "border-line text-ink/60"
                    }`}
                  >
                    {l === "en" ? "English" : "Français"}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
}
