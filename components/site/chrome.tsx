"use client";

import * as React from "react";
import { ArrowUpRight, Minus, Plus, Search, ShoppingBag, X } from "lucide-react";
import { useBag } from "@/components/site/bag-provider";
import { LocaleToggle, ThemeToggle, useSettings } from "@/components/site/settings";
import { MENU, NAV, SITE } from "@/lib/content";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const { count, setOpen: setBagOpen, setSearch } = useBag();
  const { d } = useSettings();
  const [shown, setShown] = React.useState(false);
  const [menu, setMenu] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => {
      // The hero carries its own header — this bar only arrives after it.
      setShown(window.scrollY > window.innerHeight * 0.72);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b border-ink/10 bg-paper/95 text-ink backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          shown ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1700px] items-center justify-between gap-4 px-5 md:h-[68px] md:px-10">
          <a href="#top" className="flex items-center gap-2.5" aria-label={d.hero.brandAria}>
            <img src="/brand/logo-mark.png" alt="" width={30} height={30} className="size-[30px] rounded-full" />
            <span className="font-mark text-[13px] font-bold tracking-[0.26em]">{d.brand}</span>
          </a>

          <nav aria-label={d.nav.menu} className="hidden items-center gap-7 md:flex">
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-ink"
              >
                {d.nav[l.key]}
                <span className="absolute -bottom-1 start-0 h-px w-0 bg-ink transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <div className="hidden items-center gap-1.5 sm:flex">
              <ThemeToggle />
              <LocaleToggle />
            </div>
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid size-9 place-items-center rounded-full transition-colors hover:bg-ink/8"
              aria-label={d.ui.searchAria}
            >
              <Search className="size-[18px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="flex h-9 items-center gap-2 rounded-full px-2 transition-colors hover:bg-ink/8"
              aria-label={d.ui.bagAria(count)}
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.8} />
              <span className="grid min-w-[19px] place-items-center rounded-full bg-ink px-1.5 text-[10px] font-bold leading-[19px] text-paper">
                {count}
              </span>
            </button>
            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer noopener"
              className="ms-1 hidden h-9 items-center gap-2 rounded-full bg-solid px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-solid-ink transition-opacity hover:opacity-90 sm:flex"
            >
              {d.ui.order}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={() => setMenu(true)}
              className="ms-1 flex h-9 items-center gap-2 rounded-full border border-ink/20 px-3 text-[10px] font-semibold uppercase tracking-[0.2em] md:hidden"
              aria-label={d.ui.openMenu}
            >
              {d.ui.menu}
            </button>
          </div>
        </div>
      </header>

      {menu && <MobileSheet onClose={() => setMenu(false)} />}
    </>
  );
}

function MobileSheet({ onClose }: { onClose: () => void }) {
  const { d } = useSettings();

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-50 bg-night text-chalk">
      <div className="flex h-16 items-center justify-between px-5">
        <span className="font-mark text-[13px] font-bold tracking-[0.26em]">{d.brand}</span>
        <button type="button" onClick={onClose} aria-label={d.ui.close} className="grid size-10 place-items-center">
          <X className="size-6" strokeWidth={1.6} />
        </button>
      </div>
      <nav aria-label={d.nav.menu} className="mt-8 flex flex-col gap-1 px-5">
        {NAV.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="display flex items-baseline gap-4 border-b border-chalk/12 py-4 text-[9vw] leading-none"
          >
            <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-chalk/40">0{i + 1}</span>
            {d.nav[l.key]}
          </a>
        ))}
      </nav>
      <div className="absolute inset-x-5 bottom-8 flex flex-col gap-3">
        <div className="mb-2 flex items-center gap-2">
          <ThemeToggle />
          <LocaleToggle />
        </div>
        <a
          href={SITE.talabat}
          target="_blank"
          rel="noreferrer noopener"
          className="flex h-13 items-center justify-between rounded-full bg-chalk px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-night"
        >
          {d.ui.order}
          <ArrowUpRight className="size-4 rtl:-scale-x-100" />
        </a>
        <a href={SITE.phoneHref} className="text-center text-xs uppercase tracking-[0.2em] text-chalk/60">
          {d.ui.callBar} · <span dir="ltr">{SITE.phone}</span>
        </a>
      </div>
    </div>
  );
}

