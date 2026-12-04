import { SectionLabel } from "@/components/site/section-head";

export function Statement() {
  return (
    <section aria-labelledby="statement-title" className="relative isolate overflow-clip bg-deep">
      <div className="relative min-h-[520px] w-full md:min-h-[70vh]">
        <img
          src="/img/future.webp"
          alt="Two people holding RIVO cups up to a mirror wall, holographic light across their faces"
          className="absolute inset-0 size-full object-cover object-[50%_35%]"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-deep via-deep/55 to-deep/35" />
        <div className="relative z-10 mx-auto flex min-h-[520px] max-w-[1700px] flex-col justify-between px-5 py-16 md:min-h-[70vh] md:px-10 md:py-20">
          <div className="flex items-center justify-between">
            <SectionLabel index="04" tone="light">
              One more sip
            </SectionLabel>
            <span className="sticker">New wave · 2K27</span>
          </div>

          <div>
            <h2 id="statement-title" className="display text-[clamp(2.1rem,9vw,9rem)] text-cream">
              One more sip
              <br />
              into <span className="chroma">the future</span>
            </h2>
            <p className="mt-6 max-w-[44ch] text-[14px] leading-relaxed text-cream/65">
              Every six weeks a new drop lands: a drink nobody asked for, a cup design that makes no sense on
              paper, a playlist that does. This is the part of RIVO that has nothing to do with coffee — and
              everything to do with why you come back.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
