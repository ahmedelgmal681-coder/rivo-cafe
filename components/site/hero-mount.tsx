"use client";

import { PendulumWipeHero } from "@/components/ui/pendulum-wipe-hero";
import { useBag } from "@/components/site/bag-provider";
import { AppearanceToggles, useSettings } from "@/components/site/settings";
import { NAV } from "@/lib/content";

export function HeroMount() {
  const { count, setOpen, setSearch } = useBag();
  const { d, locale } = useSettings();
  const arabic = locale === "ar";

  return (
    <PendulumWipeHero
      height="100svh"
      brand={d.brand}
      links={NAV.map((n) => ({ label: d.nav[n.key], href: n.href }))}
      questions={d.hero.questions}
      answers={d.hero.answers}
      tagline={d.hero.tagline}
      meta={d.hero.meta}
      ctaLabel={d.hero.cta}
      ctaHref="#menu"
      bagCount={count}
      onBag={() => setOpen(true)}
      onSearch={() => setSearch(true)}
      tools={<AppearanceToggles />}
      lineRatio={arabic ? 1.22 : 0.86}
      arabic={arabic}
      hint={d.ui.dragHint}
      charmAria={d.ui.charmAria}
      brandAria={d.hero.brandAria}
      searchAria={d.ui.searchAria}
      searchLabel={d.ui.search}
      menuAria={d.ui.menu}
      bagLabel={d.ui.bagAria}
    />
  );
}
