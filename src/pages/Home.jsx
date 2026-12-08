import { Link } from "react-router-dom";
import { useLanguage } from "../i18n/useLanguage.js";
import SectionHeading from "../components/SectionHeading.jsx";
import Tag from "../components/Tag.jsx";
import { container, cvFileName, cvHref, linkClass, primaryClass, secondaryClass } from "../lib/site.js";
import portrait from "../assets/profile-portrait.jpg";

// First sentence of a description, for the compact project rows.
function firstSentence(text) {
  const match = text.match(/^.+?[.!?](?=\s|$)/);
  return match ? match[0] : text;
}

export default function Home() {
  const { t, lang, projects } = useLanguage();
  const preview = projects.slice(0, 3);

  return (
    <div className={container}>
      {/* Hero */}
      <section className="py-14 md:py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:gap-12">
          <div className="min-w-0 flex-1">
            <p className="mb-5 text-xs font-medium uppercase tracking-[0.12em] text-accent">
              {t.hero.kicker}
            </p>
            <h1 className="mb-6 text-balance font-heading text-[32px] leading-[1.15] tracking-[-0.01em] text-ink md:text-[48px] md:leading-[1.08]">
              {t.hero.headline}
            </h1>
            <p className="mb-8 max-w-xl leading-relaxed text-muted">{t.hero.positioning}</p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Link to="/projects" className={primaryClass}>
                {t.hero.ctaProjects}
              </Link>
              <a href={cvHref(lang)} download={cvFileName(lang)} className={`text-sm ${secondaryClass}`}>
                {t.hero.ctaCv}
              </a>
              <Link to="/contact" className={`text-sm ${secondaryClass}`}>
                {t.hero.ctaContact}
              </Link>
            </div>
          </div>

          <img
            src={portrait}
            alt={t.hero.name}
            width={300}
            height={375}
            className="order-first w-[112px] shrink-0 border border-hairline grayscale-[25%] md:order-last md:w-[150px]"
          />
        </div>
      </section>

      {/* Now */}
      <section className="border-t border-hairline py-14" aria-labelledby="now">
        <SectionHeading id="now">{t.now.eyebrow}</SectionHeading>
        <dl>
          {t.now.items.map((item, i) => (
            <div
              key={i}
              className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-hairline py-3 first:border-t sm:grid-cols-[9rem_1fr]"
            >
              <dt
                className={`pt-[3px] font-mono text-[11px] uppercase tracking-[0.08em] ${
                  item.kind === "building" ? "text-accent" : "text-muted"
                }`}
              >
                {item.label}
              </dt>
              <dd className="text-ink">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Focus */}
      <section className="border-t border-hairline py-14" aria-labelledby="focus">
        <SectionHeading id="focus">{t.focus.eyebrow}</SectionHeading>
        <div className="grid gap-8 md:grid-cols-3 md:gap-10">
          {t.focus.items.map((f, i) => (
            <div key={i}>
              <h3 className="mb-2 font-heading text-xl leading-snug text-ink">{f.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{f.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Selected projects */}
      <section className="border-t border-hairline py-14" aria-labelledby="selected-projects">
        <SectionHeading id="selected-projects">{t.home.projectsEyebrow}</SectionHeading>
        <ul className="border-t border-hairline">
          {preview.map((p) => (
            <li key={p.id} className="border-b border-hairline">
              <Link
                to={`/projects#${p.id}`}
                className="group grid grid-cols-[1fr_auto] gap-x-4 gap-y-1 py-5 sm:grid-cols-[10.5rem_1fr_auto]"
              >
                <span className="col-span-2 sm:col-span-1 sm:pt-[7px]">
                  <Tag wip={p.wip}>{p.tag}</Tag>
                </span>
                <span className="min-w-0">
                  <span className="block font-heading text-xl leading-snug text-ink transition-colors group-hover:text-accent">
                    {p.title}
                  </span>
                  <span className="mt-1 block text-sm leading-relaxed text-muted">
                    {firstSentence(p.description)}
                  </span>
                </span>
                <span
                  aria-hidden="true"
                  className="pt-1 text-muted transition-colors group-hover:text-accent"
                >
                  →
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link to="/projects" className={`mt-6 inline-block text-sm ${linkClass}`}>
          {t.home.viewAll}
        </Link>
      </section>

      {/* Experience */}
      <section className="border-t border-hairline py-14" aria-labelledby="experience">
        <SectionHeading id="experience">{t.home.experienceEyebrow}</SectionHeading>
        <p className="mb-8 max-w-xl leading-relaxed text-ink">{t.home.experienceLead}</p>
        <figure className="mb-8 max-w-xl border-l-2 border-accent pl-5">
          <blockquote className="font-heading text-lg italic leading-relaxed text-ink">
            {t.about.quote}
          </blockquote>
          <figcaption className="mt-3 text-sm text-muted">{t.about.quoteCite}</figcaption>
        </figure>
        <Link to="/about" className={`text-sm ${linkClass}`}>
          {t.home.readMore}
        </Link>
      </section>
    </div>
  );
}
