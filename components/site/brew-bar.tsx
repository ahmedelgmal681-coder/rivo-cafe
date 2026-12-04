import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/site/section-head";
import { SITE, egp } from "@/lib/content";

const ORIGINS = [
  {
    n: "01",
    name: "Ethiopia",
    process: "Washed · Guji",
    notes: "Bergamot, jasmine, white peach",
    price: 150,
    pour: "V6O · 15g : 250g · 2:45",
  },
  {
    n: "02",
    name: "Colombia",
    process: "Washed · Huila",
    notes: "Red apple, panela, cocoa",
    price: 190,
    pour: "V6O · 15g : 250g · 2:30",
  },
];

const STEPS = [
  { n: "01", title: "Weigh", body: "Every dose on the scale. No eyeballing, no guessing, no luck." },
  { n: "02", title: "Pour", body: "Bloomed, then poured in three slow circles to the second." },
  { n: "03", title: "Taste", body: "If it is not right, it does not leave the bar. Simple as that." },
];

export function BrewBar() {
  return (
    <section id="brew" className="paper relative overflow-clip bg-cream-2 text-navy scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-32">
        <div className="grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <figure className="relative aspect-[4/5] overflow-hidden bg-navy">
              <img
                src="/img/chemex.webp"
                alt="A RIVO cup resting on a glass carafe of brewed coffee"
                className="size-full object-cover"
                loading="lazy"
              />
              <figcaption className="absolute left-4 top-4 flex flex-col items-start gap-2">
                <span className="sticker">V6O</span>
                <span className="bg-navy px-2 py-1 font-mark text-[9px] tracking-[0.22em] text-cream">
                  POURED TO ORDER
                </span>
              </figcaption>
            </figure>
            <div className="mt-4 flex items-center justify-between border-t border-navy/20 pt-3">
              <span className="eyebrow text-navy/45">The brew bar</span>
              <span className="eyebrow text-navy/45">El-Teraa · Mansoura</span>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <SectionLabel index="03">The brew bar</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,5.6vw,5.2rem)]">
              Slow pour.
              <br />
              <span className="chroma">Loud flavour.</span>
            </h2>
            <p className="mt-6 max-w-[46ch] text-[15px] leading-relaxed text-navy/70">
              Two single origins on the bar at all times, rotated as the crop changes. Everything is hand poured
              through a V6O, weighed to the gram, and served in the cup we would want it in.
            </p>

            <ul className="mt-10 divide-y divide-navy/15 border-y border-navy/15">
              {ORIGINS.map((o) => (
                <li key={o.n} className="grid grid-cols-[auto_1fr_auto] items-start gap-4 py-5 sm:gap-6">
                  <span className="font-mark text-[10px] tracking-[0.16em] text-navy/40">{o.n}</span>
                  <div>
                    <h3 className="display-tight text-[clamp(1.4rem,2.4vw,2rem)]">{o.name}</h3>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-navy/45">{o.process}</p>
                    <p className="mt-2 text-[13px] text-navy/65">{o.notes}</p>
                    <p className="mt-1 font-mark text-[9.5px] uppercase tracking-[0.18em] text-magenta">
                      {o.pour}
                    </p>
                  </div>
                  <span className="pt-1 text-[12px] font-semibold tabular-nums text-navy/80">{egp(o.price)}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-6 sm:grid-cols-3">
              {STEPS.map((s) => (
                <div key={s.n}>
                  <p className="font-mark text-[9.5px] tracking-[0.2em] text-navy/35">{s.n}</p>
                  <h4 className="display-tight mt-1 text-sm">{s.title}</h4>
                  <p className="mt-1.5 text-[12px] leading-relaxed text-navy/60">{s.body}</p>
                </div>
              ))}
            </div>

            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer noopener"
              className="mt-10 inline-flex h-12 items-center gap-3 rounded-full bg-navy px-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-blue"
            >
              Order a pour
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
