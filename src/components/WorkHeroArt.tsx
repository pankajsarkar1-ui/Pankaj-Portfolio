"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties, type ReactNode } from "react";
import { Phone } from "@/components/case/Phone";
import type { WorkTabId } from "@/content/work";

/**
 * The Work page hero's picture: the work fanned along an arc, centred, the
 * headline nestled under its crown. Every card swings about one pivot far
 * below the row, so rotating it both tilts it and drops it down the curve.
 * Product screens, paintings and motion clips alternate; each card opens its
 * view below. A ring of ticks traces the arc behind them. Phones keep the
 * middle five.
 *
 * On landing the cards are dealt from right to left. Scrolling the hero away
 * closes the fan a little: every angle is multiplied by --s, which eases from
 * 1 to 0.72 over the first ~60% of a viewport of scroll.
 */

type Item = {
  tab: WorkTabId;
  label: string;
  /** degrees along the arc; 0 is the crown */
  a: number;
  /** dropped on phones, where seven would crowd */
  wide?: boolean;
  bg?: string;
  body: ReactNode;
};

const pic = (src: string) => (
  <Image src={src} alt="" fill sizes="(min-width: 768px) 12vw, 22vw" className="object-cover" />
);

const clip = (src: string, poster: string) => (
  <video
    src={src}
    poster={poster}
    muted
    loop
    autoPlay
    playsInline
    preload="metadata"
    aria-hidden
    className="absolute inset-0 h-full w-full scale-[1.3] object-cover"
  />
);

const phone = (src: string, priority = false) => (
  <div className="absolute top-[12%] left-1/2 w-[74%] -translate-x-1/2">
    <Phone src={src} alt="" sizes="(min-width: 768px) 9vw, 17vw" priority={priority} />
  </div>
);

const MIST = "bg-[radial-gradient(120%_80%_at_50%_0%,#ffffff_0%,#eef0f4_55%,#e2e5ec_100%)]";

const ITEMS: Item[] = [
  { tab: "visual", label: "Visual Design", a: -51, wide: true, body: pic("/assets/beyond/artist/mountain-sketches.jpg") },
  { tab: "experiments", label: "Experiments", a: -34, bg: "bg-[#0b0b0d]", body: pic("/assets/beyond/motion/comin-21-intro.jpg") },
  { tab: "visual", label: "Visual Design", a: -17, body: pic("/assets/beyond/artist/quick-sketch.jpg") },
  { tab: "product", label: "Product Design", a: 0, bg: MIST, body: phone("/assets/work/tracking/screen-on-the-way.png", true) },
  {
    tab: "experiments",
    label: "Experiments",
    a: 17,
    bg: "bg-[#0b0b0d]",
    body: clip("/assets/video/exploding-shapes.mp4", "/assets/beyond/motion/exploding-shapes.jpg"),
  },
  { tab: "product", label: "Product Design", a: 34, bg: MIST, body: phone("/assets/work/coins/screens/explore-1.png") },
  { tab: "visual", label: "Visual Design", a: 51, wide: true, body: pic("/assets/beyond/artist/nayan-sukh-prapti.jpg") },
];

const ENTER = "[animation:dealIn_900ms_cubic-bezier(.16,1,.3,1)_both] motion-reduce:[animation:none]";

export function WorkHeroArt({ onPick }: { onPick: (tab: WorkTabId) => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const p = Math.min(1, Math.max(0, window.scrollY / (window.innerHeight * 0.6)));
      // ease-out, so the first bit of scroll does most of the closing
      const e = 1 - (1 - p) * (1 - p);
      el.style.setProperty("--s", String(1 - 0.28 * e));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    // Height = a card plus the drop of the outermost one down the arc, as a
    // share of the width: 19% cards about a 2.6-card pivot on phones,
    // 12.5% cards about a 3.3-card pivot from md.
    <div ref={ref} className="relative isolate aspect-[100/36.6] w-full max-w-[1000px] [--card:19%] [--pivot:260%] md:aspect-[100/37.1] md:[--card:12.5%] md:[--pivot:330%]">
      {/* the arc's ticks, concentric with the cards' pivot */}
      <svg
        aria-hidden
        viewBox="0 0 100 37.1"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full max-md:hidden"
      >
        <circle
          cx="50"
          cy="55"
          r="36"
          fill="none"
          stroke="#e2e5eb"
          strokeWidth="1.8"
          strokeDasharray="0.14 0.7"
        />
      </svg>

      {ITEMS.map((it, i) => (
        <div
          key={i}
          style={{ "--a": `${it.a}deg`, zIndex: 10 - Math.round(Math.abs(it.a) / 8.5) } as CSSProperties}
          className={`absolute top-0 left-1/2 w-[var(--card)] -translate-x-1/2 origin-[50%_var(--pivot)] rotate-[calc(var(--a)*var(--s,1))] transition-transform duration-300 ease-out ${
            it.wide ? "max-md:hidden" : ""
          }`}
        >
          <div className={ENTER} style={{ animationDelay: `${140 + (ITEMS.length - 1 - i) * 95}ms` }}>
            <button
              type="button"
              onClick={() => onPick(it.tab)}
              aria-label={`See ${it.label.toLowerCase()}`}
              className={`relative block aspect-[3/4] w-full cursor-pointer overflow-hidden rounded-[14px] shadow-[0_2px_4px_rgba(18,25,38,0.06),0_24px_48px_-22px_rgba(18,25,38,0.45)] ring-1 ring-black/5 outline-none transition-transform duration-[650ms] ease-[cubic-bezier(.22,1,.36,1)] hover:-translate-y-[6%] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 sm:rounded-[20px] ${it.bg ?? ""}`}
            >
              {it.body}
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
