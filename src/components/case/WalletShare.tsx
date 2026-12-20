/**
 * Share of wallet with coins active against not active: the increase as the
 * headline, then the combined pair and the same pair by vehicle, as bars from
 * zero. Rows share one scale; the combined pair is drawn wider, so compare within
 * a block. Cities are optional and draw below when they are passed.
 * It sits on navy: gold carries the point, grey is the baseline, and every bar is labelled, so
 * nothing rests on colour alone. A hidden table carries the data.
 */
type Pair = {
  /** Share of wallet, in percent, where coins are active. */
  active: number;
  /** Share of wallet, in percent, where they are not. */
  inactive: number;
};
export type WalletRow = Pair & {
  name: string;
  /** Marks a row with few coins-active shippers; the note explains it. */
  small?: boolean;
};

const pct = (n: number) => `${n.toFixed(1)}%`;
/** How much higher the active share is, relative to the inactive one. */
const lift = (r: Pair) => `+${Math.round((r.active / r.inactive - 1) * 100)}%`;

/** The value sits right after its bar; room for it is kept free at full width. */
function Bar({ value, max, on, tall = false }: { value: number; max: number; on: boolean; tall?: boolean }) {
  return (
    <span className="flex items-center gap-[8px]">
      <span
        className={`block shrink-0 rounded-r-[4px] ${tall ? "h-[32px] sm:h-[40px]" : "h-[14px]"} ${on ? "bg-accent-lime" : "bg-[#8b8f98]"}`}
        style={{ width: `calc((100% - ${tall ? 66 : 54}px) * ${value / max})` }}
      />
      <span
        className={`leading-[1.3] tabular-nums ${tall ? "text-[16px] sm:text-[18px]" : "text-[13px]"} ${
          on ? "font-bold text-white" : "text-white/75"
        }`}
      >
        {pct(value)}
      </span>
    </span>
  );
}

function Rows({ rows, max, title }: { rows: readonly WalletRow[]; max: number; title: string }) {
  return (
    <div className="flex flex-col">
      <span className="pb-[10px] text-[13px] font-semibold text-white/75">{title}</span>
      {rows.map((r) => (
        <div
          key={r.name}
          className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-[16px] gap-y-[6px] border-t border-white/15 py-[12px] sm:grid-cols-[108px_minmax(0,1fr)_72px]"
        >
          <span className="text-[14px] font-semibold text-white sm:text-[15px]">
            {r.name}
            {r.small ? "*" : ""}
          </span>
          {/* phones: the bars take the full width under the name */}
          <span className="flex flex-col gap-[3px] max-sm:order-last max-sm:col-span-2">
            <Bar value={r.active} max={max} on />
            <Bar value={r.inactive} max={max} on={false} />
          </span>
          <span className="text-right text-[16px] font-bold text-accent-lime tabular-nums sm:text-[18px]">{lift(r)}</span>
        </div>
      ))}
    </div>
  );
}

export function WalletShare({
  total,
  totalLabel,
  statLabel,
  vehicles,
  vehiclesLabel,
  cities = [],
  citiesLabel = "By city",
  keys,
  note,
}: {
  total: Pair;
  totalLabel: string;
  statLabel: string;
  vehicles: readonly WalletRow[];
  vehiclesLabel: string;
  cities?: readonly WalletRow[];
  citiesLabel?: string;
  keys: { active: string; inactive: string };
  note: string;
}) {
  const max = Math.max(...[total, ...vehicles, ...cities].map((r) => r.active));

  return (
    <figure className="flex flex-col gap-[28px] rounded-[var(--radius-tile)] bg-ink p-[20px] sm:gap-[36px] sm:p-[40px]">
      <div className="grid gap-[28px] lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-[64px]" aria-hidden>
        <p className="flex flex-col gap-[10px]">
          <span className="font-display text-[64px] leading-[0.95] font-bold tracking-[-0.03em] text-accent-lime sm:text-[104px]">
            {/* the label says "higher", so the plus sign goes */}
            {lift(total).slice(1)}
          </span>
          <span className="font-display max-w-[20ch] text-[18px] leading-[1.25] font-bold text-white sm:text-[24px]">{statLabel}</span>
        </p>

        <div className="flex flex-col gap-[28px]">
          <div className="flex flex-col gap-[12px]">
            <span className="text-[13px] font-semibold text-white/75">{totalLabel}</span>
            {([true, false] as const).map((on) => (
              <span key={String(on)} className="flex flex-col gap-[4px]">
                <span className="flex items-center gap-[6px] text-[13px] text-white/75">
                  <span className={`size-[10px] rounded-[3px] ${on ? "bg-accent-lime" : "bg-[#8b8f98]"}`} />
                  {on ? keys.active : keys.inactive}
                </span>
                <Bar value={on ? total.active : total.inactive} max={max} on={on} tall />
              </span>
            ))}
          </div>
          <Rows rows={vehicles} max={max} title={vehiclesLabel} />
          {cities.length > 0 ? <Rows rows={cities} max={max} title={citiesLabel} /> : null}
        </div>
      </div>

      <table className="sr-only">
        <caption>{`Share of wallet, ${keys.active.toLowerCase()} against ${keys.inactive.toLowerCase()}`}</caption>
        <thead>
          <tr>
            <th scope="col">Group</th>
            <th scope="col">{keys.active}</th>
            <th scope="col">{keys.inactive}</th>
            <th scope="col">Higher by</th>
          </tr>
        </thead>
        <tbody>
          {[{ name: totalLabel, ...total }, ...vehicles, ...cities].map((r) => (
            <tr key={r.name}>
              <th scope="row">{r.name}</th>
              <td>{pct(r.active)}</td>
              <td>{pct(r.inactive)}</td>
              <td>{lift(r)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="max-w-[90ch] text-[13px] leading-[1.55] text-white/75">{note}</figcaption>
    </figure>
  );
}
