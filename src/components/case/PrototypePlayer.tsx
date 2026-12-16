"use client";

/**
 * The prototype with its controls: the journey states listed beside the phone
 * (a swipeable row of chips above it on phones), driving the app inside. The
 * app is the Figma Make build in public/prototypes/order-tracking, loaded with
 * ?embed=1 so it hides its own switcher and takes orders by postMessage:
 * { type: "tracking:go", index } in, "tracking:ready" / "tracking:state" out.
 * The phone keeps the app at its designed 360×780 and scales it on phones;
 * on desktop it scales to the window's height, so the whole player fits on screen.
 */

import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Icon } from "@/components/case/CaseIcons";

type State = { label: string; group: string; note: string };

/** Room the phone can't use on desktop: the sticky section nav, breathing room, the link below. */
const CHROME = 180;
/** The framed phone's full height at scale 1: the app plus the 8px frame. */
const PHONE_H = 796;

const onResize = (cb: () => void) => {
  window.addEventListener("resize", cb);
  return () => window.removeEventListener("resize", cb);
};
/** Tablet and up: the scale that fits the phone in the window's height (null leaves the phone sizes from CSS). */
const fitScale = () =>
  window.matchMedia("(min-width: 640px)").matches
    ? Math.max(0.6, Math.min(1, Math.floor(((window.innerHeight - CHROME) / PHONE_H) * 100) / 100))
    : null;

export function PrototypePlayer({
  src,
  title,
  states,
  children,
}: {
  src: string;
  title: string;
  states: readonly State[];
  /** the heading and intro, set above the states */
  children: ReactNode;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [active, setActive] = useState(0);
  const want = useRef(0);
  const scale = useSyncExternalStore(onResize, fitScale, () => null);
  const chips = useRef<HTMLDivElement>(null);

  // phones: keep the selected chip in view as the state changes (from a chip, Next, or the app)
  useEffect(() => {
    const row = chips.current;
    const chip = row?.children[active] as HTMLElement | undefined;
    if (!row || !chip || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: chip.offsetLeft - (row.clientWidth - chip.offsetWidth) / 2, behavior: "smooth" });
  }, [active]);

  const send = useCallback((index: number) => {
    frame.current?.contentWindow?.postMessage({ type: "tracking:go", index }, window.location.origin);
  }, []);

  const go = (index: number) => {
    const i = Math.max(0, Math.min(states.length - 1, index));
    want.current = i;
    setActive(i);
    send(i);
  };

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      const d = e.data as { type?: string; index?: unknown } | null;
      // a pick made before the app loaded is applied once it says it's ready
      if (d?.type === "tracking:ready" && want.current) send(want.current);
      if (d?.type === "tracking:state" && typeof d.index === "number") setActive(d.index);
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [send]);

  const groups = [...new Set(states.map((s) => s.group))];
  // selected: a blue outline on a very light blue fill; the number turns solid blue
  const item = (s: State, i: number, chip: boolean) => {
    const on = i === active;
    return (
      <button
        key={s.label}
        type="button"
        onClick={() => go(i)}
        aria-pressed={on}
        className={`flex items-center gap-[10px] border text-left font-semibold transition-colors ${
          chip
            ? "shrink-0 snap-start rounded-full py-[6px] pr-[14px] pl-[6px] text-[13px] whitespace-nowrap"
            : "w-full rounded-[10px] px-[8px] py-[7px] text-[14px] leading-[1.3]"
        } ${on ? "border-accent bg-accent-soft text-ink" : "border-transparent text-ink hover:bg-beyond-surface"} ${
          chip && !on ? "bg-white" : ""
        }`}
      >
        <span
          className={`grid size-[22px] shrink-0 place-items-center rounded-full font-mono text-[11px] font-normal transition-colors ${
            on ? "bg-accent text-white" : "bg-beyond-surface text-ink-body"
          }`}
        >
          {i + 1}
        </span>
        {s.label}
      </button>
    );
  };
  const group = (g: string) => (
    <div key={g} className="flex flex-col gap-[2px]">
      <span className="flex items-baseline justify-between px-[8px] pt-[2px] pb-[6px] font-mono text-[11px] tracking-[0.06em] text-accent uppercase">
        {g}
        <span className="text-ink-body">{states.filter((s) => s.group === g).length}</span>
      </span>
      {states.map((s, i) => (s.group === g ? item(s, i, false) : null))}
    </div>
  );

  return (
    <div className="grid gap-[28px] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-[48px]">
      {/* the intro, then the states: a list beside the phone from lg, a chip row above it before that */}
      <div className="flex min-w-0 flex-col gap-[20px] max-lg:order-1 lg:gap-[28px]">
        {children}
        <div ref={chips} className="relative -mx-[24px] flex snap-x snap-mandatory scroll-px-[24px] gap-[8px] overflow-x-auto px-[24px] pb-[2px] sm:scroll-px-[56px] [scrollbar-width:none] sm:-mx-[56px] sm:px-[56px] lg:hidden [&::-webkit-scrollbar]:hidden">
          {states.map((s, i) => item(s, i, true))}
        </div>
        <div className="flex flex-col gap-[12px] max-lg:hidden">
          {/* two cards side by side, so the list stays within the phone's height: the happy flow, then the rest */}
          <div className="grid grid-cols-2 items-stretch gap-[10px]">
            {[groups.slice(0, 1), groups.slice(1)].map((col, c) => (
              <div key={c} className="flex flex-col gap-[12px] rounded-[16px] bg-white p-[8px] ring-1 ring-shell-border">
                {col.map(group)}
              </div>
            ))}
          </div>
          {/* step through: back, where you are, forward */}
          <div className="flex items-center justify-between rounded-full bg-white p-[6px] ring-1 ring-shell-border">
            <button
              type="button"
              onClick={() => go(active - 1)}
              disabled={active === 0}
              aria-label="Previous state"
              className="grid size-[36px] place-items-center rounded-full text-ink transition-colors hover:bg-beyond-surface disabled:opacity-30 disabled:hover:bg-transparent"
            >
              <Icon name="arrow" className="size-[16px] rotate-180" />
            </button>
            <span className="text-[14px] font-semibold text-ink">
              {states[active]?.label}
              <span className="ml-[8px] font-mono text-[12px] font-normal text-ink-body">
                {active + 1} / {states.length}
              </span>
            </span>
            <button
              type="button"
              onClick={() => go(active + 1)}
              disabled={active === states.length - 1}
              aria-label="Next state"
              className="grid size-[36px] place-items-center rounded-full bg-ink text-white transition-opacity disabled:opacity-30"
            >
              <Icon name="arrow" className="size-[16px]" />
            </button>
          </div>
        </div>
      </div>

      {/* the app, at its designed size, scaled down on phones */}
      <div className="flex flex-col items-center gap-[14px] max-lg:order-2">
        <div
          style={scale === null ? undefined : ({ "--s": scale } as React.CSSProperties)}
          className="relative h-[calc(780px*var(--s)+16px)] w-[calc(360px*var(--s)+16px)] overflow-hidden rounded-[44px] border-[8px] border-ink bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] [--s:0.79] sm:[--s:1]"
        >
          <iframe
            ref={frame}
            src={`${src}?embed=1`}
            loading="lazy"
            title={title}
            className="absolute top-0 left-0 h-[780px] w-[360px] origin-top-left scale-(--s) border-0"
          />
        </div>
        <a
          href={src}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-[6px] text-[14px] font-semibold text-ink underline-offset-4 hover:underline"
        >
          Open full screen
          <Icon name="arrow" className="size-[14px] -rotate-45" />
        </a>
      </div>
    </div>
  );
}
