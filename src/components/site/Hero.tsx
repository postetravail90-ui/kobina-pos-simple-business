import { useTranslation } from "react-i18next";
import { ArrowRight, PlayCircle, Wifi, Smartphone, MessageCircle } from "lucide-react";
import heroImage from "@/assets/hero-shopkeeper.jpg";

export function Hero() {
  const { t } = useTranslation();

  return (
    <section id="top" className="relative overflow-hidden bg-grain">
      <div className="absolute inset-x-0 top-0 -z-10 h-[600px] gradient-warm" />
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-16 md:grid-cols-12 md:gap-8 md:px-8 md:py-24">
        <div className="md:col-span-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-brand/20 bg-brand-soft px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
            {t("hero.badge")}
          </span>
          <h1 className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-balance md:text-7xl">
            {t("hero.title1")} <br />
            <span className="bg-gradient-to-br from-accent via-clay to-brand bg-clip-text text-transparent">
              {t("hero.title2")}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-foreground/70 text-pretty md:text-xl">
            {t("hero.subtitle")}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#cta"
              className="group inline-flex items-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-base font-semibold text-background shadow-lg shadow-foreground/10 transition hover:bg-brand hover:text-brand-foreground"
            >
              {t("hero.ctaPrimary")}
              <ArrowRight className="h-5 w-5 transition group-hover:translate-x-0.5" />
            </a>
            <a
              href="#demo"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-6 py-3.5 text-base font-semibold text-foreground transition hover:bg-secondary"
            >
              <PlayCircle className="h-5 w-5" />
              {t("hero.ctaSecondary")}
            </a>
          </div>

          <p className="mt-6 text-sm font-medium uppercase tracking-wider text-foreground/50">
            {t("hero.proof")}
          </p>

          <dl className="mt-8 grid grid-cols-3 gap-4 border-t border-border pt-6">
            {[
              { icon: Wifi, k: "stats.offline", d: "stats.offlineDesc" },
              { icon: Smartphone, k: "stats.light", d: "stats.lightDesc" },
              { icon: MessageCircle, k: "stats.simple", d: "stats.simpleDesc" },
            ].map(({ icon: Icon, k, d }) => (
              <div key={k}>
                <Icon className="h-5 w-5 text-accent" />
                <dt className="mt-2 font-display text-sm font-bold">{t(k)}</dt>
                <dd className="text-xs text-foreground/60">{t(d)}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative md:col-span-6">
          <div className="absolute -inset-8 -z-10 rounded-[3rem] bg-gradient-to-br from-sun/30 via-clay/20 to-brand/30 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-border bg-card shadow-2xl shadow-foreground/10">
            <img
              src={heroImage}
              alt="Commerçante ivoirienne utilisant KOBINA-PRO sur son téléphone à son étal"
              width={1280}
              height={1280}
              className="aspect-square w-full object-cover"
            />
          </div>
          {/* Floating receipt card */}
          <div className="absolute -bottom-6 -left-4 hidden w-64 rotate-[-4deg] rounded-2xl border border-border bg-card p-4 shadow-xl sm:block">
            <div className="flex items-center justify-between text-xs font-semibold text-foreground/60">
              <span>Reçu #0142</span>
              <span className="rounded-full bg-leaf/15 px-2 py-0.5 text-leaf">Payé</span>
            </div>
            <div className="mt-3 space-y-1.5 font-mono text-sm">
              <div className="flex justify-between"><span>Attiéké poisson</span><span>2 500</span></div>
              <div className="flex justify-between"><span>Bissap × 2</span><span>1 000</span></div>
            </div>
            <div className="mt-3 flex justify-between border-t border-dashed border-border pt-2 font-display font-bold">
              <span>Total</span><span>3 500 F</span>
            </div>
          </div>
          {/* Floating CA card */}
          <div className="absolute -right-2 -top-4 hidden rotate-[5deg] rounded-2xl border border-border bg-card px-5 py-3 shadow-xl sm:block">
            <div className="text-xs font-semibold uppercase tracking-wider text-foreground/50">CA aujourd'hui</div>
            <div className="font-display text-2xl font-bold text-brand">87 400 F</div>
            <div className="text-xs font-medium text-leaf">+18% vs hier</div>
          </div>
        </div>
      </div>
    </section>
  );
}
