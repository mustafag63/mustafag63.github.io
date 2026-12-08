import { useLanguage } from "../i18n/useLanguage.js";
import ExternalLink from "../components/ExternalLink.jsx";
import { EMAIL, GITHUB, LINKEDIN, container, cvFileName, cvHref, linkClass } from "../lib/site.js";

export default function Contact() {
  const { t, lang } = useLanguage();
  const c = t.contact;

  const rows = [
    {
      label: c.emailLabel,
      value: (
        <a href={`mailto:${EMAIL}`} className={linkClass}>
          {EMAIL}
        </a>
      ),
    },
    { label: c.linkedinLabel, value: <ExternalLink href={`https://${LINKEDIN}`}>{LINKEDIN}</ExternalLink> },
    { label: c.githubLabel, value: <ExternalLink href={`https://${GITHUB}`}>{GITHUB}</ExternalLink> },
    {
      label: c.cvLabel,
      value: (
        <a href={cvHref(lang)} download={cvFileName(lang)} className={linkClass}>
          {c.cvValue}
        </a>
      ),
    },
  ];

  return (
    <div className={`${container} pt-14`}>
      <h1 className="mb-6 text-balance font-heading text-4xl text-ink md:text-5xl">{c.eyebrow}</h1>
      <p className="mb-10 max-w-xl text-lg leading-relaxed text-ink">{c.lead}</p>

      <dl className="border-t border-hairline">
        {rows.map((r) => (
          <div
            key={r.label}
            className="grid gap-1 border-b border-hairline py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
          >
            <dt className="pt-[3px] text-xs font-medium uppercase tracking-[0.12em] text-muted">
              {r.label}
            </dt>
            <dd className="min-w-0 break-words">{r.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
