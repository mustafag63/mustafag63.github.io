import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useLanguage } from "../i18n/LanguageContext.jsx";

const LANGS = [
  { code: "en", flag: "🇬🇧", label: "EN", name: "English" },
  { code: "fr", flag: "🇫🇷", label: "FR", name: "Français" },
  { code: "tr", flag: "🇹🇷", label: "TR", name: "Türkçe" },
];

function navClass({ isActive }) {
  return [
    "font-mono text-sm px-1 pb-0.5 border-b",
    isActive
      ? "text-ink border-teal"
      : "text-muted border-transparent hover:text-ink hover:border-hairline",
  ].join(" ");
}

function mobileNavClass({ isActive }) {
  return [
    "font-mono text-sm px-2 py-2 rounded-sm border-l-2",
    isActive
      ? "text-ink border-teal bg-teal-soft"
      : "text-muted border-transparent hover:text-ink hover:border-hairline",
  ].join(" ");
}

export default function NavBar() {
  const { t, lang, setLang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="border-b border-hairline bg-bg/95 backdrop-blur sticky top-0 z-40">
      <div className="mx-auto max-w-4xl px-6">
        <div className="flex items-center justify-between h-14 gap-2">
          <div className="min-w-0 truncate font-heading text-sm text-ink shrink md:hidden">
            {t.hero.name}
          </div>

          <nav
            className="hidden md:flex items-center gap-6"
            aria-label="Primary"
          >
            <NavLink to="/" end className={navClass}>
              {t.nav.home}
            </NavLink>
            <NavLink to="/projects" className={navClass}>
              {t.nav.projects}
            </NavLink>
            <NavLink to="/about" className={navClass}>
              {t.nav.about}
            </NavLink>
            <NavLink to="/contact" className={navClass}>
              {t.nav.contact}
            </NavLink>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <div
              className="flex items-center gap-1"
              aria-label="Language switcher"
            >
              {LANGS.map(({ code, flag, label, name }) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setLang(code)}
                  aria-pressed={lang === code}
                  aria-label={name}
                  title={name}
                  className={[
                    "flex items-center justify-center gap-0.5 rounded-sm border font-mono leading-none",
                    "h-7 px-1 text-[10px] md:h-8 md:px-2 md:text-xs",
                    lang === code
                      ? "border-teal bg-teal-soft text-ink"
                      : "border-transparent text-muted hover:text-ink hover:border-hairline",
                  ].join(" ")}
                >
                  <span aria-hidden="true">{flag}</span>
                  <span>{label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              className="flex md:hidden items-center justify-center w-8 h-8 rounded-sm border border-hairline text-ink shrink-0"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <span aria-hidden="true">{menuOpen ? "✕" : "☰"}</span>
            </button>
          </div>
        </div>
      </div>

      {menuOpen && (
        <nav
          className="md:hidden border-t border-hairline bg-bg"
          aria-label="Primary"
        >
          <div className="mx-auto max-w-4xl px-6 py-2 flex flex-col gap-1">
            <NavLink
              to="/"
              end
              className={mobileNavClass}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.home}
            </NavLink>
            <NavLink
              to="/projects"
              className={mobileNavClass}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.projects}
            </NavLink>
            <NavLink
              to="/about"
              className={mobileNavClass}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.about}
            </NavLink>
            <NavLink
              to="/contact"
              className={mobileNavClass}
              onClick={() => setMenuOpen(false)}
            >
              {t.nav.contact}
            </NavLink>
          </div>
        </nav>
      )}
    </header>
  );
}
