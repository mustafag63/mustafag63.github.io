// Small uppercase eyebrow used as the section's <h2>.
export default function SectionHeading({ children, id }) {
  return (
    <h2
      id={id}
      className="mb-6 text-balance text-xs font-medium uppercase tracking-[0.12em] text-muted"
    >
      {children}
    </h2>
  );
}
