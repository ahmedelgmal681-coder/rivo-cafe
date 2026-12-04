"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/site/section-head";
import { useSettings } from "@/components/site/settings";
import { SITE } from "@/lib/content";

export function BrewBar() {
  const { d } = useSettings();

  return (
    <section id="brew" className="paper relative overflow-clip bg-paper-2 text-ink scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <figure className="relative aspect-[4/5] overflow-hidden bg-night">
              <img
                src="/img/chemex.webp"
                alt={d.brew.alt}
                className="size-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute start-4 top-4 flex flex-col items-start gap-2">
                <span className="sticker">{d.brew.sticker}</span>
                <span className="bg-night px-2 py-1 font-mark text-[9px] tracking-[0.22em] text-chalk">
                  {d.brew.figureNote}
                </span>
              </figcaption>
            </figure>
            <div className="mt-4 flex items-center justify-between border-t border-ink/20 pt-3">
              <span className="eyebrow text-ink/45">{d.brew.figureCaption}</span>
              <span className="eyebrow text-ink/45">{d.brew.figureArea}</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionLabel index="03">{d.brew.label}</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
              {d.brew.title1}
              {"\n"}
              <span className="chroma">{d.brew.title2}</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-ink/70">{d.brew.body}</p>

            <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
              {d.brew.origins.map((o) => (
                <li key={o.n} className="grid grid-cols-[auto_1fr_auto] items-start gap-4 py-5 sm:gap-6">
                  <span className="font-mark text-[10px] tracking-[0.16em] text-ink/40">{o.n}</span>
                  <div>
                    <h3 className="display-tight text-[clamp(1.4rem,2.4vw,2rem)]">{o.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-ink/45">{o.process}</p>
                    <p className="mt-2 text-[13px] text-ink/65">{o.notes}</p>
                    <p className="mt-1 font-mark text-[9.5px] uppercase tracking-[0.18em] text-magenta">{o.pour}</p>
                  </div>
                  <span className="pt-1 text-[12px] font-semibold tabular-nums text-ink/80">
                    {d.ui.price(o.price)}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {d.brew.steps.map((s) => (
                <div key={s.n}>
                  <p className="font-mark text-[9.5px] tracking-[0.2em] text-ink/35">{s.n}</p>
                  <h4 className="display-tight mt-1 text-sm">{s.title}</h4>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-ink/60">{s.body}</p>
                </div>
              ))}
            </div>

            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-10 inline-flex h-12 items-center gap-3 rounded-full bg-solid px-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-solid-ink transition-opacity hover:opacity-90"
            >
              {d.brew.cta}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
