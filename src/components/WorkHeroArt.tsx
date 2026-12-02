"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { Phone } from "@/components/case/Phone";
import type { WorkTabId } from "@/content/work";

/**
 * The Work page hero's picture: the headline's three verbs as three real
 * pieces on a small pile, a shipped screen, a pen sketch and a motion clip,
 * each with a handwritten label. Hovering the pile fans it out; each piece is
 * a button that opens its view below.
 */

/** One colour per verb, shared by the headline marks and the labels. */
export const VERB_INK = { shipped: "#4354EE", sketched: "#E5407A", played: "#E27400" } as const;

const EASE = "transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)]";
const ENTER = "[animation:heroRise_700ms_cubic-bezier(.22,1,.36,1)_both] motion-reduce:[animation:none]";
const enter = (i: number): CSSProperties => ({ animationDelay: `${180 + i * 110}ms` });

export function WorkHeroArt({ onPick }: { onPick: (tab: WorkTabId) => void }) {
  return (
    <div className="group/pile relative mx-auto aspect-[5/4] [container-type:inline-size] w-full max-w-[360px] md:mx-0 md:max-w-none">
      {/* a soft colour wash and a few doodles, so the pile sits on something */}
      <div aria-hidden className="pointer-events-none absolute top-[2%] left-1/2 aspect-square w-[86%] -translate-x-1/2 rounded-full bg-[radial-gradient(circle_at_30%_30%,#ffe3ec_0%,transparent_55%),radial-gradient(circle_at_75%_70%,#fff1c9_0%,transparent_55%),radial-gradient(circle_at_50%_50%,#e6e9ff_0%,#eef0fe_60%,transparent_72%)]" />
      <Doodles />
      {/* sketched: a pen drawing as a photo print, back left */}
      <Piece
        tab="visual"
        aria="See visual design"
        onPick={onPick}
        style={enter(0)}
        place="left-[5%] top-[19%] w-[34%] z-[1]"
        tilt="-rotate-[8deg] group-hover/pile:-translate-x-[8%] group-hover/pile:-rotate-[12deg]"
      >
        <div className="relative rounded-[6px] bg-white p-[6%] pb-[14%] shadow-[0_18px_36px_-18px_rgba(229,64,122,0.55)] ring-1 ring-black/5">
          <Tape color="#ff9cbc" className="-top-[6%] left-1/2 -translate-x-1/2 -rotate-[4deg]" />
          <Image
            src="/assets/beyond/artist/quick-sketch.jpg"
            alt=""
            width={871}
            height={1100}
            sizes="(min-width: 768px) 14vw, 32vw"
            className="block aspect-[871/1100] h-auto w-full rounded-[3px] object-cover"
          />
        </div>
      </Piece>

      {/* played with: a looping motion clip, back right */}
      <Piece
        tab="experiments"
        aria="See experiments"
        onPick={onPick}
        style={enter(1)}
        place="right-[6%] top-[18%] w-[31%] z-[1]"
        tilt="rotate-[7deg] group-hover/pile:translate-x-[8%] group-hover/pile:rotate-[11deg]"
      >
        <div className="relative rounded-[14px] bg-[#FFE45C] p-[6%] shadow-[0_18px_36px_-18px_rgba(226,116,0,0.6)]">
          <Tape color="#9ad8ff" className="-top-[5%] right-[12%] rotate-[8deg]" />
          <video
            src="/assets/video/coins-animation.mp4"
            poster="/assets/ai/posters/coins-animation.jpg"
            muted
            loop
            autoPlay
            playsInline
            preload="metadata"
            aria-hidden
            className="block aspect-[664/1100] w-full rounded-[8px] bg-white object-cover"
          />
        </div>
      </Piece>

      {/* shipped: a live Delhivery screen, front and centre */}
      <Piece
        tab="product"
        aria="See product design"
        onPick={onPick}
        style={enter(2)}
        place="left-[34%] top-[0%] w-[30%] z-[2]"
        tilt="rotate-[2deg] group-hover/pile:-translate-y-[4%] group-hover/pile:rotate-0"
      >
        <span aria-hidden className="absolute inset-x-[8%] bottom-[2%] h-[30%] rounded-full bg-[#4354EE]/45 blur-[28px]" />
        <Phone
          src="/assets/work/tracking/screen-on-the-way.png"
          className="relative"
          alt=""
          sizes="(min-width: 768px) 12vw, 28vw"
          priority
        />
      </Piece>

      {/* handwritten labels on their own layer, above every piece */}
      <Note ink={VERB_INK.shipped} className="top-[1%] left-[3%] -rotate-[8deg]" arrow="right">
        shipped
      </Note>
      <Note ink={VERB_INK.sketched} className="top-[88%] left-[0%] -rotate-[4deg]" arrow="up">
        sketched
      </Note>
      <Note ink={VERB_INK.played} className="top-[86%] right-[0%] rotate-[3deg]" arrow="up">
        played with
      </Note>
    </div>
  );
}

