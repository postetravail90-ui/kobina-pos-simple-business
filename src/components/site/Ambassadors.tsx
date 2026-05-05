import { useTranslation } from "react-i18next";
import { Sparkles, ArrowRight } from "lucide-react";

export function Ambassadors() {
  const { t } = useTranslation();
  return (
    <section id="ambassadors" className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] bg-foreground p-10 text-background md:p-16">
          <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-accent/30 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-80 w-80 rounded-full bg-leaf/30 blur-3xl" />
          <div className="relative grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-background/10 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                <Sparkles className="h-3.5 w-3.5" /> {t("ambassadors.kicker")}
              </span>
              <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-balance md:text-5xl">
                {t("ambassadors.title")}
              </h2>
              <p className="mt-4 text-lg text-background/75">{t("ambassadors.subtitle")}</p>
              <ul className="mt-6 space-y-2 text-background/85">
                <li>· {t("ambassadors.bullet1")}</li>
                <li>· {t("ambassadors.bullet2")}</li>
                <li>· {t("ambassadors.bullet3")}</li>
              </ul>
              <a
                href="#cta"
                className="mt-8 inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3.5 text-base font-semibold text-accent-foreground transition hover:opacity-90"
              >
                {t("ambassadors.cta")} <ArrowRight className="h-5 w-5" />
              </a>
            </div>
            <div className="relative">
              <div className="rounded-3xl border border-background/20 bg-background/5 p-6 backdrop-blur">
                <div className="text-xs font-semibold uppercase tracking-wider text-background/60">Tes gains ce mois</div>
                <div className="mt-2 font-display text-5xl font-bold">142 000 F</div>
                <div className="mt-1 text-sm text-leaf">+ 24 inscriptions</div>
                <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                  {[
                    { v: "20%", l: "Commission" },
                    { v: "24h", l: "Paiement" },
                    { v: "∞", l: "Filleuls" },
                  ].map((x) => (
                    <div key={x.l} className="rounded-2xl bg-background/10 p-3">
                      <div className="font-display text-xl font-bold text-accent">{x.v}</div>
                      <div className="text-xs text-background/60">{x.l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
