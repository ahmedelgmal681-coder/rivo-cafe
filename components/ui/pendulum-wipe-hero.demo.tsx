"use client";

import PendulumWipeHero from "@/components/ui/pendulum-wipe-hero";

/**
 * Reference mount for the hero. Drop it on any page that has the brand assets
 * in /public (the on-site version lives in components/site/hero-mount.tsx so it
 * can talk to the bag drawer and the search dialog).
 */
export default function Demo() {
  return <PendulumWipeHero height={720} bagCount={2} />;
}
