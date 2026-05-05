import { useTranslation } from "react-i18next";

const steps = ["one", "two", "three"] as const;

export function HowItWorks() {
  const { t } = useTranslation();
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{t("how.kicker")}</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight md:text-5xl">{t("how.title")}</h2>
        </div>
        <ol className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <li key={s} className="relative rounded-3xl border border-border bg-card p-7">
              <div className="font-display text-7xl font-bold text-brand/15">0{i + 1}</div>
              <h3 className="-mt-4 font-display text-2xl font-bold">{t(`how.steps.${s}.title`)}</h3>
              <p className="mt-2 text-foreground/70">{t(`how.steps.${s}.desc`)}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
