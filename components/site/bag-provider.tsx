"use client";

import * as React from "react";
import { MENU, type MenuItem } from "@/lib/content";

type BagLine = { item: MenuItem; qty: number };

type BagContext = {
  lines: BagLine[];
  count: number;
  subtotal: number;
  add: (id: string) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  open: boolean;
  setOpen: (v: boolean) => void;
  search: boolean;
  setSearch: (v: boolean) => void;
};

const Ctx = React.createContext<BagContext | null>(null);

export function BagProvider({ children }: { children: React.ReactNode }) {
  const [qty, setQtyMap] = React.useState<Record<string, number>>({});
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState(false);

  const add = React.useCallback((id: string) => {
    setQtyMap((m) => ({ ...m, [id]: (m[id] ?? 0) + 1 }));
  }, []);
  const remove = React.useCallback((id: string) => {
    setQtyMap((m) => {
      const next = { ...m };
      delete next[id];
      return next;
    });
  }, []);
  const setQty = React.useCallback((id: string, n: number) => {
    setQtyMap((m) => {
      const next = { ...m };
      if (n <= 0) delete next[id];
      else next[id] = Math.min(20, n);
      return next;
    });
  }, []);
  const clear = React.useCallback(() => setQtyMap({}), []);

  const lines = React.useMemo<BagLine[]>(() => {
    return Object.entries(qty)
      .map(([id, n]) => {
        const item = MENU.find((m) => m.id === id);
        return item ? { item, qty: n } : null;
      })
      .filter((x): x is BagLine => Boolean(x));
  }, [qty]);

  const count = lines.reduce((n, l) => n + l.qty, 0);
  const subtotal = lines.reduce((n, l) => n + l.qty * l.item.price, 0);

  // Lock the page while an overlay is open.
  React.useEffect(() => {
    const locked = open || search;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, search]);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      setSearch(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value: BagContext = {
    lines,
    count,
    subtotal,
    add,
    remove,
    setQty,
    clear,
    open,
    setOpen,
    search,
    setSearch,
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useBag() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useBag must be used inside <BagProvider>");
  return ctx;
}
