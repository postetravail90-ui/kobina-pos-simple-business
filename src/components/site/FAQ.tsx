import { useTranslation } from "react-i18next";
import { Plus } from "lucide-react";

export function FAQ() {
  const { t } = useTranslation();
  const items = t("faq.items", { returnObjects: true }) as { q: string; a: string }[];
  return (
    <section id="faq" className="border-t border-border bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-4 md:px-8">
        <h2 className="font-display text-4xl font-bold tracking-tight md:text-5xl">{t("faq.title")}</h2>
        <div className="mt-10 divide-y divide-border rounded-3xl border border-border bg-card">
          {items.map((it, i) => (
            <details key={i} className="group p-6 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-start justify-between gap-4">
                <span className="font-display text-lg font-semibold">{it.q}</span>
                <Plus className="mt-1 h-5 w-5 flex-none text-foreground/50 transition group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-foreground/70">{it.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
