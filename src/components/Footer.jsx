import { useLanguage } from "../i18n/useLanguage.js";
import { container } from "../lib/site.js";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="mt-20 border-t border-hairline">
      <div className={`${container} py-6`}>
        <p className="text-xs text-muted">{t.footer}</p>
      </div>
    </footer>
  );
}
