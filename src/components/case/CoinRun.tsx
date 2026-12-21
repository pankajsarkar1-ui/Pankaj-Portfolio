/**
 * A shipper's coins at the moment of each booking, drawn against the number
 * needed to spend. Every booking earns one batch and a batch lasts `life` days,
 * so once the first ones run out each new batch only replaces an old one: that
 * old batch is drawn dropping out under the axis. Sits on navy, or on a light
 * ground with `light`, where the threshold is navy because gold would be too pale.
 * With `explain`, each block names the booking that earned it, the coins still
 * missing are filled in gold, and the totals sit under the axis.
 */
type Run = { n: number; batches: number; held: number; dropped: number };

export function runBookings({ perBooking, gap, life, bookings }: { perBooking: number; gap: number; life: number; bookings: number }): Run[] {
  const live = (k: number) => Array.from({ length: k }, (_, j) => (k - j) * gap).filter((age) => age <= life).length;
  return Array.from({ length: bookings }, (_, k) => {
    const batches = live(k);
    return { n: k + 1, batches, held: batches * perBooking, dropped: k === 0 ? 0 : live(k - 1) + 1 - batches };
  });
}

export function CoinRun({
  name,
  perBooking,
  minimum,
  gap,
  life,
  top,
  bookings = 8,
  callout,
  plotClass,
  light = false,
  explain = false,
}: {
  /** Whose rules these are, for screen readers. */
  name: string;
  perBooking: number;
  minimum: number;
  /** Days between bookings. */
  gap: number;
  life: number;
  /** The number of coins the plot's full height stands for. */
  top: number;
  bookings?: number;
  /** A line above the threshold, on the right where the columns stall. */
  callout?: string;
  /** The plot's height. */
  plotClass: string;
  light?: boolean;
  /** Name each batch, fill the gap to the threshold and put the totals under the axis. */
  explain?: boolean;
}) {
  const soft = light ? "text-ink-body" : "text-white/75";
  const run = runBookings({ perBooking, gap, life, bookings });
  const pct = (coins: number) => `${(coins / top) * 100}%`;

  return (
    <div
      role="img"
      aria-label={`${name}: coins in hand at bookings 1 to ${bookings} are ${run.map((b) => b.held).join(", ")}. ${minimum} are needed to spend.`}
      className="pl-[30px] sm:pl-[36px]"
    >
      <div aria-hidden>
        <div className={`relative flex items-end gap-[4px] border-b sm:gap-[8px] ${light ? "border-ink/40" : "border-white/40"} ${plotClass}`}>
          {run.map((b) => {
            const enough = b.held >= minimum;
            return (
              <div key={b.n} className="relative h-full min-w-0 flex-1">
                {/* one slot per batch, so a change of pace grows and shrinks them in place */}
                {Array.from({ length: bookings - 1 }, (_, i) => (
                  <span
                    key={i}
                    className={`absolute inset-x-0 rounded-[3px] transition-[height,background-color] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none ${
                      enough ? "bg-accent-lime" : "bg-[#8b8f98]"
                    }`}
                    style={{ bottom: pct(i * perBooking), height: i < b.batches ? `calc(${pct(perBooking)} - 2px)` : 0 }}
                  />
                ))}
                {explain && !enough ? (
                  // what's still missing, up to the line
                  <span
                    className="absolute inset-x-0 rounded-[3px] bg-accent-lime/50"
                    style={{ bottom: pct(b.held), height: `max(6px, calc(${pct(minimum - b.held)} - 2px))` }}
                  />
                ) : null}
                {explain
                  ? Array.from({ length: b.batches }, (_, i) => (
                      <span
                        key={i}
                        className="absolute inset-x-0 grid place-items-center text-[11px] leading-[1] font-bold text-white tabular-nums sm:text-[14px]"
                        style={{ bottom: pct(i * perBooking), height: `calc(${pct(perBooking)} - 2px)` }}
                      >
                        #{b.n - b.batches + i}
                      </span>
                    ))
                  : null}
                {/* the total, centred in the newest batch */}
                <span hidden={explain}
                  className={`absolute inset-x-0 grid place-items-center text-[13px] leading-[1] font-bold tabular-nums transition-[bottom] duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none sm:text-[15px] ${
                    b.held === 0 ? soft : "text-ink"
                  }`}
                  style={{ bottom: pct(Math.max(0, b.held - perBooking)), height: `calc(${pct(perBooking)} - 2px)` }}
                >
                  {b.held}
                </span>
              </div>
            );
          })}
          <span className={`absolute inset-x-0 h-[2px] translate-y-1/2 ${light ? "bg-ink" : "bg-accent-lime"}`} style={{ bottom: pct(minimum) }} />
          <span
            className={`absolute right-full mr-[6px] translate-y-1/2 text-[15px] leading-[1] font-bold tabular-nums sm:mr-[8px] sm:text-[18px] ${light ? "text-ink" : "text-accent-lime"}`}
            style={{ bottom: pct(minimum) }}
          >
            {minimum}
          </span>
          {callout ? (
            <span className={`absolute right-0 text-[13px] font-bold sm:text-[16px] ${light ? "text-ink" : "text-white"}`} style={{ bottom: `calc(${pct(minimum)} + 8px)` }}>
              {callout}
            </span>
          ) : null}
        </div>
        <div className="flex gap-[4px] pt-[8px] sm:gap-[8px]">
          {run.map((b) => (
            <div key={b.n} className="flex min-w-0 flex-1 flex-col items-center gap-[6px]">
              {explain ? <span className="text-[14px] leading-[1] font-bold text-ink tabular-nums sm:text-[17px]">{b.held}</span> : null}
              <span
                className={`grid h-[22px] w-full place-items-center rounded-[3px] border border-dashed text-[11px] leading-[1] tabular-nums transition-opacity duration-300 sm:text-[12px] ${
                  b.dropped > 0 ? `${light ? "border-ink/45" : "border-white/50"} ${soft}` : "border-transparent opacity-0"
                } ${explain ? "line-through" : ""}`}
              >
                {explain ? `#${b.n - b.batches - 1}` : `-${perBooking}`}
              </span>
              <span className={`text-[12px] tabular-nums sm:text-[13px] ${soft}`}>{b.n}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/** What the marks mean. */
export function RunKey({ items, light = false }: { items: readonly { mark: "held" | "enough" | "gone" | "line" | "missing"; text: string }[]; light?: boolean }) {
  return (
    <ul className={`flex flex-wrap gap-x-[20px] gap-y-[8px] text-[13px] ${light ? "text-ink-body" : "text-white/75"}`}>
      {items.map((i) => (
        <li key={i.text} className="flex items-center gap-[8px]">
          <span
            aria-hidden
            className={
              i.mark === "line"
                ? `h-[2px] w-[18px] ${light ? "bg-ink" : "bg-accent-lime"}`
                : `size-[12px] rounded-[3px] ${i.mark === "enough" ? "bg-accent-lime" : i.mark === "missing" ? "bg-accent-lime/50" : i.mark === "held" ? "bg-[#8b8f98]" : `border border-dashed ${light ? "border-ink/50" : "border-white/60"}`}`
            }
          />
          {i.text}
        </li>
      ))}
    </ul>
  );
}
