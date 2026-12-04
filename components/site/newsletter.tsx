"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";
import { useSettings } from "@/components/site/settings";

export function Newsletter() {
  const { d } = useSettings();
  const t = d.footer.newsletter;
  const [email, setEmail] = React.useState("");
  const [done, setDone] = React.useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (!email.trim()) return;
        setDone(true);
        setEmail("");
      }}
      className="w-full max-w-[420px]"
    >
      <label htmlFor="drops-email" className="eyebrow text-chalk/45">
        {t.label}
      </label>
      <div className="mt-3 flex items-center gap-2 border-b border-chalk/25 pb-2 focus-within:border-chalk">
        <input
          id="drops-email"
          type="email"
          required
          dir="ltr"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setDone(false);
          }}
          placeholder={t.placeholder}
          className="h-9 w-full bg-transparent text-sm text-chalk outline-none placeholder:text-chalk/30"
        />
        <button
          type="submit"
          aria-label={t.subscribe}
          className="grid size-9 shrink-0 place-items-center rounded-full border border-chalk/25 transition-colors hover:bg-chalk hover:text-night"
        >
          {done ? <Check className="size-4" strokeWidth={2.4} /> : <ArrowRight className="size-4 rtl:-scale-x-100" strokeWidth={2} />}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-4 text-[11px] text-chalk/45">
        {done ? t.done : t.hint}
      </p>
    </form>
  );
}
