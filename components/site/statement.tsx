"use client";

import { SectionLabel } from "@/components/site/section-head";
import { useSettings } from "@/components/site/settings";

export function Statement() {
  const { d } = useSettings();

  return (
    <section aria-labelledby="statement-title" className="relative isolate overflow-clip bg-deep">
      <div className="relative min-h-[520px] w-full md:min-h-[70vh]">
        <img
          src="/img/future.webp"
          alt={d.statement.alt}
          className="absolute inset-0 size-full object-cover object-[50%_35%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/35" />
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1700px] flex-col justify-between px-5 py-16 md:min-h-[70vh] md:px-10 md:py-20">
          <div className="flex items-center justify-between">
            <SectionLabel index="04" tone="light">
              {d.statement.label}
            </SectionLabel>
            <span className="sticker">{d.statement.sticker}</span>
          </div>

          <div>
            <h2 id="statement-title" className="display text-[clamp(2.1rem,9vw,9rem)] text-chalk">
              {d.statement.title1}
              <br />
              <span className="chroma">{d.statement.title2}</span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-[14px] leading-relaxed text-chalk/65">{d.statement.body}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
