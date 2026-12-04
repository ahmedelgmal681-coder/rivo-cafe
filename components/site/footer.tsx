import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { InstagramIcon } from "@/components/ui/icons";
import { Newsletter } from "@/components/site/newsletter";
import { NAV, SITE } from "@/lib/content";

const HOURS = [
  { d: "Sun — Thu", t: "09:00 — 02:00" },
  { d: "Friday", t: "12:00 — 02:00" },
  { d: "Saturday", t: "09:00 — 02:00" },
];

export function Footer() {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-cream/12 bg-navy text-cream">
      <div className="relative z-10 mx-auto max-w-[1700px] px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <img src="/brand/logo-mark.png" alt="" width={40} height={40} className="size-10 rounded-full" />
              <span className="font-mark text-[13px] font-bold tracking-[0.26em]">RIVO</span>
              <span className="ml-2 border border-cream/25 px-2 py-1 font-mark text-[8px] tracking-[0.2em] text-cream/60">
                EST. 2K21
              </span>
            </div>
            <p className="display mt-8 text-[clamp(2.6rem,6.6vw,6rem)] leading-[0.88]">
              Let&apos;s
              <br />
              Rivo<span className="text-magenta">.</span>
            </p>
            <p className="mt-6 max-w-[40ch] text-[14px] leading-relaxed text-cream/55">
              Specialty coffee of all kinds. If you are in Mansoura, you are already close — if you are not, the
              grid is the next best thing.
            </p>
            <div className="mt-10">
              <Newsletter />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow text-cream/40">Explore</p>
              <ul className="mt-4 space-y-2.5">
                {NAV.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[13px] text-cream/75 transition-colors hover:text-cream">
                      {l.label}
                    </a>
                  </li>
                ))}
                <li>
                  <a href={SITE.instagram} target="_blank" rel="noreferrer noopener" className="text-[13px] text-cream/75 transition-colors hover:text-cream">
                    The grid
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-cream/40">Visit</p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-cream/75">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-cream/40" strokeWidth={1.8} />
                  <span>
                    El-Teraa St, next to
                    <br />
                    Aseer El Kotob
                    <br />
                    Mansoura 35511
                  </span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="size-3.5 shrink-0 text-cream/40" strokeWidth={1.8} />
                  <a href={SITE.phoneHref} className="transition-colors hover:text-cream">
                    {SITE.phone}
                  </a>
                </li>
              </ul>
              <ul className="mt-5 space-y-1.5 border-t border-cream/12 pt-4 text-[11px] text-cream/45">
                {HOURS.map((h) => (
                  <li key={h.d} className="flex justify-between gap-3">
                    <span className="uppercase tracking-[0.14em]">{h.d}</span>
                    <span className="tabular-nums">{h.t}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-cream/40">Order</p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-cream/75">
                <li>
                  <a href={SITE.talabat} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 transition-colors hover:text-cream">
                    Talabat <ArrowUpRight className="size-3.5" />
                  </a>
                </li>
                <li>
                  <a href={SITE.phoneHref} className="transition-colors hover:text-cream">
                    Call & collect
                  </a>
                </li>
                <li>
                  <a href={SITE.instagram} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 transition-colors hover:text-cream">
                    <InstagramIcon className="size-3.5" /> Instagram
                  </a>
                </li>
              </ul>
              <p className="mt-5 border-t border-cream/12 pt-4 text-[11px] leading-relaxed text-cream/40">
                Events, brand collabs and wholesale beans: DM the grid and we will answer.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-cream/12 py-6 text-[10px] uppercase tracking-[0.18em] text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2K26 RIVO Specialty Coffee · Mansoura, EG</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>Your coffee · Your DNA</span>
            <a href="#top" className="transition-colors hover:text-cream">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative -mb-[3vw] select-none overflow-hidden px-2">
        <p className="display translate-y-[16%] whitespace-nowrap text-center text-[25vw] leading-[0.7] text-cream/[0.07]">
          RIVO
        </p>
      </div>
    </footer>
  );
}
