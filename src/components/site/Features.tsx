import { useTranslation } from "react-i18next";
import { Zap, Boxes, Receipt, BarChart3, Wallet, Users } from "lucide-react";

const items = [
  { key: "sales", icon: Zap, tone: "sun" },
  { key: "stock", icon: Boxes, tone: "leaf" },
  { key: "receipts", icon: Receipt, tone: "clay" },
  { key: "dashboard", icon: BarChart3, tone: "brand" },
  { key: "credit", icon: Wallet, tone: "sun" },
  { key: "team", icon: Users, tone: "leaf" },
] as const;

const toneClass: Record<string, string> = {
  sun: "bg-sun/15 text-sun",
  leaf: "bg-leaf/15 text-leaf",
  clay: "bg-clay/15 text-clay",
  brand: "bg-brand/10 text-brand",
};

export function Features() {
  const { t } = useTranslation();
  return (
    <section id="features" className="border-t border-border bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-accent">{t("features.kicker")}</span>
          <h2 className="mt-3 font-display text-4xl font-bold tracking-tight text-balance md:text-5xl">
            {t("features.title")}
          </h2>
          <p className="mt-4 text-lg text-foreground/70">{t("features.subtitle")}</p>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, icon: Icon, tone }) => (
            <div
              key={key}
              className="group relative overflow-hidden rounded-3xl border border-border bg-card p-6 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-foreground/5"
            >
              <div className={`mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl ${toneClass[tone]}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="font-display text-xl font-bold">{t(`features.items.${key}.title`)}</h3>
              <p className="mt-2 text-sm leading-relaxed text-foreground/65">
                {t(`features.items.${key}.desc`)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
