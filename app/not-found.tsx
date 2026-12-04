"use client";

import Link from "next/link";
import { useSettings } from "@/components/site/settings";

export default function NotFound() {
  const { d } = useSettings();

  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-night px-6 text-chalk">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06]">
        <p className="display absolute -start-10 top-10 whitespace-nowrap text-[26vw] leading-none">RIVO</p>
      </div>
      <img src="/brand/charm.png" alt="" width={120} height={146} className="relative w-[110px]" />
      <p className="eyebrow relative mt-10 text-chalk/45">{d.notFound.eyebrow}</p>
      <h1 className="display relative mt-4 text-center text-[clamp(2.4rem,8vw,6rem)]">{d.notFound.title}</h1>
      <p className="relative mt-4 max-w-[34ch] text-center text-sm leading-relaxed text-chalk/60">{d.notFound.body}</p>
      <Link
        href="/"
        className="relative mt-8 inline-flex h-12 items-center rounded-full bg-chalk px-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-night"
      >
        {d.notFound.cta}
      </Link>
    </main>
  );
}
