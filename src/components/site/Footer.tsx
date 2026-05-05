import { useTranslation } from "react-i18next";

export function Footer() {
  const { t } = useTranslation();
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 md:grid-cols-4 md:px-8">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand text-brand-foreground font-display text-lg font-bold">K</span>
            <span className="font-display text-lg font-bold tracking-tight">KOBINA<span className="text-accent">-PRO</span></span>
          </div>
          <p className="mt-4 max-w-sm text-sm text-foreground/65">{t("footer.tagline")}</p>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-foreground/50">{t("footer.product")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-foreground/75">
            <li><a href="#features" className="hover:text-foreground">{t("nav.features")}</a></li>
            <li><a href="#pricing" className="hover:text-foreground">{t("nav.pricing")}</a></li>
            <li><a href="#ambassadors" className="hover:text-foreground">{t("nav.ambassadors")}</a></li>
          </ul>
        </div>
        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-foreground/50">{t("footer.company")}</h4>
          <ul className="mt-3 space-y-2 text-sm text-foreground/75">
            <li><a href="#" className="hover:text-foreground">Contact</a></li>
            <li><a href="#" className="hover:text-foreground">Blog</a></li>
            <li><a href="#" className="hover:text-foreground">{t("footer.legal")}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border py-6 text-center text-xs text-foreground/50">
        © {new Date().getFullYear()} KOBINA-PRO. {t("footer.rights")}
      </div>
    </footer>
  );
}
