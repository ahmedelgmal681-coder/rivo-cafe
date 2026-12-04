"use client";

import { ArrowUpRight } from "lucide-react";
import { SectionLabel } from "@/components/site/section-head";
import { useSettings } from "@/components/site/settings";
import { LOOKBOOK, SITE } from "@/lib/content";

export function Lookbook() {
  const { d } = useSettings();

  return (
    <section id="grid" className="relative overflow-clip bg-deep text-chalk scroll-mt-20">
      <div className="mx-auto max-w-[1700px] px-5 py-24 md:px-10 md:py-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="05" tone="light">
              {d.grid.label}
            </SectionLabel>
            <h2 className="display mt-6 text-[clamp(2.4rem,6vw,5.6rem)]">{d.grid.title}</h2>
          </div>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noreferrer noopener"
            className="group inline-flex items-center gap-3 self-start border-b border-chalk/30 pb-1 text-[10.5px] font-semibold uppercase tracking-[0.2em] text-chalk/80 transition-colors hover:border-chalk hover:text-chalk md:self-end"
          >
            {d.grid.cta}
            <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 rtl:-scale-x-100" />
          </a>
        </div>
      </div>

      <div className="columns-2 gap-1.5 px-1.5 pb-1.5 md:columns-3 lg:columns-4 [&>*]:mb-1.5">
        {LOOKBOOK.map((tile, i) => {
          const copy = d.grid.tiles[tile.id];
          return (
            <figure
              key={tile.src}
              className="drift group relative break-inside-avoid overflow-hidden bg-night bg-cover bg-center"
              style={{ backgroundImage: `url(${tile.src.replace(".webp", "-blur.webp")})` }}
            >
              <img src={tile.src} alt={copy.alt} className="w-full object-cover" loading={i < 2 ? "eager" : "lazy"} />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/0 to-deep/0 opacity-70 transition-opacity duration-500 md:opacity-0 md:group-hover:opacity-100" />
              <figcaption className="pointer-events-none absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 opacity-100 transition-all duration-500 md:opacity-0 md:group-hover:opacity-100">
                <span className="font-mark text-[9.5px] uppercase leading-relaxed tracking-[0.18em]">
                  {copy.caption}
                </span>
                <span className="font-mark text-[9px] tracking-[0.2em] text-chalk/50">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}
