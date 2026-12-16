/**
 * "Where is my order?" tickets per day, month by month, around the launch.
 * One series: months before launch are muted, months after are lime, so the
 * drop reads at a glance; a dashed rule marks the release. Bars are to scale
 * from zero. Each bar shows its value on hover; a hidden table carries the data.
 */
export type TicketMonth = { month: string; perDay: number; total: number; after: boolean; note?: string };

const fmt = (n: number) => n.toLocaleString("en-US");

export function TicketTrend({
  stat,
  label,
  months,
  launch,
  caption,
}: {
  stat: string;
  label: string;
  months: readonly TicketMonth[];
  /** Label on the launch rule, drawn before the first "after" month. */
  launch: string;
  caption: string;
}) {
  const max = Math.max(...months.map((m) => m.perDay));
  const firstAfter = months.findIndex((m) => m.after);
  // values shown on the peak, the launch month and the latest month only
  const labelled = new Set([0, firstAfter, months.length - 1]);

  return (
    <figure className="flex flex-col gap-[22px]">
      <div className="flex items-end gap-[14px]">
        <span className="font-display text-[40px] leading-[0.95] font-bold tracking-[-0.03em] text-accent-lime sm:text-[56px]">
          {stat}
        </span>
        <span className="font-display max-w-[14ch] pb-[6px] text-[17px] leading-[1.15] font-semibold text-white sm:pb-[10px] sm:text-[20px]">
          {label}
        </span>
      </div>

      <div className="flex flex-col gap-[8px]">
        <div className="relative flex h-[160px] items-end gap-[10px] border-b border-white/30 sm:h-[180px] sm:gap-[14px]" aria-hidden>
          {months.map((m, i) => (
            <div key={m.month} className="group relative flex h-full flex-1 flex-col justify-end">
              {i === firstAfter && (
                <span className="pointer-events-none absolute inset-y-0 -left-[5px] border-l border-dashed border-white/60 sm:-left-[7px]">
                  <span className="absolute top-0 left-[6px] font-mono text-[11px] whitespace-nowrap text-white/85">{launch}</span>
                </span>
              )}
              <span
                className={`mb-[6px] text-center font-mono text-[12px] text-white transition-opacity ${
                  labelled.has(i) ? "" : "opacity-0 group-hover:opacity-100"
                }`}
              >
                {fmt(m.perDay)}
              </span>
              <span
                className={`block w-full rounded-t-[4px] transition-opacity group-hover:opacity-90 ${m.after ? "bg-accent-lime" : "bg-white/35"}`}
                style={{ height: `${(m.perDay / max) * 78}%` }}
              />
            </div>
          ))}
        </div>
        <div className="flex gap-[10px] sm:gap-[14px]" aria-hidden>
          {months.map((m) => (
            <span key={m.month} className="flex-1 text-center font-mono text-[11px] text-white/80 sm:text-[12px]">
              {m.month}
            </span>
          ))}
        </div>
      </div>

      <table className="sr-only">
        <caption>Tickets per day by month</caption>
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Tickets per day</th>
            <th scope="col">Tickets in the month</th>
          </tr>
        </thead>
        <tbody>
          {months.map((m) => (
            <tr key={m.month}>
              <th scope="row">
                {m.month}
                {m.note ? ` (${m.note})` : ""}
              </th>
              <td>{fmt(m.perDay)}</td>
              <td>{fmt(m.total)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <figcaption className="text-[12px] leading-[1.5] text-white/80">{caption}</figcaption>
    </figure>
  );
}
