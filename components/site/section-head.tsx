import { cn } from "@/lib/utils";

export function SectionLabel({
  index,
  children,
  tone = "dark",
  className,
}: {
  index: string;
  children: React.ReactNode;
  tone?: "dark" | "light";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.28em]",
        tone === "dark" ? "text-ink/45" : "text-chalk/45",
        className,
      )}
    >
      <span className="inline-block size-1.5 rounded-full bg-magenta" />
      <span className="tabular-nums">{index}</span>
      <span className={cn("h-px w-8", tone === "dark" ? "bg-ink/20" : "bg-chalk/20")} />
      <span>{children}</span>
    </div>
  );
}
