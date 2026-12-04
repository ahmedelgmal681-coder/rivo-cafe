"use client";

import { useSettings } from "@/components/site/settings";

export function Marquee() {
  const { d } = useSettings();
  const run = [...d.marquee, ...d.marquee];

  return (
    <div className="relative overflow-hidden border-y border-chalk/12 bg-night py-4 text-chalk">
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 pe-8" aria-hidden={copy === 1}>
            {run.map((line, i) => (
              <span key={`${copy}-${i}`} className="mark flex items-center gap-8 text-[11px] tracking-[0.24em]">
                {line}
                <span className="text-magenta">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
