import { useTranslation } from "react-i18next";
import { Languages } from "lucide-react";

export function LangSwitcher() {
  const { i18n } = useTranslation();
  const current = i18n.resolvedLanguage?.startsWith("en") ? "en" : "fr";
  const toggle = () => i18n.changeLanguage(current === "fr" ? "en" : "fr");

  return (
    <button
      onClick={toggle}
      className="inline-flex items-center gap-1.5 rounded-full border border-border bg-card/60 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-foreground/80 backdrop-blur transition hover:bg-brand hover:text-brand-foreground"
      aria-label="Change language"
    >
      <Languages className="h-3.5 w-3.5" />
      {current === "fr" ? "FR · EN" : "EN · FR"}
    </button>
  );
}
