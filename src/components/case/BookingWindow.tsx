import { BOX_EDGES, HEX } from "./CoinShapes";

/**
 * One coin's life as a timeline, one lane per service. The coin is earned on
 * day 1 and lives `life` days (the gold stretch); every later booking that
 * lands inside it is a chance to spend the coin, and every booking after it
 * comes too late. The axis runs past the expiry so the late bookings show.
 * Sits on a light ground.
 */

/** The last day on the axis: far enough to show courier's next booking. */
const AXIS = 50;
const TICKS = [1, 10, 20, 30, 40, 50];
const frac = (day: number) => (day - 1) / (AXIS - 1);
const at = (day: number) => `${frac(day) * 100}%`;

function Hex({ kind }: { kind: "earned" | "spend" | "late" }) {
  if (kind === "spend") {
    return (
      <svg viewBox="0 0 24 24" className="size-[24px] drop-shadow-[0_2px_3px_rgba(18,25,38,0.2)] sm:size-[26px]">
        <path d={HEX} strokeWidth="1.6" strokeLinejoin="round" className="fill-accent-lime stroke-ink" />
        <path d={BOX_EDGES} fill="none" strokeWidth="1.5" strokeLinecap="round" className="stroke-ink" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="size-[18px] sm:size-[20px]">
      <path
        d={HEX}
        strokeWidth="1.8"
        strokeLinejoin="round"
        className={kind === "earned" ? "fill-ink stroke-ink" : "fill-white stroke-ink/30"}
      />
    </svg>
  );
}

/** Places markers on the days of a lane; 14px gutters keep the end markers inside the bar. */
function Track({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`relative mx-[14px] ${className}`}>{children}</div>;
}

export function BookingWindow({
  start,
  end,
  late,
  alive,
  gone,
  life,
  services,
}: {
  /** Legend for the day the coin is earned. */
  start: string;
  /** Legend for a booking that can spend it. */
  end: string;
  /** Legend for a booking after it expired. */
  late: string;
  /** Label over the coin's life, and over what comes after. */
  alive: string;
  gone: string;
  life: number;
  services: readonly { name: string; every: number; pace: string }[];
}) {
  // the lanes, and the header and axis rows, share these columns
  const row = "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[16px] sm:grid-cols-[148px_minmax(0,1fr)_120px]";
  const span = "col-span-2 sm:col-span-1 sm:col-start-2";

  return (
    <div className="flex flex-col gap-[20px]">
      <div className="flex flex-col gap-[14px] rounded-[var(--radius-tile)] bg-white p-[18px] sm:gap-[18px] sm:p-[28px]">
        {/* over the bars: how long the coin lives */}
        <div aria-hidden className={row}>
          <div className={span}>
            <Track className="h-[18px] text-[12px] font-semibold sm:text-[13px]">
              <span className="absolute -translate-x-1/2 whitespace-nowrap text-ink" style={{ left: at((1 + life) / 2) }}>
                {alive}
              </span>
              <span className="absolute -translate-x-1/2 whitespace-nowrap text-ink-body/70" style={{ left: at((life + AXIS) / 2) }}>
                {gone}
              </span>
            </Track>
          </div>
        </div>

        <ul className="flex flex-col gap-[18px] sm:gap-[14px]">
          {services.map((s) => {
            // every booking on the axis after the one that earned the coin
            const bookings: number[] = [];
            for (let k = 1; 1 + Math.round(k * s.every) <= AXIS; k++) bookings.push(1 + Math.round(k * s.every));
            const inTime = bookings.filter((d) => d <= life);
            const chances = inTime.length;
            return (
              <li key={s.name} className={`${row} gap-y-[10px]`}>
                <div className="flex flex-col gap-[1px]">
                  <h4 className="text-[15px] leading-[1.25] font-bold text-ink sm:text-[16px]">{s.name}</h4>
                  <p className="text-[13px] text-ink-body">{s.pace}</p>
                </div>

                <div aria-hidden className={`${span} row-start-2 sm:row-start-1`}>
                  <Track className="h-[40px]">
                    {/* the bar: gold while the coin lives, grey after */}
                    <span className="absolute inset-y-[7px] -right-[14px] -left-[14px] rounded-full bg-[#eef0f3]" />
                    <span
                      className="absolute inset-y-[7px] -left-[14px] rounded-l-full bg-accent-lime/30"
                      style={{ width: `calc(${frac(life) * 100}% + 14px)` }}
                    />
                    <span className="absolute inset-y-0 border-l-2 border-dashed border-ink/35" style={{ left: at(life) }} />
                    {[1, ...bookings].map((d) => (
                      <span key={d} className="absolute top-1/2 grid -translate-x-1/2 -translate-y-1/2 place-items-center" style={{ left: at(d) }}>
                        <Hex kind={d === 1 ? "earned" : d <= life ? "spend" : "late"} />
                      </span>
                    ))}
                  </Track>
                </div>

                <p className="flex items-baseline justify-end gap-[6px] text-right sm:flex-col sm:items-end sm:gap-0">
                  <span className={`font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] sm:text-[36px] ${chances ? "text-ink" : "text-ink/30"}`}>
                    {chances}
                  </span>
                  <span className="text-[12px] leading-[1.3] whitespace-nowrap text-ink-body sm:text-[13px]">{chances === 1 ? "chance to spend" : "chances to spend"}</span>
                </p>

                <span className="sr-only">
                  {chances
                    ? `${s.name}: books on day ${inTime.join(", ")}, before the coin expires on day ${life}.`
                    : `${s.name}: the next booking is on day ${bookings[0]}, after the coin expires on day ${life}.`}
                </span>
              </li>
            );
          })}
        </ul>

        {/* the days */}
        <div aria-hidden className={`${row} border-t border-shell-border pt-[10px]`}>
          <div className={span}>
            <Track className="h-[16px] text-[11px] text-ink-body tabular-nums sm:text-[12px]">
              {TICKS.map((d) => (
                <span key={d} className={`absolute -translate-x-1/2 whitespace-nowrap ${d === life ? "font-semibold text-ink" : ""}`} style={{ left: at(d) }}>
                  {d === 1 ? `Day ${d}` : d}
                </span>
              ))}
            </Track>
          </div>
        </div>
      </div>

      <ul aria-hidden className="flex flex-wrap gap-x-[22px] gap-y-[8px] text-[13px] text-ink-body">
        <li className="flex items-center gap-[8px]">
          <Hex kind="earned" />
          {start}
        </li>
        <li className="flex items-center gap-[8px]">
          <Hex kind="spend" />
          {end}
        </li>
        <li className="flex items-center gap-[8px]">
          <Hex kind="late" />
          {late}
        </li>
      </ul>
    </div>
  );
}
