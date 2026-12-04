import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-svh flex-col items-center justify-center overflow-hidden bg-navy px-6 text-cream">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06]">
        <p className="display absolute -left-10 top-10 whitespace-nowrap text-[26vw] leading-none">RIVO</p>
      </div>
      <img src="/brand/charm.png" alt="" width={120} height={146} className="relative w-[110px]" />
      <p className="eyebrow relative mt-10 text-cream/45">Error 404</p>
      <h1 className="display relative mt-4 text-center text-[clamp(2.4rem,8vw,6rem)]">
        Off the menu.
      </h1>
      <p className="relative mt-4 max-w-[34ch] text-center text-sm leading-relaxed text-cream/60">
        This page is not on the bar. The menu is, though — and so is the V6O.
      </p>
      <Link
        href="/"
        className="relative mt-8 inline-flex h-12 items-center rounded-full bg-cream px-6 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-navy"
      >
        Back to RIVO
      </Link>
    </main>
  );
}
