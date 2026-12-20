import { BOX_EDGES, HEX } from "./CoinShapes";

/** Days the track covers: far enough to show a booking that comes too late. */
const SPAN = 48;

/**
 * The life of one coin as a 30-day window, and the bookings that fall inside it:
 * each one is a chance to spend that coin. Sits on a light ground.
 */
export function BookingWindow({
  start,
  end,
  life,
  services,
}: {
  start: string;
  end: string;
  life: number;
  services: readonly { name: string; every: number; pace: string }[];
}) {
  const at = (day: number) => `${(day / SPAN) * 100}%`;

  return (
    <div className="flex flex-col">
      <div aria-hidden className="grid text-[12px] text-ink-body sm:grid-cols-[150px_minmax(0,1fr)_110px] sm:gap-x-[20px] sm:text-[13px]">
        <div className="relative h-[24px] sm:col-start-2">
          <span className="absolute left-0">{start}</span>
          <span className="absolute -translate-x-1/2 whitespace-nowrap font-semibold text-ink" style={{ left: at(life) }}>
            {end}
          </span>
        </div>
      </div>
      <ul>
        {services.map((s) => {
          const days = Array.from({ length: Math.max(1, Math.floor(life / s.every)) }, (_, i) => (i + 1) * s.every);
          const chances = Math.floor(life / s.every);
          return (
            <li
              key={s.name}
              className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[16px] sm:grid-cols-[150px_minmax(0,1fr)_110px] sm:gap-x-[20px]"
            >
              <div className="flex flex-col gap-[2px] py-[10px] sm:py-[18px]">
                <span className="text-[15px] leading-[1.25] font-bold text-ink sm:text-[16px]">{s.name}</span>
                <span className="text-[13px] text-ink-body">{s.pace}</span>
              </div>
              <div aria-hidden className="relative h-[52px] self-stretch max-sm:order-last max-sm:col-span-2 sm:h-auto">
                {/* the window the coin lives in */}
                <span className="absolute inset-y-0 left-0 border-r-2 border-ink bg-white" style={{ width: at(life) }} />
                <span className="absolute top-1/2 left-0 h-[2px] bg-ink/30" style={{ width: at(days[days.length - 1]) }} />
                <span className="absolute top-1/2 left-0 size-[10px] -translate-x-1/2 translate-y-[-4px] rounded-full bg-ink" />
                {days.map((d) => (
                  <svg
                    key={d}
                    viewBox="0 0 24 24"
                    className="absolute top-1/2 size-[30px] -translate-x-1/2 -translate-y-1/2 sm:size-[36px]"
                    style={{ left: at(d) }}
                  >
                    <path d={HEX} strokeWidth="1.6" strokeLinejoin="round" className={d <= life ? "fill-accent-lime stroke-ink" : "fill-accent-soft stroke-ink/50"} />
                    <path d={BOX_EDGES} fill="none" strokeWidth="1.5" strokeLinecap="round" className={d <= life ? "stroke-ink" : "stroke-ink/50"} />
                  </svg>
                ))}
              </div>
              <span className={`text-right text-[14px] font-bold sm:text-[16px] ${chances ? "text-ink" : "text-ink-body"}`}>
                {chances ? `${chances} chance${chances > 1 ? "s" : ""}` : "Too late"}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
