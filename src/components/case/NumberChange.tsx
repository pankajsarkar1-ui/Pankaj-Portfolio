import { Icon } from "./CaseIcons";
import { HEX } from "./CoinShapes";

/**
 * One rule that changed: the rival's number on its round coin, ours on the hexagon.
 * The drawing is sized by its tile (cqi), so it fits at every width.
 */
export function NumberChange({ label, from, to }: { label: string; from: number; to: number }) {
  return (
    <div className="@container flex flex-col gap-[24px] rounded-[var(--radius-tile)] bg-accent-soft p-[24px] sm:gap-[32px] sm:p-[40px]">
      <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{label}</h3>
      <p className="sr-only">
        {`The rival's program: ${from}. Ours: ${to}.`}
      </p>
      <div aria-hidden className="flex items-center justify-center gap-[min(28px,5cqi)]">
        <svg viewBox="0 0 120 120" className="size-[min(128px,31cqi)] shrink-0">
          <circle cx="60" cy="60" r="56" className="fill-white stroke-[#c9ccd3]" strokeWidth="3" />
          <circle cx="60" cy="60" r="45" fill="none" className="stroke-[#dfe1e6]" strokeWidth="2" />
          <text x="60" y="62" textAnchor="middle" dominantBaseline="central" className="font-display fill-[#767b86] text-[46px] font-bold tracking-[-0.03em]">
            {from}
          </text>
          <path d="M24 78 96 42" className="stroke-ink" strokeWidth="5" strokeLinecap="round" />
        </svg>
        <Icon name="arrow" className="size-[min(28px,8cqi)] text-ink" />
        <svg viewBox="0 0 24 24" className="size-[min(196px,47cqi)] shrink-0">
          <path d={HEX} className="fill-accent-lime stroke-accent-lime" strokeWidth="1.6" strokeLinejoin="round" />
          <text x="12" y="12.4" textAnchor="middle" dominantBaseline="central" className="font-display fill-ink text-[10.5px] font-bold tracking-[-0.03em]">
            {to}
          </text>
        </svg>
      </div>
    </div>
  );
}
