/**
 * The two coins this case study draws, on one 24px grid. Ours is a hexagon, the
 * outline of a box; the competitor's is plain and round, so no chart mixes them up.
 */
export const HEX = "M12 1.6 21 6.8v10.4l-9 5.2-9-5.2V6.8z";
/** The three edges that turn the hexagon back into a box. */
export const BOX_EDGES = "M12 12 3 6.8M12 12l9-5.2M12 12v10.4";

/**
 * A count of coins drawn one by one: the first `spent` are gold, the rest are
 * outlines, dashed when they have expired. Sits on light grounds. Decorative; say the numbers in text.
 */
export function CoinGrid({
  total,
  spent = 0,
  round = false,
  expired = false,
  className = "",
}: {
  total: number;
  spent?: number;
  round?: boolean;
  expired?: boolean;
  /** The grid's columns and gaps. */
  className?: string;
}) {
  return (
    <div aria-hidden className={`grid ${className}`}>
      {Array.from({ length: total }, (_, i) => {
        const on = i < spent;
        const shape = {
          strokeWidth: 1.6,
          strokeLinejoin: "round",
          strokeLinecap: "round",
          strokeDasharray: expired && !on ? "2.4 3.1" : undefined,
          className: on ? "fill-accent-lime stroke-ink" : "fill-none stroke-ink/35",
        } as const;
        return (
          <svg key={i} viewBox="0 0 24 24" className="block h-auto w-full">
            {round ? <circle cx="12" cy="12" r="10" {...shape} /> : <path d={HEX} {...shape} />}
          </svg>
        );
      })}
    </div>
  );
}
