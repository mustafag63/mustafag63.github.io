import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage.js";
import { container } from "../lib/site.js";

const LANGS = [
  { code: "en", label: "EN", name: "English" },
  { code: "fr", label: "FR", name: "Français" },
  { code: "tr", label: "TR", name: "Türkçe" },
];

function navClass({ isActive }) {
  return [
    "text-sm underline-offset-[6px] decoration-1 transition-colors",
    isActive
      ? "text-ink underline decoration-accent"
      : "text-muted hover:text-ink",
  ].join(" ");
}

function mobileNavClass({ isActive }) {
  return [
    "block py-3 border-b border-hairline last:border-b-0 text-base transition-colors",
    isActive ? "text-ink" : "text-muted hover:text-ink",
  ].join(" ");
}

function LangSwitcher() {
  const { lang, setLang } = useLanguage();
  return (
    <div role="group" aria-label="Language" className="flex items-center font-mono text-xs">
      {LANGS.map(({ code, label, name }, i) => (
        <span key={code} className="flex items-center">
          {i > 0 && (
            <span aria-hidden="true" className="px-1.5 text-hairline">
              ·
            </span>
          )}
          <button
            type="button"
            onClick={() => setLang(code)}
            aria-pressed={lang === code}
            title={name}
            lang={code}
            className={`py-1 transition-colors ${
              lang === code ? "text-ink" : "text-muted hover:text-ink"
            }`}
          >
            {label}
            <span className="sr-only"> {name}</span>
          </button>
        </span>
      ))}
    </div>
  );
}

export default function NavBar() {
  const { t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const links = [
    { to: "/projects", label: t.nav.projects },
    { to: "/about", label: t.nav.about },
    { to: "/contact", label: t.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-hairline bg-bg">
      <div className={container}>
        <div className="flex h-14 items-center justify-between gap-4">
          <Link
            to="/"
            onClick={closeMenu}
            className="font-heading text-lg text-ink transition-colors hover:text-accent"
          >
            {t.hero.name}
          </Link>

          <div className="flex items-center gap-6">
            <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
              {links.map((l) => (
                <NavLink key={l.to} to={l.to} className={navClass}>
                  {l.label}
                </NavLink>
              ))}
            </nav>

            <LangSwitcher />

            <button
              type="button"
              className="flex h-8 w-8 items-center justify-center border border-hairline text-ink md:hidden"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav id="mobile-nav" className="border-t border-hairline bg-bg md:hidden" aria-label="Primary">
          <div className={`${container} py-1`}>
            <NavLink to="/" end className={mobileNavClass} onClick={closeMenu}>
              {t.nav.home}
            </NavLink>
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} className={mobileNavClass} onClick={closeMenu}>
                {l.label}
              </NavLink>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
