import { useLanguage } from "../i18n/useLanguage.js";
import SectionHeading from "../components/SectionHeading.jsx";
import Tag from "../components/Tag.jsx";
import { container } from "../lib/site.js";

export default function About() {
  const { t } = useLanguage();
  const a = t.about;

  return (
    <div className={`${container} pt-14`}>
      <h1 className="mb-8 text-balance font-heading text-4xl text-ink md:text-5xl">{a.eyebrow}</h1>
      <p className="pb-14 text-lg leading-relaxed text-ink">{a.body}</p>

      {/* Experience */}
      <section className="border-t border-hairline py-14" aria-labelledby="experience">
        <SectionHeading id="experience">{a.experienceEyebrow}</SectionHeading>

        <div className="mb-1 flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
          <h3 className="font-heading text-2xl text-ink">{a.role}</h3>
          <span className="font-mono text-xs text-muted">{a.dateRange}</span>
        </div>
        <p className="text-ink">{a.org}</p>
        <p className="mb-6 text-sm text-muted">{a.supervisor}</p>

        <ul className="mb-10 space-y-3">
          {a.items.map((item, i) => (
            <li key={i} className="flex gap-3 leading-relaxed text-ink">
              <span aria-hidden="true" className="shrink-0 text-muted">—</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <figure className="border-l-2 border-accent pl-5">
          <blockquote className="font-heading text-lg italic leading-relaxed text-ink">
            {a.quote}
          </blockquote>
          <figcaption className="mt-3 text-sm text-muted">{a.quoteCite}</figcaption>
        </figure>
      </section>

      {/* Skills */}
      <section className="border-t border-hairline py-14" aria-labelledby="skills">
        <SectionHeading id="skills">{a.skillsEyebrow}</SectionHeading>
        <dl className="border-t border-hairline">
          {a.skills.map((s) => (
            <div
              key={s.title}
              className="grid gap-1 border-b border-hairline py-3 sm:grid-cols-[11rem_1fr] sm:gap-6"
            >
              <dt className="text-sm font-medium text-ink">{s.title}</dt>
              <dd className="text-sm leading-relaxed text-muted">{s.items}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Certifications */}
      <section className="border-t border-hairline py-14" aria-labelledby="certifications">
        <SectionHeading id="certifications">{a.certsEyebrow}</SectionHeading>
        <ul className="border-t border-hairline">
          {a.certs.map((c) => (
            <li
              key={c.name}
              className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-hairline py-3"
            >
              <span className="text-ink">
                {c.name}
                {c.status && (
                  <span className="ml-3">
                    <Tag wip>{c.status}</Tag>
                  </span>
                )}
              </span>
              <span className="text-sm text-muted">{c.issuer}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Education */}
      <section className="border-t border-hairline pt-14" aria-labelledby="education">
        <SectionHeading id="education">{a.eduEyebrow}</SectionHeading>
        <h3 className="font-heading text-2xl text-ink">{a.degree}</h3>
        <p className="mt-1 text-sm text-muted">{a.eduMeta}</p>
      </section>
    </div>
  );
}
