import Link from "next/link";
import { Fragment } from "react";
import { BackLink } from "@/components/BackLink";
import { Logo } from "@/components/Logo";
import { site } from "@/content/site";
import { Icon } from "./CaseIcons";

/**
 * The building blocks every case study shares: the page column, the section
 * heading, the full-colour band and the hero card's top bar. Colour comes from
 * the theme tokens, so a page re-themes them all by overriding `--color-accent`
 * (and friends) on its own root.
 */

export function Shell({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto w-full max-w-[1190px] px-[16px] sm:px-[20px]">{children}</div>;
}

export function Heading({
  children,
  light = false,
  lead = false,
  className = "",
}: {
  children: React.ReactNode;
  light?: boolean;
  /** a set-up line that a bigger statement follows: one step down */
  lead?: boolean;
  className?: string;
}) {
  return (
    <h2
      className={`font-display font-bold text-balance ${
        lead
          ? "text-[22px] leading-[1.15] tracking-[-0.02em] sm:text-[28px]"
          : "text-[26px] leading-[1.08] tracking-[-0.025em] sm:text-[40px]"
      } ${
        light ? "text-white" : "text-ink"
      } ${className}`}
    >
      {children}
    </h2>
  );
}

/** A full-colour slab. Blue carries the banner's perspective floor, as the
 *  project card on the homepage does; cream is the warm paper of a sketchbook.
 *  `plain` leaves the colour to the caller's `className`, for a page's own
 *  palette; `floor` adds the perspective grid to any tone; `roomy` widens the
 *  padding for bands that hold a lot. */
export function Band({
  tone,
  floor,
  roomy = false,
  children,
  className = "",
}: {
  tone: "blue" | "black" | "cream" | "plain";
  floor?: boolean;
  roomy?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const bg =
    tone === "blue" ? "bg-accent" : tone === "black" ? "bg-ink" : tone === "cream" ? "bg-accent-soft" : "";
  const pad = roomy ? "p-[24px] sm:p-[56px] lg:p-[72px]" : "p-[22px] sm:p-[48px]";
  return (
    <div className={`relative overflow-hidden rounded-[var(--radius-card)] ${pad} ${bg} ${className}`}>
      {(floor ?? tone === "blue") ? (
        /* eslint-disable-next-line @next/next/no-img-element -- decorative, sized to the band */
        <img
          src="/assets/work/grid.svg"
          alt=""
          aria-hidden
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full select-none"
        />
      ) : null}
      <div className="relative">{children}</div>
    </div>
  );
}

/** A row that swipes on phones and settles into a grid from `lg`. */
export const STRIP =
  "-mx-[16px] flex snap-x snap-mandatory gap-[16px] overflow-x-auto px-[16px] pb-[8px] [scrollbar-width:none] sm:-mx-[20px] sm:px-[20px] lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden";
/** The same strip inside a roomy band, bleeding to the band's own edge. */
export const BAND_STRIP =
  "-mx-[24px] flex snap-x snap-mandatory gap-[16px] overflow-x-auto px-[24px] pb-[8px] [scrollbar-width:none] sm:-mx-[56px] sm:px-[56px] lg:mx-0 lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden";

/** A section's opening paragraph; `ink` for coloured surfaces, `light` for dark. */
export function Lede({ children, tone = "body" }: { children: React.ReactNode; tone?: "body" | "ink" | "light" }) {
  const color = tone === "light" ? "text-white/80" : tone === "ink" ? "text-ink" : "text-ink-body";
  return <p className={`max-w-[58ch] text-[16px] leading-[1.6] sm:text-[18px] ${color}`}>{children}</p>;
}

/** Heading and its lede, with more air above the content than between them. */
export function Intro({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-[16px] sm:gap-[24px]">{children}</div>;
}

/** The hero card's top bar: the way back on the left, the mark on the right. */
export function CaseHeroNav() {
  return (
    /* gutters track the hero copy below, so the mark lines up with the title */
    <nav className="relative flex items-center justify-between px-[16px] py-[16px] sm:px-[48px] sm:py-[22px]">
      {/* the bar's rule draws in on landing */}
      <span aria-hidden className="intro-x absolute inset-x-0 bottom-0 h-px bg-nav-border" />
      <BackLink style={{ "--d": "120ms" } as React.CSSProperties} className="intro-rise -ml-[6px] flex items-center gap-[8px] rounded-full px-[14px] py-[8px] text-[13px] font-medium text-ink-nav transition-colors hover:bg-chip-idle hover:text-ink">
        <Icon name="arrow" className="size-[16px] rotate-180" />
        Back
      </BackLink>
      <Link href="/" style={{ "--d": "180ms" } as React.CSSProperties} className="intro-rise flex items-center text-ink">
        <Logo className="h-[20px] w-auto sm:h-[24px]" />
        <span className="sr-only">{site.name} — home</span>
      </Link>
    </nav>
  );
}

/**
 * The case study's facts (role, scale, platforms, duration) as a ruled
 * strip: four columns on desktop, two by two on phones. On landing its rules
 * draw in (top and bottom sweep across, the dividers drop) and each fact
 * settles; see .intro-x / .intro-y / .intro-rise in globals.css.
 */
export function FactStrip({ meta }: { meta: readonly { label: string; value: string }[] }) {
  return (
    <dl className="relative grid grid-cols-2 sm:grid-cols-4">
      <span aria-hidden style={{ "--d": "420ms" } as React.CSSProperties} className="intro-x absolute inset-x-0 top-0 h-px bg-shell-border" />
      <span aria-hidden style={{ "--d": "560ms" } as React.CSSProperties} className="intro-x absolute inset-x-0 bottom-0 h-px bg-shell-border" />
      {meta.map((m, i) => (
        <div
          key={m.label}
          style={{ "--d": `${760 + i * 90}ms` } as React.CSSProperties}
          className={`relative flex flex-col gap-[6px] py-[18px] sm:py-[22px] ${i % 2 === 1 ? "pl-[16px]" : ""} ${i > 0 ? "sm:pl-[24px]" : ""}`}
        >
          <span
            aria-hidden
            className={`intro-y absolute inset-y-0 left-0 w-px bg-shell-border ${i % 2 === 1 ? "" : "max-sm:hidden"} ${i === 0 ? "sm:hidden" : ""}`}
          />
          {i > 1 ? <span aria-hidden className="intro-x absolute inset-x-0 top-0 h-px bg-shell-border sm:hidden" /> : null}
          <dt className="intro-rise text-[12px] text-ink-body sm:text-[13px]">{m.label}</dt>
          <dd className="intro-rise font-display text-[16px] leading-[1.25] font-bold text-ink sm:text-[18px]">
            {/* the display face sets " · " tight, so the dots get their own room */}
            {m.value.split(" · ").map((part, j) => (
              <Fragment key={part}>
                {/* <wbr> lets a long list wrap at a dot on narrow phones */}
                {j > 0 ? (
                  <>
                    <span className="mx-[0.28em] text-ink-muted">·</span>
                    <wbr />
                  </>
                ) : null}
                {part}
              </Fragment>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  );
}
