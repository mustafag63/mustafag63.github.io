import { linkClass } from "../lib/site.js";

// Opens in a new tab with a visible ↗.
export default function ExternalLink({ href, children, className = "" }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${linkClass} ${className}`}
    >
      {children}
      <span aria-hidden="true"> ↗</span>
    </a>
  );
}
