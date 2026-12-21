"use client";

/**
 * A small clickable prototype of the Coins tab, built from Figma exports.
 * Two states: "Landing page" opens on the home screen with the unlock nudge,
 * and a tap on the nudge or the Coins tab opens the landing page; "Existing
 * user" opens on the balance page, where "Show All" opens the full coin history
 * and its back arrow returns. Long pages scroll inside the phone, with their
 * button pinned to the bottom as in the app.
 */

import Image from "next/image";
import { useRef, useState } from "react";

type Page = { src: string; h: number; cta: string; ctaH: number };
type State = { label: string; note: string };

const W = 720;

export function CoinsPrototype({
  states,
  home,
  landing,
  existing,
  history,
  hint,
}: {
  states: readonly [State, State];
  /** The home screen, 720×1600. */
  home: string;
  landing: Page;
  existing: Page;
  /** The full coin history, 720×1600. */
  history: string;
  hint: {
    tap: string;
    scroll: string;
    restart: string;
    showAll: string;
    back: string;
  };
}) {
  const [state, setState] = useState(0);
  const [opened, setOpened] = useState(false);
  const scroller = useRef<HTMLDivElement>(null);

  const pick = (i: number) => {
    setState(i);
    setOpened(false);
    scroller.current?.scrollTo({ top: 0 });
  };
  const open = () => {
    setOpened(true);
    scroller.current?.scrollTo({ top: 0 });
  };

  // which screen is up: home -> landing, or balance -> history
  const onHome = state === 0 && !opened;
  const onHistory = state === 1 && opened;
  const page = state === 0 ? landing : existing;

  return (
    <div className="grid items-center gap-[32px] lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-[64px]">
      <div className="flex flex-col gap-[20px]">
        {/* the two states */}
        <div
          role="tablist"
          aria-label="Prototype state"
          className="flex w-fit gap-[4px] rounded-full bg-white p-[4px] ring-1 ring-shell-border"
        >
          {states.map((s, i) => (
            <button
              key={s.label}
              role="tab"
              aria-selected={state === i}
              onClick={() => pick(i)}
              className={`rounded-full px-[16px] py-[9px] text-[14px] font-semibold transition-colors duration-200 sm:text-[15px] ${
                state === i
                  ? "bg-accent-lime text-ink"
                  : "text-ink-body hover:text-ink"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
        <p
          aria-live="polite"
          className="max-w-[44ch] text-[15px] leading-[1.55] text-ink sm:text-[17px]"
        >
          {states[state].note}
        </p>
        <p className="flex items-center gap-[8px] text-[13px] text-ink-body sm:text-[14px]">
          <span aria-hidden className="relative flex size-[10px]">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-lime opacity-75 motion-reduce:hidden" />
            <span className="relative inline-flex size-[10px] rounded-full bg-accent-lime" />
          </span>
          {onHome
            ? hint.tap
            : onHistory
              ? hint.back
              : state === 1
                ? hint.showAll
                : hint.scroll}
          {opened ? (
            <button
              onClick={() => pick(state)}
              className="ml-[6px] font-semibold text-ink underline decoration-ink/30 underline-offset-[3px]"
            >
              {hint.restart}
            </button>
          ) : null}
        </p>
      </div>

      {/* the phone */}
      <div className="mx-auto w-[min(300px,82vw)] rounded-[14%/6.4%] bg-[#121926] p-[3.2%] shadow-[0_28px_56px_-24px_rgba(18,25,38,0.55)] lg:w-[320px]">
        <div className="relative aspect-[9/20] overflow-hidden rounded-[11%/5%] bg-white">
          <div
            ref={scroller}
            className={`absolute inset-0 overscroll-contain ${onHome ? "overflow-hidden" : "overflow-y-auto"} [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}
          >
            {onHome ? (
              <div className="relative">
                <Image
                  src={home}
                  alt="Home screen with a nudge: you've unlocked Delhivery Coins, tap the Coins tab"
                  width={W}
                  height={1600}
                  sizes="320px"
                  className="block h-auto w-full"
                />
                {/* the nudge and the Coins tab both open the coins page */}
                <button
                  onClick={open}
                  aria-label="Open the Coins tab"
                  className="absolute top-[78.5%] left-[3%] h-[12%] w-[94%] rounded-[10px] outline-offset-2"
                />
                <button
                  onClick={open}
                  aria-label="Coins tab"
                  className="absolute top-[92.5%] left-[52%] h-[7%] w-[17%] rounded-[10px]"
                >
                  <span
                    aria-hidden
                    className="absolute inset-[18%] animate-ping rounded-full bg-accent-lime/50 motion-reduce:hidden"
                  />
                </button>
              </div>
            ) : onHistory ? (
              <div className="relative">
                <Image
                  src={history}
                  alt="Coin history: every booking that earned or spent coins"
                  width={W}
                  height={1600}
                  sizes="320px"
                  className="block h-auto w-full"
                />
                <button
                  onClick={() => pick(1)}
                  aria-label="Back to the coins page"
                  className="absolute top-[4%] left-[2%] h-[5%] w-[11%] rounded-[10px]"
                />
              </div>
            ) : (
              <div className="relative">
                <Image
                  key={page.src}
                  src={page.src}
                  alt={
                    state === 0
                      ? "The coins landing page for a new shipper"
                      : "The coins page for a shipper with 342 coins"
                  }
                  width={W}
                  height={page.h}
                  sizes="320px"
                  className="block h-auto w-full"
                />
                {state === 1 ? (
                  // "Show All", beside the coin history heading
                  <button
                    onClick={open}
                    aria-label="Show all coin history"
                    className="absolute top-[19.9%] left-[77%] h-[2.2%] w-[21%] rounded-[8px]"
                  >
                    <span
                      aria-hidden
                      className="absolute inset-[10%] animate-ping rounded-full bg-accent-lime/45 motion-reduce:hidden"
                    />
                  </button>
                ) : null}
              </div>
            )}
          </div>
          {!onHome && !onHistory ? (
            // the page's button, pinned as in the app
            <Image
              src={page.cta}
              alt=""
              width={W}
              height={page.ctaH}
              sizes="320px"
              className="pointer-events-none absolute inset-x-0 bottom-0 block h-auto w-full"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}
