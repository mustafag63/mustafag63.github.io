import { useLanguage } from "../i18n/useLanguage.js";
import SectionHeading from "../components/SectionHeading.jsx";
import Tag from "../components/Tag.jsx";
import ExternalLink from "../components/ExternalLink.jsx";
import { container } from "../lib/site.js";

// "Lead-in: rest" → lead-in rendered at weight 500. Only short lead-ins count,
// so a colon deep inside a sentence is left alone.
function Bullet({ text }) {
  const idx = text.indexOf(":");
  if (idx > 0 && idx <= 80) {
    return (
      <>
        <span className="font-medium text-ink">{text.slice(0, idx + 1)}</span>
        {text.slice(idx + 1)}
      </>
    );
  }
  return text;
}

function Links({ links }) {
  if (!links || links.length === 0) return null;
  return (
    <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
      {links.map((l) => (
        <ExternalLink key={l.url} href={l.url}>
          {l.label}
        </ExternalLink>
      ))}
    </div>
  );
}

export default function Projects() {
  const { t, projects } = useLanguage();
  const other = t.projects.otherWork;

  return (
    <div className={`${container} pt-14`}>
      <h1 className="mb-10 text-balance font-heading text-4xl text-ink md:text-5xl">{t.projects.eyebrow}</h1>

      <div className="border-t border-hairline">
        {projects.map((p) => (
          <article
            key={p.id}
            id={p.id}
            aria-labelledby={`${p.id}-title`}
            className="scroll-mt-20 border-b border-hairline py-12"
          >
            {p.tag && (
              <p className="mb-3">
                <Tag wip={p.wip}>{p.tag}</Tag>
              </p>
            )}
            <h2 id={`${p.id}-title`} className="mb-4 text-balance font-heading text-2xl leading-snug text-ink md:text-[28px]">
              {p.title}
            </h2>
            <p className="mb-6 leading-relaxed text-ink">{p.description}</p>

            {p.bullets.length > 0 && (
              <ul className="mb-6 space-y-3">
                {p.bullets.map((b, i) => (
                  <li key={i} className="flex gap-3 leading-relaxed text-muted">
                    <span aria-hidden="true" className="mt-[0.6em] h-1.5 w-1.5 shrink-0 bg-accent" />
                    <span>
                      <Bullet text={b} />
                    </span>
                  </li>
                ))}
              </ul>
            )}

            <p className="mb-4 font-mono text-xs leading-relaxed text-muted">{p.stack}</p>

            <Links links={p.links} />
            {p.note && <p className="text-sm text-muted">{p.note}</p>}
          </article>
        ))}
      </div>

      {/* Other work */}
      <section className="pt-14" aria-labelledby="other-work">
        <SectionHeading id="other-work">{other.eyebrow}</SectionHeading>
        <p className="-mt-3 mb-6 text-sm text-muted">{other.note}</p>
        <ul className="border-t border-hairline">
          {other.items.map((o) => (
            <li key={o.name} className="border-b border-hairline py-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                <h3 className="font-heading text-lg text-ink">{o.name}</h3>
                <Links links={o.links} />
              </div>
              <p className="mt-1 text-sm leading-relaxed text-muted">{o.description}</p>
              {o.stack && <p className="mt-2 font-mono text-xs text-muted">{o.stack}</p>}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
