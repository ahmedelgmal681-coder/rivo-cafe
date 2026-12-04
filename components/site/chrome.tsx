"use client";

import * as React from "react";
import {
  ArrowUpRight,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useBag } from "@/components/site/bag-provider";
import { MENU, NAV, SITE, egp } from "@/lib/content";
import { cn } from "@/lib/utils";

/* Every control in this file is a client island so the page itself can stay
   a server component. */

export function SiteNav() {
  const { count, setOpen: setBagOpen, setSearch } = useBag();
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
          "fixed inset-x-0 top-0 z-40 border-b border-navy/10 bg-cream/95 text-navy backdrop-blur-md transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          shown ? "translate-y-0" : "-translate-y-full",
        )}
      >
        <div className="mx-auto flex h-16 max-w-[1700px] items-center justify-between gap-6 px-5 md:h-[68px] md:px-10">
          <a href="#top" className="flex items-center gap-2.5" aria-label="RIVO — back to top">
            <img src="/brand/logo-mark.png" alt="" width={30} height={30} className="size-[30px] rounded-full" />
            <span className="font-mark text-[13px] font-bold tracking-[0.26em]">RIVO</span>
          </a>

          <nav aria-label="Sections" className="hidden items-center gap-8 md:flex">
            {NAV.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="group relative text-[11px] font-medium uppercase tracking-[0.2em] text-navy/70 transition-colors hover:text-navy"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 h-px w-0 bg-navy transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSearch(true)}
              className="grid size-10 place-items-center rounded-full transition-colors hover:bg-navy/8"
              aria-label="Search the menu"
            >
              <Search className="size-[18px]" strokeWidth={1.8} />
            </button>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="flex h-10 items-center gap-2 rounded-full px-3 transition-colors hover:bg-navy/8"
              aria-label={`Bag, ${count} ${count === 1 ? "item" : "items"}`}
            >
              <ShoppingBag className="size-[18px]" strokeWidth={1.8} />
              <span className="grid min-w-[19px] place-items-center rounded-full bg-navy px-1.5 text-[10px] font-bold leading-[19px] text-cream">
                {count}
              </span>
            </button>
            <a
              href={SITE.talabat}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-1 hidden h-10 items-center gap-2 rounded-full bg-navy px-4 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream transition-colors hover:bg-blue sm:flex"
            >
              Order
              <ArrowUpRight className="size-4" strokeWidth={2} />
            </a>
            <button
              type="button"
              onClick={() => setMenu(true)}
              className="ml-1 flex h-10 items-center gap-2 rounded-full border border-navy/20 px-3.5 text-[10px] font-semibold uppercase tracking-[0.2em] md:hidden"
              aria-label="Open menu"
            >
              Menu
            </button>
          </div>
        </div>
      </header>

      {menu && <MobileSheet onClose={() => setMenu(false)} />}
    </>
  );
}

