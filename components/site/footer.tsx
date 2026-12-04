"use client";

import { ArrowUpRight, MapPin, Phone } from "lucide-react";
import { Newsletter } from "@/components/site/newsletter";
import { useSettings } from "@/components/site/settings";
import { InstagramIcon } from "@/components/ui/icons";
import { NAV, SITE } from "@/lib/content";

export function Footer() {
  const { d } = useSettings();
  const f = d.footer;

  return (
    <footer id="contact" className="relative overflow-hidden border-t border-chalk/12 bg-night text-chalk">
      <div className="relative z-10 mx-auto max-w-[1700px] px-5 pt-20 md:px-10 md:pt-24">
        <div className="grid gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <div className="flex items-center gap-3">
              <img src="/brand/logo-mark.png" alt="" width={40} height={40} className="size-10 rounded-full" />
              <span className="font-mark text-[13px] font-bold tracking-[0.26em]">{d.brand}</span>
              <span className="ms-2 border border-chalk/25 px-2 py-1 font-mark text-[8px] tracking-[0.2em] text-chalk/60">
                {f.est}
              </span>
            </div>
            <p className="display mt-8 text-[clamp(2.4rem,6.6vw,6rem)]">{f.headline}</p>
            <p className="mt-6 max-w-[40ch] text-[14px] leading-relaxed text-chalk/55">{f.body}</p>
            <div className="mt-10">
              <Newsletter />
            </div>
          </div>

          <div className="grid gap-10 sm:grid-cols-3">
            <div>
              <p className="eyebrow text-chalk/40">{f.explore}</p>
              <ul className="mt-4 space-y-2.5">
                {NAV.map((l) => (
                  <li key={l.href}>
                    <a href={l.href} className="text-[13px] text-chalk/75 transition-colors hover:text-chalk">
                      {d.nav[l.key]}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#grid"
                    className="text-[13px] text-chalk/75 transition-colors hover:text-chalk"
                  >
                    {f.grid}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <p className="eyebrow text-chalk/40">{f.visit}</p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-chalk/75">
                <li className="flex items-start gap-2">
                  <MapPin className="mt-0.5 size-3.5 shrink-0 text-chalk/40" strokeWidth={1.8} />
                  <span className="whitespace-pre-line">{f.address}</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="size-3.5 shrink-0 text-chalk/40" strokeWidth={1.8} />
                  <a href={SITE.phoneHref} dir="ltr" className="transition-colors hover:text-chalk">
                    {SITE.phone}
                  </a>
                </li>
              </ul>
              <ul className="mt-5 space-y-1.5 border-t border-chalk/12 pt-4 text-[11px] text-chalk/45">
                {f.hours.map((h) => (
                  <li key={h.d} className="flex justify-between gap-3">
                    <span className="uppercase tracking-[0.14em]">{h.d}</span>
                    <span className="tabular-nums" dir="ltr">
                      {h.t}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="eyebrow text-chalk/40">{f.order}</p>
              <ul className="mt-4 space-y-2.5 text-[13px] text-chalk/75">
                <li>
                  <a
                    href={SITE.talabat}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-chalk"
                  >
                    {f.talabat} <ArrowUpRight className="size-3.5 rtl:-scale-x-100" />
                  </a>
                </li>
                <li>
                  <a href={SITE.phoneHref} className="transition-colors hover:text-chalk">
                    {f.callCollect}
                  </a>
                </li>
                <li>
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-chalk"
                  >
                    <InstagramIcon className="size-3.5" /> {f.instagram}
                  </a>
                </li>
              </ul>
              <p className="mt-5 border-t border-chalk/12 pt-4 text-[11px] leading-relaxed text-chalk/40">{f.collab}</p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-chalk/12 py-6 text-[10px] uppercase tracking-[0.18em] text-chalk/40 sm:flex-row sm:items-center sm:justify-between">
          <p>{f.rights}</p>
          <div className="flex flex-wrap items-center gap-5">
            <span>{f.dna}</span>
            <a href="#top" className="transition-colors hover:text-chalk">
              {d.ui.backToTop} ↑
            </a>
          </div>
        </div>
      </div>

      <div aria-hidden="true" className="relative -mb-[3vw] select-none overflow-hidden px-2">
        <p className="display translate-y-[16%] whitespace-nowrap text-center text-[25vw] leading-[0.7] text-chalk/[0.07]">
          RIVO
        </p>
      </div>
    </footer>
  );
}
