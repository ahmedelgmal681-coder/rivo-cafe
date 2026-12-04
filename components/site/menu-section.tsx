"use client";

import * as React from "react";
import { Check, Plus } from "lucide-react";
import { useBag } from "@/components/site/bag-provider";
import { useSettings } from "@/components/site/settings";
import { CATEGORIES, MENU, type CategoryId } from "@/lib/content";
import { SectionLabel } from "@/components/site/section-head";
import { cn } from "@/lib/utils";

export function MenuSection() {
  const [active, setActive] = React.useState<CategoryId>("brew");
  const { add } = useBag();
  const { d } = useSettings();
  const [justAdded, setJustAdded] = React.useState<string | null>(null);
  const toastTimer = React.useRef<number | undefined>(undefined);

  const items = MENU.filter((m) => m.category === active);

  const onAdd = (id: string, name: string) => {
    add(id);
    setJustAdded(name);
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setJustAdded(null), 2200);
  };

  React.useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  return (
    <section id="menu" className="relative overflow-clip bg-night text-chalk scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div className="reveal">
            <SectionLabel index="02" tone="light">
              {d.menuSec.label}
            </SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,6vw,5.6rem)]">{d.menuSec.title}</h2>
          </div>
          <p className="max-w-[38ch] text-[15px] leading-relaxed text-chalk/60">{d.menuSec.blurb}</p>
        </div>

        <div className="mt-12 flex flex-wrap gap-2 border-y border-chalk/12 py-4">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setActive(c)}
              aria-pressed={active === c}
              className={cn(
                "h-9 rounded-full px-4 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors",
                active === c
                  ? "bg-chalk text-night"
                  : "border border-chalk/20 text-chalk/65 hover:border-chalk/50 hover:text-chalk",
              )}
            >
              {d.menuSec.categories[c]}
            </button>
          ))}
        </div>

        <div className="mt-2 grid gap-14 lg:grid-cols-[1fr_360px] lg:gap-20">
          <ul>
            {items.map((item, i) => {
              const copy = d.menuSec.items[item.id];
              if (!copy) return null;
              return (
                <li key={item.id} className="group flex items-start gap-4 border-b border-chalk/12 py-5 md:gap-6">
                  <span className="mt-1 hidden w-6 shrink-0 font-mark text-[10px] tracking-[0.16em] text-chalk/35 sm:block">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1.5">
                      <h3 className="display-tight text-[19px] md:text-[22px]">{copy.name}</h3>
                      {copy.badge && <span className="sticker text-[8px]">{copy.badge}</span>}
                    </div>
                    <p className="mt-1 text-[12.5px] leading-relaxed text-chalk/55">{copy.note}</p>
                  </div>
                  <span className="mt-1 shrink-0 text-[12px] font-semibold tabular-nums text-chalk/80">
                    {d.ui.price(item.price)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onAdd(item.id, copy.name)}
                    aria-label={d.ui.addToBag(copy.name)}
                    className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-full border border-chalk/25 transition-colors hover:border-chalk hover:bg-chalk hover:text-night"
                  >
                    <Plus className="size-4" strokeWidth={2} />
                  </button>
                </li>
              );
            })}
          </ul>

          <aside className="relative hidden lg:block">
            <div className="sticky top-28">
              <figure className="relative overflow-hidden bg-deep">
                <img
                  src="/img/summer-drops.webp"
                  alt={d.menuSec.asideAlt}
                  className="w-full object-cover"
                  loading="lazy"
                />
                <figcaption className="sticker absolute start-3 top-3">{d.menuSec.asideSticker}</figcaption>
              </figure>
              <p className="mt-4 font-mark text-[10px] uppercase leading-relaxed tracking-[0.2em] text-chalk/45">
                {d.menuSec.asideNote}
              </p>
              <a
                href="#branches"
                className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full border border-chalk/25 text-[10.5px] font-semibold uppercase tracking-[0.18em] transition-colors hover:bg-chalk hover:text-night"
              >
                {d.menuSec.asideCta}
              </a>
            </div>
          </aside>
        </div>
      </div>

      <div
        aria-live="polite"
        className={cn(
          "pointer-events-none fixed bottom-6 left-1/2 z-[65] -translate-x-1/2 transition-all duration-300",
          justAdded ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
        )}
      >
        <span className="flex items-center gap-2 rounded-full bg-chalk px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-night shadow-[0_18px_40px_rgba(3,11,38,0.4)]">
          <Check className="size-3.5" strokeWidth={2.4} />
          {justAdded ? d.ui.added(justAdded) : ""}
        </span>
      </div>
    </section>
  );
}