function MobileSheet({ onClose }: { onClose: () => void }) {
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
    <div className="fixed inset-0 z-50 bg-navy text-cream">
      <div className="flex h-16 items-center justify-between px-5">
        <span className="font-mark text-[13px] font-bold tracking-[0.26em]">RIVO</span>
        <button type="button" onClick={onClose} aria-label="Close menu" className="grid size-10 place-items-center">
          <X className="size-6" strokeWidth={1.6} />
        </button>
      </div>
      <nav aria-label="Sections" className="mt-10 flex flex-col gap-1 px-5">
        {NAV.map((l, i) => (
          <a
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="display flex items-baseline gap-4 border-b border-cream/12 py-4 text-[9vw] leading-none"
          >
            <span className="font-sans text-[10px] font-medium tracking-[0.24em] text-cream/40">0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </nav>
      <div className="absolute inset-x-5 bottom-8 flex flex-col gap-3">
        <a
          href={SITE.talabat}
          target="_blank"
          rel="noreferrer noopener"
          className="flex h-13 items-center justify-between rounded-full bg-cream px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-navy"
        >
          Order on Talabat <ArrowUpRight className="size-4" />
        </a>
        <a href={SITE.phoneHref} className="text-center text-xs uppercase tracking-[0.2em] text-cream/60">
          Call the bar · {SITE.phone}
        </a>
      </div>
    </div>
  );
}

export function BagDrawer() {
  const { lines, count, subtotal, open, setOpen, setQty, remove } = useBag();

  return (
    <div
      className={cn("fixed inset-0 z-[70]", open ? "pointer-events-auto" : "pointer-events-none")}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={() => setOpen(false)}
        aria-label="Close bag"
        tabIndex={open ? 0 : -1}
        className={cn(
          "absolute inset-0 bg-deep/70 backdrop-blur-[2px] transition-opacity duration-400",
          open ? "opacity-100" : "opacity-0",
        )}
      />
      <aside
        role="dialog"
        aria-modal={open}
        aria-label="Your bag"
        className={cn(
          "absolute inset-y-0 right-0 flex w-[min(440px,100%)] flex-col bg-cream text-navy shadow-[-30px_0_60px_rgba(3,11,38,0.35)] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]",
          open ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div className="flex items-center justify-between border-b border-navy/12 px-6 py-5">
          <div>
            <p className="eyebrow text-navy/50">Your bag</p>
            <p className="display mt-1 text-2xl">{count ? `${count} item${count > 1 ? "s" : ""}` : "Empty"}</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="grid size-10 place-items-center rounded-full border border-navy/15 transition-colors hover:bg-navy/8"
            aria-label="Close bag"
            tabIndex={open ? 0 : -1}
          >
            <X className="size-5" strokeWidth={1.8} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {lines.length === 0 ? (
            <div className="flex h-full flex-col items-start justify-center gap-4 pb-16">
              <img src="/brand/charm.png" alt="" width={120} height={146} className="w-[120px] opacity-90" />
              <p className="max-w-[24ch] text-lg leading-snug text-navy/70">
                Nothing in here yet. The V6O is a good place to start.
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="mt-2 h-11 rounded-full bg-navy px-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream"
              >
                Back to the menu
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-navy/10">
              {lines.map(({ item, qty }) => (
                <li key={item.id} className="flex gap-4 py-5">
                  <div className="min-w-0 flex-1">
                    <p className="display-tight text-base">{item.name}</p>
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-navy/55">{item.note}</p>
                    <div className="mt-3 flex items-center gap-3">
                      <div className="flex items-center rounded-full border border-navy/20">
                        <button
                          type="button"
                          onClick={() => setQty(item.id, qty - 1)}
                          className="grid size-8 place-items-center rounded-full"
                          aria-label={`One less ${item.name}`}
                        >
                          <Minus className="size-3.5" />
                        </button>
                        <span className="w-6 text-center text-xs font-semibold tabular-nums">{qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty(item.id, qty + 1)}
                          className="grid size-8 place-items-center rounded-full"
                          aria-label={`One more ${item.name}`}
                        >
                          <Plus className="size-3.5" />
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => remove(item.id)}
                        className="text-[10px] uppercase tracking-[0.18em] text-navy/45 underline decoration-navy/20 underline-offset-4 hover:text-magenta"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                  <p className="display-tight shrink-0 text-sm tabular-nums">{egp(item.price * qty)}</p>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="border-t border-navy/12 px-6 py-5">
          <div className="flex items-end justify-between">
            <span className="eyebrow text-navy/50">Subtotal</span>
            <span className="display text-2xl tabular-nums">{egp(subtotal)}</span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-navy/50">
            Live prices from the bar. Delivery is handled by Talabat, or call us and we will take it from there.
          </p>
          <a
            href={SITE.talabat}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 flex h-12 items-center justify-between rounded-full bg-navy px-6 text-[11px] font-semibold uppercase tracking-[0.18em] text-cream transition-colors hover:bg-blue"
          >
            Send this to Talabat <ArrowUpRight className="size-4" />
          </a>
          <a
            href={SITE.phoneHref}
            className="mt-2 flex h-11 items-center justify-center rounded-full border border-navy/20 text-[11px] font-semibold uppercase tracking-[0.18em]"
          >
            Call {SITE.phone}
          </a>
        </div>
      </aside>
    </div>
  );
}

export function SearchDialog() {
  const { search, setSearch, add, setOpen } = useBag();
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
    if (!term) return MENU.slice(0, 6);
    return MENU.filter(
      (m) => m.name.toLowerCase().includes(term) || m.note.toLowerCase().includes(term) || m.category.includes(term),
    );
  }, [q]);

  if (!search) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center px-4 pt-[12vh]">
      <button
        type="button"
        aria-label="Close search"
        onClick={() => setSearch(false)}
        className="absolute inset-0 bg-deep/75 backdrop-blur-[3px]"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Search the menu"
        className="relative w-full max-w-[560px] overflow-hidden rounded-2xl bg-cream text-navy shadow-[0_40px_120px_rgba(3,11,38,0.5)]"
      >
        <div className="flex items-center gap-3 border-b border-navy/12 px-5">
          <Search className="size-5 shrink-0 text-navy/40" strokeWidth={1.8} />
          <input
            ref={inputRef}
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="V6O, pistachio, mojito…"
            className="h-14 w-full bg-transparent text-base outline-none placeholder:text-navy/35"
            aria-label="Search the menu"
          />
          <button
            type="button"
            onClick={() => setSearch(false)}
            className="grid size-8 shrink-0 place-items-center rounded-full border border-navy/15"
            aria-label="Close search"
          >
            <X className="size-4" />
          </button>
        </div>
        <ul className="max-h-[52vh] overflow-y-auto py-2">
          {results.length === 0 && (
            <li className="px-5 py-8 text-sm text-navy/55">
              Nothing under that name. Ask the bar — they have a few secrets off-menu.
            </li>
          )}
          {results.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => {
                  add(item.id);
                  setSearch(false);
                  setOpen(true);
                }}
                className="flex w-full items-center justify-between gap-4 px-5 py-3 text-left transition-colors hover:bg-navy/6"
              >
                <span className="min-w-0">
                  <span className="display-tight block truncate text-sm">{item.name}</span>
                  <span className="mt-0.5 block truncate text-[11px] text-navy/50">{item.note}</span>
                </span>
                <span className="shrink-0 text-[11px] font-semibold uppercase tracking-[0.12em] tabular-nums">
                  {egp(item.price)}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
