import { useId } from "react";
import { Icon } from "./CaseIcons";

/** The hexagon on a 120 grid: the outline of a box, as on our coin. */
const HEX120 = "M60 6 107 33v54L60 114 13 87V33z";
const HEX120_INNER = "M60 17 97.5 38.5v43L60 103 22.5 81.5v-43z";

/**
 * One rule that changed: the competitor's number on a plain grey coin, struck
 * out, then ours on a minted gold hexagon. Sized by its tile (cqi), so it fits
 * at every width.
 */
export function NumberChange({
  label,
  from,
  to,
  names,
}: {
  label: string;
  from: number;
  to: number;
  names: { rival: string; ours: string };
}) {
  const id = useId();
  const change = Math.round(((to - from) / from) * 100);

  return (
    <div className="@container relative flex flex-col gap-[20px] overflow-hidden rounded-[var(--radius-tile)] bg-accent-soft p-[24px] sm:gap-[28px] sm:p-[40px]">
      {/* a soft gold glow behind our coin */}
      <span
        aria-hidden
        className="pointer-events-none absolute right-[-10%] bottom-[-30%] size-[70%] rounded-full bg-accent-lime/30 blur-[60px]"
      />

      <div className="relative flex items-start justify-between gap-[12px]">
        <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
          {label}
        </h3>
        <span className="font-display shrink-0 rounded-full bg-ink px-[12px] py-[6px] text-[14px] leading-[1] font-bold text-accent-lime tabular-nums sm:text-[16px]">
          {change > 0 ? `+${change}%` : `${change}%`}
        </span>
      </div>
      <p className="sr-only">{`${names.rival}: ${from}. ${names.ours}: ${to}.`}</p>

      <div
        aria-hidden
        className="relative flex items-start justify-center gap-[min(24px,4.5cqi)]"
      >
        {/* theirs: a flat grey coin, struck out */}
        <figure className="flex flex-col items-center gap-[10px]">
          {/* as tall as our coin, so the captions line up */}
          <div className="grid h-[min(180px,42cqi)] place-items-center">
            <svg
              viewBox="0 0 120 120"
              className="size-[min(120px,28cqi)] drop-shadow-[0_6px_10px_rgba(18,25,38,0.10)]"
            >
              <defs>
                <radialGradient id={`${id}-g`} cx="38%" cy="30%" r="80%">
                  <stop offset="0" stopColor="#ffffff" />
                  <stop offset="1" stopColor="#dde0e6" />
                </radialGradient>
              </defs>
              <circle
                cx="60"
                cy="60"
                r="54"
                fill={`url(#${id}-g)`}
                stroke="#c6cad2"
                strokeWidth="3"
              />
              <circle
                cx="60"
                cy="60"
                r="43"
                fill="none"
                stroke="#d3d6dd"
                strokeWidth="2"
                strokeDasharray="2 4"
                strokeLinecap="round"
              />
              <text
                x="60"
                y="62"
                textAnchor="middle"
                dominantBaseline="central"
                className="font-display fill-[#8a8f99] text-[44px] font-bold tracking-[-0.03em]"
              >
                {from}
              </text>
              <path
                d="M26 80 94 40"
                className="stroke-ink"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <figcaption className="text-[12px] font-semibold text-ink-body sm:text-[13px]">
            {names.rival}
          </figcaption>
        </figure>

        <span className="mt-[calc(min(180px,42cqi)/2-min(20px,4.5cqi))] grid size-[min(40px,9cqi)] shrink-0 place-items-center rounded-full bg-white shadow-[0_6px_14px_-6px_rgba(18,25,38,0.3)]">
          <Icon name="arrow" className="size-[55%] text-ink" />
        </span>

        {/* ours: a minted hexagon, with a rim, an inner bevel and a sheen */}
        <figure className="flex flex-col items-center gap-[10px]">
          <svg
            viewBox="0 0 120 124"
            className="size-[min(180px,42cqi)] drop-shadow-[0_14px_18px_rgba(160,110,10,0.35)]"
          >
            <defs>
              <linearGradient id={`${id}-face`} x1="0" y1="0" x2="0.4" y2="1">
                <stop offset="0" stopColor="#ffdd7a" />
                <stop offset="0.55" stopColor="#f5bd3c" />
                <stop offset="1" stopColor="#e9a521" />
              </linearGradient>
              <linearGradient id={`${id}-shine`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ffffff" stopOpacity="0.55" />
                <stop offset="0.5" stopColor="#ffffff" stopOpacity="0" />
              </linearGradient>
              <clipPath id={`${id}-clip`}>
                <path d={HEX120} />
              </clipPath>
            </defs>
            {/* the coin's edge, seen below its face */}
            <path d={HEX120} transform="translate(0 6)" fill="#c98a12" />
            <path d={HEX120} fill={`url(#${id}-face)`} />
            <g clipPath={`url(#${id}-clip)`}>
              <path d="M0 0h120L0 70z" fill={`url(#${id}-shine)`} />
            </g>
            <path
              d={HEX120_INNER}
              fill="none"
              stroke="#fff3c4"
              strokeOpacity="0.7"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <text
              x="60"
              y="62"
              textAnchor="middle"
              dominantBaseline="central"
              className="font-display fill-ink text-[48px] font-bold tracking-[-0.04em]"
            >
              {to}
            </text>
          </svg>
          <figcaption className="text-[12px] font-bold text-ink sm:text-[13px]">
            {names.ours}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
