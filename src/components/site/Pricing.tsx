import { useTranslation } from "react-i18next";
import { Check } from "lucide-react";

const plans = [
  { key: "free", popular: false },
  { key: "basic", popular: true },
  { key: "pro", popular: false },
] as const;

export function Pricing() {
  const { t } = useTranslation();
  return (
    <section id="pricing" className="border-t border-border bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{t("pricing.kicker")}</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{t("pricing.title")}</h2>
          <p className="mt-4 text-lg text-foreground/70">{t("pricing.subtitle")}</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {plans.map(({ key, popular }) => {
            const features = t(`pricing.plans.${key}.features`, { returnObjects: true }) as string[];
            return (
              <div
                key={key}
                className={`relative flex flex-col rounded-3xl border p-7 ${
                  popular
                    ? "border-brand bg-card shadow-xl shadow-brand/10 md:-translate-y-3"
                    : "border-border bg-card"
                }`}
              >
                {popular && (
                  <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wider text-accent-foreground">
                    {t("pricing.popular")}
                  </span>
                )}
                <h3 className="font-display text-xl font-bold">{t(`pricing.plans.${key}.name`)}</h3>
                <p className="text-sm text-foreground/60">{t(`pricing.plans.${key}.desc`)}</p>
                <div className="mt-5 flex items-baseline gap-1">
                  <span className="font-display text-4xl font-bold">{t(`pricing.plans.${key}.price`)}</span>
                  <span className="text-sm text-foreground/60">{t("pricing.monthly")}</span>
                </div>
                <ul className="mt-6 flex-1 space-y-3">
                  {features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className="mt-0.5 h-4 w-4 flex-none text-leaf" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className={`mt-7 inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold transition ${
                    popular
                      ? "bg-brand text-brand-foreground hover:opacity-90"
                      : "border border-border bg-background hover:bg-secondary"
                  }`}
                >
                  {t("pricing.cta")} {t(`pricing.plans.${key}.name`)}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
