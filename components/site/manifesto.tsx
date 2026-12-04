"use client";

import { SectionLabel } from "@/components/site/section-head";
import { useSettings } from "@/components/site/settings";
import { STAT_VALUES } from "@/lib/content";

export function Manifesto() {
  const { d } = useSettings();

  return (
    <section id="dna" className="paper relative overflow-clip bg-paper text-ink scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel index="01">{d.dna.label}</SectionLabel>

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
          <div className="reveal">
            <h2 className="display text-[clamp(2.05rem,6.2vw,6.2rem)]">{d.dna.h1a}</h2>
            <p className="display mt-3 text-[clamp(2.05rem,6.2vw,6.2rem)] text-magenta">{d.dna.h1b}</p>

            <div className="mt-10 grid gap-6 border-t border-ink/15 pt-8 sm:grid-cols-2">
              <p className="text-[15px] leading-relaxed text-ink/70">{d.dna.p1}</p>
              <p className="text-[15px] leading-relaxed text-ink/70">{d.dna.p2}</p>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {STAT_VALUES.map((value, i) => (
                <div key={i} className="border-s border-ink/15 ps-5 first:border-s-0 first:ps-0">
                  <dt className="eyebrow text-ink/45">{d.dna.stats[i]}</dt>
                  <dd className="display mt-1 text-[clamp(2rem,3.4vw,3rem)]">{value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <figure className="relative aspect-[4/5] overflow-hidden bg-night">
              <img
                src="/img/coffee-day.webp"
                alt={d.dna.alt1}
                className="size-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-night/55 via-transparent to-transparent" />
              <figcaption className="sticker absolute start-4 top-4">{d.dna.sticker}</figcaption>
              <p className="absolute inset-x-4 bottom-4 font-mark text-[10px] uppercase leading-relaxed tracking-[0.2em] text-chalk/85">
                {d.dna.figureNote}
              </p>
            </figure>

            <figure className="absolute -bottom-10 -start-10 hidden w-[46%] border-[6px] border-paper shadow-[0_24px_60px_rgba(3,11,38,0.35)] md:block">
              <img src="/img/cups-stack.webp" alt={d.dna.alt2} className="block w-full" loading="lazy" />
            </figure>

            <div className="mt-16 flex items-center justify-between border-t border-ink/15 pt-4 md:mt-20">
              <span className="eyebrow text-ink/45">{d.dna.endNote}</span>
              <span className="font-mark text-[10px] tracking-[0.2em] text-ink/45">@rivo_coffee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
