// Small mono label. Status labels (wip) use the accent color.
export default function Tag({ children, wip = false }) {
  if (!children) return null;
  return (
    <span
      className={`font-mono text-[11px] uppercase tracking-[0.08em] ${
        wip ? "text-accent" : "text-muted"
      }`}
    >
      {children}
    </span>
  );
}
