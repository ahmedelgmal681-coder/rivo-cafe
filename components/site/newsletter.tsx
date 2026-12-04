"use client";

import * as React from "react";
import { ArrowRight, Check } from "lucide-react";

export function Newsletter() {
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
      <label htmlFor="drops-email" className="eyebrow text-cream/45">
        Get the drops
      </label>
      <div className="mt-3 flex items-center gap-2 border-b border-cream/25 pb-2 focus-within:border-cream">
        <input
          id="drops-email"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setDone(false);
          }}
          placeholder="you@email.com"
          className="h-9 w-full bg-transparent text-sm text-cream outline-none placeholder:text-cream/30"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          className="grid size-9 shrink-0 place-items-center rounded-full border border-cream/25 transition-colors hover:bg-cream hover:text-navy"
        >
          {done ? <Check className="size-4" strokeWidth={2.4} /> : <ArrowRight className="size-4" strokeWidth={2} />}
        </button>
      </div>
      <p aria-live="polite" className="mt-2 h-4 text-[11px] text-cream/45">
        {done ? "You are on the list. We only write when something lands." : "Seasonal drops, new origins, no noise."}
      </p>
    </form>
  );
}
