import { ArrowUpRight, Clock, Phone } from "lucide-react";
import { SectionLabel } from "@/components/site/section-head";
import { BRANCHES, SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Branches() {
  return (
    <section id="branches" className="paper relative overflow-clip bg-cream text-navy scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="06">Branches</SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,6vw,5.6rem)]">
              Three doors.
              <br />
              One DNA.
            </h2>
          </div>
          <p className="max-w-[34ch] text-[15px] leading-relaxed text-navy/65">
            Open early, open late, open on Fridays after noon prayer. Come for a V6O, stay for the playlist.
          </p>
        </div>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <ul className="border-t border-navy/15">
            {BRANCHES.map((b) => (
              <li key={b.n}>
                <div
                  className={cn(
                    "group grid grid-cols-[auto_1fr_auto] items-start gap-4 border-b border-navy/15 py-6 transition-colors sm:gap-6",
                    b.status === "soon" ? "opacity-70" : "hover:bg-navy hover:text-cream",
                  )}
                >
                  <span className="font-mark text-[10px] tracking-[0.16em] opacity-45">{b.n}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="display-tight text-[clamp(1.5rem,3vw,2.4rem)]">{b.name}</h3>
                      {b.status === "soon" ? (
                        <span className="border border-current px-2 py-0.5 font-mark text-[8px] tracking-[0.18em]">
                          2K27
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] opacity-55">
                          <span className="size-1.5 rounded-full bg-magenta" />
                          Open
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-[13px] opacity-70">
                      {b.address} · {b.area}
                    </p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.16em] opacity-50">{b.hours}</p>
                    <p className="mt-3 max-w-[46ch] text-[12.5px] leading-relaxed opacity-60">{b.note}</p>
                  </div>
                  <span className="hidden shrink-0 text-[9px] uppercase tracking-[0.2em] opacity-40 sm:block">
                    Mansoura
                  </span>
                </div>
              </li>
            ))}
          </ul>

          <aside className="relative">
            <div className="sticky top-28 overflow-hidden bg-navy text-cream">
              <div className="relative grain isolate p-7">
                <div className="flex items-center gap-3">
                  <img src="/brand/logo-mark.png" alt="" width={34} height={34} className="size-[34px] rounded-full" />
                  <div>
                    <p className="font-mark text-[11px] tracking-[0.24em]">RIVO</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-cream/45">Delivery & takeaway</p>
                  </div>
                </div>

                <p className="display mt-8 text-[clamp(1.7rem,2.6vw,2.3rem)] leading-[0.95]">
                  Can&apos;t make
                  <br />
                  it in?
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-cream/60">
                  We are on Talabat across Mansoura, and the bar answers the phone until close.
                </p>

                <dl className="mt-7 space-y-3 border-t border-cream/15 pt-5 text-[12px]">
                  <div className="flex items-center gap-2.5">
                    <Clock className="size-3.5 text-cream/45" strokeWidth={1.8} />
                    <dt className="uppercase tracking-[0.14em] text-cream/45">Hours</dt>
                    <dd className="ml-auto tabular-nums">{SITE.hours}</dd>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <Phone className="size-3.5 text-cream/45" strokeWidth={1.8} />
                    <dt className="uppercase tracking-[0.14em] text-cream/45">Call</dt>
                    <dd className="ml-auto tabular-nums">{SITE.phone}</dd>
                  </div>
                </dl>

                <a
                  href={SITE.talabat}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="mt-6 flex h-12 items-center justify-between rounded-full bg-cream px-5 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-navy transition-colors hover:bg-cream-2"
                >
                  Order on Talabat
                  <ArrowUpRight className="size-4" strokeWidth={2} />
                </a>
                <a
                  href={SITE.phoneHref}
                  className="mt-2 flex h-11 items-center justify-center rounded-full border border-cream/25 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/85 transition-colors hover:bg-cream/10"
                >
                  Call the bar
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
