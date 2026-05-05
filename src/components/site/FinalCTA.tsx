import { useTranslation } from "react-i18next";
import { ArrowRight } from "lucide-react";

export function FinalCTA() {
  const { t } = useTranslation();
  return (
    <section id="cta" className="py-24">
      <div className="mx-auto max-w-4xl px-4 text-center md:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight text-balance md:text-6xl">
          {t("finalCta.title")}
        </h2>
        <p className="mx-auto mt-5 max-w-2xl text-lg text-foreground/70">{t("finalCta.subtitle")}</p>
        <a
          href="#"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-foreground px-7 py-4 text-base font-semibold text-background shadow-xl shadow-foreground/15 transition hover:bg-brand"
        >
          {t("finalCta.cta")} <ArrowRight className="h-5 w-5" />
        </a>
      </div>
    </section>
  );
}
