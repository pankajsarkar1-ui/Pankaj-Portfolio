import Image from "next/image";
import { Icon } from "./CaseIcons";
import { BOX_EDGES, HEX } from "./CoinShapes";

/** A strip of tape over the top face and down the side, closed at its cut end so no line stops mid-face. */
const TAPE = "M6.8 4.6 15.8 9.8V13l1.4-.8V9L8.2 3.8z";

/**
 * Where the coin's shape comes from: a box from its corner, the outline of that
 * box, and the coin. The lines draw themselves as the row scrolls in (see
 * .box-coin in globals.css); without scroll timelines it is simply drawn.
 */
export function BoxToCoin({ labels, coin }: { labels: { box: string; outline: string; coin: string }; coin: string }) {
  const tile = "flex flex-col items-center gap-[18px] rounded-[var(--radius-tile)] bg-white p-[20px] pb-[22px] sm:gap-[24px] sm:px-[20px] sm:py-[28px] lg:p-[32px]";
  const art = "block h-auto w-full max-w-[148px] sm:max-w-[200px]";
  const name = "font-display text-center text-[16px] leading-[1.2] font-bold text-ink sm:text-[18px] lg:text-[22px]";
  const arrow = (
    <li aria-hidden className="grid place-items-center text-ink max-sm:py-[2px]">
      <Icon name="arrow" className="size-[22px] max-sm:rotate-90 sm:size-[26px]" />
    </li>
  );

  return (
    <ol className="box-coin grid gap-[10px] sm:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] sm:gap-[18px]">
      <li className={tile}>
        <svg viewBox="0 0 24 24" aria-hidden className={`${art} stroke-ink`} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path className="draw" pathLength="1" d={HEX} strokeWidth="0.5" />
          <path className="draw" pathLength="1" d={BOX_EDGES} strokeWidth="0.5" />
          <path className="draw" pathLength="1" d={TAPE} strokeWidth="0.36" opacity="0.8" />
        </svg>
        <span className={name}>{labels.box}</span>
      </li>
      {arrow}
      <li className={tile}>
        <svg viewBox="0 0 24 24" aria-hidden className={art} fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d={HEX} className="fill-accent-lime" />
          <path d={BOX_EDGES} className="stroke-ink" strokeWidth="0.36" strokeDasharray="0.6 0.9" opacity="0.45" />
          <path className="draw draw-late stroke-ink" pathLength="1" d={HEX} strokeWidth="1" />
        </svg>
        <span className={name}>{labels.outline}</span>
      </li>
      {arrow}
      <li className={tile}>
        <Image src={coin} alt="" width={438} height={438} sizes="200px" className={`${art} land`} />
        <span className={name}>{labels.coin}</span>
      </li>
    </ol>
  );
}
