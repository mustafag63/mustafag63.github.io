// Language-agnostic contact details and shared class strings.
export const EMAIL = "mustafagocmen6363@gmail.com";
export const LINKEDIN = "linkedin.com/in/mustafa-gocmen-6a4387337";
export const GITHUB = "github.com/mustafag63";

export const cvHref = (lang) => `/cv/CV-Mustafa-${lang.toUpperCase()}.pdf`;
export const cvFileName = (lang) => `CV-Mustafa-Gocmen-${lang.toUpperCase()}.pdf`;

// Inline text link: ink, accent + underline on hover.
export const linkClass =
  "text-ink underline-offset-4 decoration-1 transition-colors hover:text-accent hover:underline";

// Secondary action: always-underlined text link.
export const secondaryClass =
  "text-ink underline underline-offset-4 decoration-1 decoration-hairline transition-colors hover:text-accent hover:decoration-accent";

// Primary action: solid ink block, square corners.
export const primaryClass =
  "inline-block bg-ink text-bg px-4 py-2.5 text-sm font-medium transition-colors hover:bg-accent";

// Page container.
export const container = "mx-auto w-full max-w-3xl px-6";