export function BagDrawer() {
  const { lines, count, subtotal, open, setOpen, setQty, remove } = useBag();
  const { d, isRTL } = useSettings();

  return (
    <div
      className={cn("fixed inset-0 z-[70]", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label={d.ui.close}
        tabIndex={open ? 0 : -1}
        className={cn(
          "absolute inset-0 bg-deep/70 backdrop-blur-[2px] transition-opacity duration-400",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal={open}
        aria-label={d.ui.yourBag}
        className={cn(
          "absolute inset-y-0 end-0 flex w-[min(440px,100%)] flex-col bg-paper text-ink shadow-[0_0_60px_rgba(3,11,38,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "translate-x-0" : isRTL ? "-translate-x-full" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-ink/12 px-6 py-5">
          <div>
            <p className="eyebrow text-ink/50">{d.ui.yourBag}</p>
            <p className="display mt-1 text-2xl">{d.ui.count(count)}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-10 place-items-center rounded-full border border-ink/15 transition-colors hover:bg-ink/8"
            aria-label={d.ui.close}
            tabIndex={open ? 0 : -1}
          >
            <X className="size-5" strokeWidth={1.8} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center gap-4 pb-16">
              <img src="/brand/charm.png" alt="" width={120} height={146} className="w-[120px] opacity-90" />
              <p className="max-w-[26ch] text-lg leading-snug text-ink/70">{d.ui.empty}</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 h-11 rounded-full bg-solid px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-solid-ink"
              >
                {d.ui.emptyCta}
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-ink/10">
              {lines.map(({ item, qty }) => {
                const copy = d.menuSec.items[item.id];
                if (!copy) return null;
                return (
                  <li key={item.id} className="flex gap-4 py-5">
                    <div className="min-w-0 flex-1">
                      <p className="display-tight text-base">{copy.name}</p>
                      <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-ink/55">{copy.note}</p>
                      <div className="mt-3 flex items-center gap-3">
                        <div className="flex items-center rounded-full border border-ink/20">
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty - 1)}
                            className="grid size-8 place-items-center rounded-full"
                            aria-label={d.ui.qtyLess(copy.name)}
                          >
                            <Minus className="size-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-semibold tabular-nums">{qty}</span>
                          <button
                            type="button"
                            onClick={() => setQty(item.id, qty + 1)}
                            className="grid size-8 place-items-center rounded-full"
                            aria-label={d.ui.qtyMore(copy.name)}
                          >
                            <Plus className="size-3.5" />
                          </button>
                        </div>
                        <button
                          type="button"
                          onClick={() => remove(item.id)}
                          className="text-[10px] uppercase tracking-[0.18em] text-ink/45 underline decoration-ink/20 underline-offset-4 hover:text-magenta"
                        >
                          {d.ui.remove}
                        </button>
                      </div>
                    </div>
                    <p className="display-tight shrink-0 text-sm tabular-nums">{d.ui.price(item.price * qty)}</p>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="border-t border-ink/12 px-6 py-5">
          <div className="flex items-end justify-between">
            <span className="eyebrow text-ink/50">{d.ui.subtotal}</span>
            <span className="display text-2xl tabular-nums">{d.ui.price(subtotal)}</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink/50">{d.ui.bagNote}</p>
          <a
            href={SITE.talabat}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 flex h-12 items-center justify-between rounded-full bg-solid px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-solid-ink transition-opacity hover:opacity-90"
          >
            {d.ui.sendTalabat}
            <ArrowUpRight className="size-4 rtl:-scale-x-100" />
          </a>
          <a
            href={SITE.phoneHref}
            className="mt-2 flex h-11 items-center justify-center rounded-full border border-ink/20 text-[11px] font-semibold uppercase tracking-[0.18em]"
          >
            {d.ui.callBar} · <span className="ms-1" dir="ltr">{SITE.phone}</span>
          </a>
        </div>
      </aside>
    </div>
  );
}

export function SearchDialog() {
  const { search, setSearch, add, setOpen } = useBag();
  const { d } = useSettings();
  const [q, setQ] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);

  React.useEffect(() => {
    if (search) {
      setQ("");
      const t = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(t);
    }
  }, [search]);

  const results = React.useMemo(() => {
    const term = q.trim().toLowerCase();
    const match = (m: (typeof MENU)[number]) => {
      const copy = d.menuSec.items[m.id];
      if (!copy) return false;
      return copy.name.toLowerCase().includes(term) || copy.note.toLowerCase().includes(term);
    };
    if (!term) return MENU.slice(0, 6);
    return MENU.filter(match);
  }, [q, d]);

  if (!search) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        aria-label={d.ui.close}
        onClick={() => setSearch(false)}
        className="absolute inset-0 bg-deep/75 backdrop-blur-[3px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={d.ui.searchAria}
        className="relative w-full max-w-[560px] overflow-hidden rounded-2xl bg-paper text-ink shadow-[0_40px_120px_rgba(3,11,38,0.5)]"
      >
        <div className="flex items-center gap-3 border-b border-ink/12 px-5">
          <Search className="size-5 shrink-0 text-ink/40" strokeWidth={1.8} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder={d.ui.searchPlaceholder}
            className="h-14 w-full bg-transparent text-base text-ink outline-none placeholder:text-ink/35"
            aria-label={d.ui.searchAria}
          />
          <button
            type="button"
            onClick={() => setSearch(false)}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-ink/15"
            aria-label={d.ui.close}
          >
            <X className="size-4" />
          </button>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto py-2">
          {results.length === 0 && <li className="px-5 py-8 text-sm text-ink/55">{d.ui.searchEmpty}</li>}
          {results.map((item) => {
            const copy = d.menuSec.items[item.id];
            if (!copy) return null;
            return (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => {
                    add(item.id);
                    setSearch(false);
                    setOpen(true);
                  }}
                  className="flex w-full items-center justify-between gap-4 px-5 py-3 text-start transition-colors hover:bg-ink/6"
                >
                  <span className="min-w-0">
                    <span className="display-tight block truncate text-sm">{copy.name}</span>
                    <span className="mt-0.5 block truncate text-[11px] text-ink/50">{copy.note}</span>
                  </span>
                  <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums">
                    {d.ui.price(item.price)}
                  </span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
