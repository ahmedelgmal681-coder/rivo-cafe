"use client";

import { PendulumWipeHero } from "@/components/ui/pendulum-wipe-hero";
import { useBag } from "@/components/site/bag-provider";
import { NAV, SITE } from "@/lib/content";

export function HeroMount() {
  const { count, setOpen, setSearch } = useBag();

  return (
    <PendulumWipeHero
      height="100svh"
      brand={SITE.brand}
      links={NAV.map((l) => ({ label: l.label, href: l.href }))}
      questions={["THIRD\nCUP?", "SAME OLD\nORDER?", "BORED OF\nTHE USUAL?"]}
      answers={["NEW WAVE,\nRIVOFIED.", "NOT FOR\nLONG.", "TRY THE\nV6O."]}
      tagline="Specialty coffee of all kinds, roasted for the bold. Three branches in Mansoura — or one tap on Talabat."
      meta={["Est. 2021", "Mansoura, EG", "Now pouring"]}
      ctaLabel="Open the menu"
      ctaHref="#menu"
      bagCount={count}
      onBag={() => setOpen(true)}
      onSearch={() => setSearch(true)}
    />
  );
}
