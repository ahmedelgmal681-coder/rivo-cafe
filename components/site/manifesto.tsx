import { SectionLabel } from "@/components/site/section-head";
import { STATS } from "@/lib/content";

export function Manifesto() {
  return (
    <section id="dna" className="paper relative overflow-clip bg-cream text-navy scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-36">
        <SectionLabel index="01">The DNA</SectionLabel>

        <div className="mt-10 grid items-start gap-14 lg:grid-cols-[1.12fr_0.88fr] lg:gap-20">
          <div className="reveal">
            <h2 className="display text-[clamp(2.05rem,6.2vw,6.2rem)] leading-[0.9]">
              You think you
              <br />
              ordered coffee?
            </h2>
            <p className="display mt-3 text-[clamp(2.05rem,6.2vw,6.2rem)] leading-[0.9] text-magenta">
              You just
              <br />
              rivofied
              <br />
              your DNA.
            </p>

            <div className="mt-10 grid gap-6 border-t border-navy/15 pt-8 sm:grid-cols-2">
              <p className="text-[15px] leading-relaxed text-navy/70">
                RIVO started in 2021 with one bar, one grinder and an unfashionable belief: Mansoura deserves
                specialty coffee with a personality. Five years later we still roast for the bold, still weigh
                every dose, and still think a cup should feel like a night out.
              </p>
              <p className="text-[15px] leading-relaxed text-navy/70">
                Three branches, one DNA. V6O poured to order, espresso pulled short, syrups made in house. No
                shortcuts, no hiding behind the milk — and no boring Tuesday.
              </p>
            </div>

            <dl className="mt-12 grid grid-cols-2 gap-y-8 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="border-l border-navy/15 pl-5 first:border-l-0 first:pl-0">
                  <dt className="eyebrow text-navy/45">{s.label}</dt>
                  <dd className="display mt-1 text-[clamp(2rem,3.4vw,3rem)]">{s.value}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative">
            <figure className="relative aspect-[4/5] overflow-hidden bg-navy">
              <img
                src="/img/coffee-day.webp"
                alt="Espresso being poured over a RIVO cup on a cobalt blue table"
                className="size-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/55 via-transparent to-transparent" />
              <figcaption className="sticker absolute left-4 top-4">Your coffee · Your DNA</figcaption>
              <p className="absolute bottom-4 left-4 right-4 font-mark text-[10px] uppercase leading-relaxed tracking-[0.2em] text-cream/85">
                Taste boldness. Live limitless.
              </p>
            </figure>

            <figure className="absolute -bottom-10 -left-10 hidden w-[46%] border-[6px] border-cream shadow-[0_24px_60px_rgba(6,24,74,0.35)] md:block">
              <img
                src="/img/cups-stack.webp"
                alt="Stacks of RIVO paper cups behind a Let's Rivo sticker"
                className="block w-full"
                loading="lazy"
              />
            </figure>

            <div className="mt-16 flex items-center justify-between border-t border-navy/15 pt-4 md:mt-20">
              <span className="eyebrow text-navy/45">World Coffee Day · 2K26</span>
              <span className="font-mark text-[10px] tracking-[0.2em] text-navy/45">@rivo_coffee</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