function Note({ ink, className, arrow, children }: { ink: string; className: string; arrow: "up" | "right"; children: ReactNode }) {
  return (
    <span
      aria-hidden
      className={`font-hand pointer-events-none absolute z-[4] flex items-center gap-[0.15em] text-[clamp(16px,5.6cqw,26px)] leading-none font-bold whitespace-nowrap ${className}`}
      style={{ color: ink }}
    >
      {arrow === "up" ? <ArrowUp /> : null}
      {children}
      {arrow === "right" ? <ArrowRight /> : null}
    </span>
  );
}

function Piece({
  tab,
  aria,
  onPick,
  style,
  place,
  tilt,
  children,
}: {
  tab: WorkTabId;
  aria: string;
  onPick: (tab: WorkTabId) => void;
  style: CSSProperties;
  /** position + width in the pile */
  place: string;
  /** resting tilt and the fanned-out pose */
  tilt: string;
  children: ReactNode;
}) {
  return (
    <div className={`absolute ${place} ${ENTER}`} style={style}>
      <button
        type="button"
        onClick={() => onPick(tab)}
        aria-label={aria}
        className={`group/piece relative block w-full cursor-pointer rounded-[12px] outline-none focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-4 ${EASE} ${tilt}`}
      >
        <span className={`block ${EASE} group-hover/piece:-translate-y-[6px] group-hover/piece:scale-[1.04]`}>
          {children}
        </span>
      </button>
    </div>
  );
}

/** Little hand-drawn arrows, stroke in the label's colour. */
function ArrowUp() {
  return (
    <svg viewBox="0 0 24 24" className="h-[0.9em] w-[0.9em] -translate-y-[0.25em]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 20c1-6 4-11 9-14" />
      <path d="M10 5.5l5.2.3-1.6 5" />
    </svg>
  );
}

function ArrowRight() {
  return (
    <svg viewBox="0 0 28 24" className="h-[0.9em] w-[1.05em] translate-y-[0.25em]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
      <path d="M2 6c6 0 13 3 20 11" />
      <path d="M16.5 17.8l5.7-.6.2-5.6" />
    </svg>
  );
}

/** A strip of washi tape holding a print down. */
function Tape({ color, className }: { color: string; className: string }) {
  return (
    <span
      aria-hidden
      className={`absolute z-[1] h-[9%] min-h-[14px] w-[46%] opacity-90 shadow-[0_1px_2px_rgba(0,0,0,0.08)] ${className}`}
      style={{ backgroundColor: color, maskImage: "linear-gradient(90deg,transparent 0 2px,#000 2px calc(100% - 2px),transparent calc(100% - 2px))" }}
    />
  );
}

/** Small marker doodles around the pile, in the verbs' colours. */
function Doodles() {
  return (
    <svg aria-hidden viewBox="0 0 500 400" className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" fill="none" strokeLinecap="round" strokeLinejoin="round">
      {/* star, top right */}
      <path d="M430 34l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#FFE45C" stroke="#E27400" strokeWidth={2.5} />
      {/* squiggle, under the phone */}
      <path d="M300 368c10-12 20 12 30 0s20 12 30 0" stroke="#E5407A" strokeWidth={4} />
      {/* sparks, lower left */}
      <path d="M22 300l-14-6M28 318l-16 4M40 284l-6-14" stroke="#4354EE" strokeWidth={4} />
      {/* dots */}
      <circle cx="470" cy="300" r="7" fill="#4354EE" />
      <circle cx="455" cy="330" r="4" fill="#E5407A" />
      <circle cx="200" cy="380" r="5" fill="#FFE45C" stroke="#E27400" strokeWidth={2} />
    </svg>
  );
}

/**
 * The headline with each verb marked in its piece's colour: a highlighter
 * swipe under the word, so the words and the pile read as one key.
 */
export function MarkedHeadline({ text }: { text: string }) {
  const marks: [string, string][] = [
    ["shipped", VERB_INK.shipped],
    ["sketched", VERB_INK.sketched],
    ["played with", VERB_INK.played],
  ];
  const re = new RegExp(`(${marks.map(([w]) => w).join("|")})`);
  return (
    <>
      {text.split(re).map((part, i) => {
        const ink = marks.find(([w]) => w === part)?.[1];
        return ink ? (
          <span
            key={i}
            className="bg-no-repeat [background-position:0_64%] [background-size:100%_0.34em] [box-decoration-break:clone]"
            style={{ backgroundImage: `linear-gradient(${ink}38, ${ink}38)` }}
          >
            {part}
          </span>
        ) : (
          part
        );
      })}
    </>
  );
}
