interface TechMarqueeProps {
  items: string[];
}

/**
 * Infinite continuous editorial marquee ribbon that pauses on hover.
 */
export function TechMarquee({ items }: TechMarqueeProps) {
  const repeated = [...items, ...items];

  return (
    <div
      aria-label="Core technologies and tools"
      className="group relative overflow-hidden border-y border-border bg-surface/60 py-4"
    >
      <div className="marquee-track flex w-max items-center gap-8 group-hover:[animation-play-state:paused]">
        {repeated.map((item, index) => (
          <div
            key={`${item}-${index}`}
            className="flex shrink-0 items-center gap-8"
          >
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-muted transition-colors hover:text-accent">
              {item}
            </span>
            <span
              className="h-1.5 w-1.5 rounded-full bg-accent/60"
              aria-hidden="true"
            />
          </div>
        ))}
      </div>
    </div>
  );
}