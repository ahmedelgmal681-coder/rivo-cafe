const LINES = [
  "Your coffee, your DNA",
  "Rivofy your mind",
  "Taste boldness. Live limitless.",
  "New wave, RIVOFIED",
  "Specialty coffee of all kinds",
];

export function Marquee() {
  const run = [...LINES, ...LINES];
  return (
    <div className="relative overflow-hidden border-y border-cream/12 bg-navy py-4 text-cream">
      <div className="marquee-track flex w-max items-center whitespace-nowrap">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center gap-8 pr-8" aria-hidden={copy === 1}>
            {run.map((line, i) => (
              <span key={`${copy}-${i}`} className="mark flex items-center gap-8 text-[11px] tracking-[0.24em]">
                {line}
                <span className="text-magenta">◆</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
