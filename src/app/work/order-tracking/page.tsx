import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Fragment } from "react";
import Image from "next/image";
import { AnnotatedCard } from "@/components/AnnotatedCard";
import { CaseNav, type CaseSection } from "@/components/CaseNav";
import { MoreWork } from "@/components/MoreWork";
import { Icon, type IconName } from "@/components/case/CaseIcons";
import { Band, CaseHeroNav, Heading, Shell } from "@/components/case/CasePrimitives";
import { EscalationThread } from "@/components/case/EscalationThread";
import { EtaDrift } from "@/components/case/EtaDrift";
import { TicketShapes, TrustShapes } from "@/components/case/GoalShapes";
import { JourneyRail } from "@/components/case/JourneyRail";
import { KnowledgeGap } from "@/components/case/KnowledgeGap";
import { MapViews } from "@/components/case/MapViews";
import { PlatformShots } from "@/components/case/PlatformShots";
import { PopScreens } from "@/components/case/PopScreens";
import { StoryTrack } from "@/components/case/StoryTrack";
import { TrackingStates } from "@/components/case/TrackingStates";
import { TicketBars } from "@/components/case/TicketBars";
import { orderTracking as c } from "@/content/orderTracking";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${c.title} — ${site.name}`,
  description: c.subtitle,
};

const SECTIONS: readonly CaseSection[] = [
  { id: "problem", label: "Problem" },
  { id: "goals", label: "Goals" },
  { id: "research", label: "Research" },
  { id: "turn", label: "The turn" },
  { id: "anatomy", label: "Anatomy" },
  { id: "flow", label: "The flow" },
  { id: "edge", label: "Edge cases" },
  { id: "impact", label: "Impact" },
];

/**
 * Intrinsic size of each export. The screens were rendered to a common height
 * but differ in width, so these have to be exact — a shared guess reserves the
 * wrong box and every image shifts the page as it loads.
 */
const DIMS: Record<string, { w: number; h: number }> = {
  "/assets/work/tracking/01-placed.png": { w: 1092, h: 3006 },
  "/assets/work/tracking/02-pickup-today.png": { w: 1092, h: 3114 },
  "/assets/work/tracking/03-on-the-way.png": { w: 1092, h: 3636 },
  "/assets/work/tracking/04-out-soon.png": { w: 1092, h: 3282 },
  "/assets/work/tracking/05-arriving-today.png": { w: 1092, h: 3222 },
  "/assets/work/tracking/06-delivered.png": { w: 1092, h: 3000 },
  "/assets/work/tracking/b2c-on-the-way.png": { w: 1092, h: 3636 },
  "/assets/work/tracking/b2c-seller-preparing.png": { w: 1092, h: 2550 },
  "/assets/work/tracking/delay.png": { w: 1092, h: 3915 },
  "/assets/work/tracking/anatomy-map.png": { w: 1092, h: 900 },
  "/assets/work/tracking/anatomy-timeline.png": { w: 1092, h: 1350 },
};

function Verdict({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-[10px] text-[16px] leading-[1.4] font-semibold text-accent-lime sm:text-[18px]">
      <Icon name="arrow" className="mt-[2px] size-[18px] sm:mt-[3px]" />
      {children}
    </p>
  );
}

/** A UI fragment lifted out of a screen — floats on the page with a soft shadow. */
function Piece({ src, alt }: { src: string; alt: string }) {
  const d = DIMS[src];
  return (
    <Image
      src={src}
      alt={alt}
      width={d.w}
      height={d.h}
      className="block h-auto w-full overflow-hidden rounded-[14px] drop-shadow-[0_18px_44px_rgba(0,0,0,0.12)]"
    />
  );
}

const MAP_ICONS: readonly IconName[] = ["route", "pin", "delay"];

export default function OrderTrackingPage() {
  const r = c.research;

  return (
    <main className="pb-[64px] sm:pb-[112px]">
      {/* ── hero ─────────────────────────────────────────────── */}
      <Shell>
        <div className="mt-[16px] flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-shell-border bg-white sm:mt-[28px]">
          <CaseHeroNav />

          <div className="flex flex-col gap-[40px] px-[16px] pt-[32px] sm:gap-[64px] sm:px-[48px] sm:pt-[56px]">
            {/* the title on its own; the route map (RouteHero) is hidden at the user's request, 2026-12-14 */}
            <div>
              <div className="flex flex-col gap-[18px] sm:gap-[24px]">
                <span style={{ "--d": "260ms" } as CSSProperties} className="intro-rise flex items-center gap-[8px] self-start rounded-full bg-accent-soft px-[12px] py-[6px] text-[12px] font-semibold text-accent sm:text-[13px]">
                  <span className="relative flex size-[8px]">
                    <span className="absolute inset-0 animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
                    <span className="relative size-[8px] rounded-full bg-accent" />
                  </span>
                  Live in the Delhivery app
                </span>
                <h1 style={{ "--d": "360ms" } as CSSProperties} className="intro-rise font-display max-w-[14ch] text-[40px] leading-[0.98] font-bold tracking-[-0.03em] text-ink sm:text-[72px]">
                  {c.title}
                </h1>
                <p style={{ "--d": "480ms" } as CSSProperties} className="intro-rise max-w-[46ch] text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">{c.subtitle}</p>
              </div>
            </div>

            {/* the facts, as a ruled strip with the values set large */}
            {/* its rules are drawn on landing: top and bottom sweep across, then
                the dividers drop in, then each fact settles */}
            <dl className="relative grid grid-cols-2 sm:grid-cols-4">
              <span aria-hidden style={{ "--d": "420ms" } as CSSProperties} className="intro-x absolute inset-x-0 top-0 h-px bg-shell-border" />
              <span aria-hidden style={{ "--d": "560ms" } as CSSProperties} className="intro-x absolute inset-x-0 bottom-0 h-px bg-shell-border" />
              {c.meta.map((m, i) => (
                <div
                  key={m.label}
                  style={{ "--d": `${760 + i * 90}ms` } as CSSProperties}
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
          </div>

          {/* the five states a parcel moves through, as one journey */}
          <div style={{ "--d": "900ms" } as CSSProperties} className="intro-rise">
            <TrackingStates />
          </div>
        </div>
      </Shell>

      {/* ── body: sticky top rail + sections ─────────────────── */}
      <Shell>
        <div className="mt-[40px] sm:mt-[64px]">
          <CaseNav sections={SECTIONS} />

          <div className="mt-[48px] flex min-w-0 flex-col gap-[80px] sm:mt-[80px] sm:gap-[136px]">
            {/* ── problem ───────────────────────────────────── */}
            <section id="problem" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              {/* the heading sets the question up and it lands right under it;
                  the context follows the payoff rather than splitting the two */}
              <div className="flex flex-col gap-[20px] sm:gap-[28px]">
                <div className="flex flex-col gap-[10px] sm:gap-[14px]">
                  <Heading lead>{c.problem.heading}</Heading>
                  <p className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-accent text-balance sm:text-[56px]">
                    {c.problem.question}
                  </p>
                </div>
                <p className="max-w-[58ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">
                  {c.problem.lede}
                </p>
              </div>

              <div className="flex flex-col gap-[48px] sm:gap-[64px]">
                {/* the moment — what waiting on a parcel actually feels like, and
                    all the old page had to say about it */}
                <div className="grid gap-[22px] lg:grid-cols-2 lg:items-center lg:gap-[56px]">
                  <h3 className="font-display max-w-[16ch] text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                    {c.problem.moment.line}
                  </h3>
                  <div className="flex flex-col gap-[10px]">
                    <span className="text-[15px] text-ink-body">{c.problem.moment.lead}</span>
                    {/* the status as the old page showed it */}
                    <div className="flex w-fit items-center gap-[14px] rounded-[16px] border border-shell-border bg-white py-[14px] pr-[22px] pl-[16px] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.3)]">
                      <span className="grid size-[40px] shrink-0 place-items-center rounded-full bg-beyond-surface text-ink-body">
                        <Icon name="delay" className="size-[20px]" />
                      </span>
                      <div className="flex flex-col gap-[2px]">
                        <p className="text-[16px] font-semibold text-ink">{c.problem.moment.status}</p>
                        <p className="text-[13px] text-ink-body">{c.problem.moment.detail}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <EscalationThread {...c.problem.thread} />
                <PlatformShots
                  title={c.problem.platforms.title}
                  caption={c.problem.platforms.caption}
                />
                <EtaDrift {...c.problem.drift} />
                <KnowledgeGap {...c.problem.gap} />

                {/* the problem, stated — the line everything after answers */}
                <Band tone="blue">
                  <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                    <Heading light className="max-w-[16ch]">
                      {c.problem.statement.heading}
                    </Heading>
                    <p className="max-w-[52ch] text-[16px] leading-[1.6] text-white/85 sm:text-[18px]">
                      {c.problem.statement.body}
                    </p>
                  </div>
                  <ul className="mt-[32px] grid gap-[12px] sm:mt-[48px] md:grid-cols-3">
                    {c.problem.statement.who.map((w) => (
                      <li
                        key={w.title}
                        className="flex flex-col gap-[6px] rounded-[16px] bg-white/[0.1] p-[18px] backdrop-blur-sm sm:p-[22px]"
                      >
                        <h3 className="font-display text-[17px] leading-[1.2] font-bold text-white sm:text-[20px]">
                          {w.title}
                        </h3>
                        <p className="text-[15px] leading-[1.5] text-white/85">{w.body}</p>
                      </li>
                    ))}
                  </ul>
                </Band>
              </div>
            </section>

            {/* ── goals ─────────────────────────────────────── */}
            <section id="goals" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              <Heading>{c.goals.heading}</Heading>

              <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                {/* business — the same ticket again and again, shapes cropped by the card */}
                <div className="relative overflow-hidden rounded-[var(--radius-tile)] bg-beyond-surface">
                  <TicketShapes className="absolute top-0 right-0 h-full w-[44%] max-sm:hidden" />
                  <div className="relative flex flex-col gap-[28px] p-[22px] sm:w-[58%] sm:p-[40px] lg:p-[56px]">
                    <div aria-hidden className="flex flex-col items-start">
                      {[
                        "ml-[28px] -rotate-[3deg] opacity-40",
                        "ml-[14px] rotate-[2deg] opacity-70",
                        "relative border-ink font-semibold text-ink shadow-[0_14px_30px_-16px_rgba(0,0,0,0.35)]",
                      ].map((cls, i) => (
                        <span
                          key={i}
                          className={`-mb-[12px] flex items-center gap-[9px] rounded-[12px] border border-experience-border bg-white px-[14px] py-[10px] text-[13px] text-ink-body last:mb-0 sm:text-[15px] ${cls}`}
                        >
                          <span className="size-[6px] rounded-full bg-accent" />
                          {c.problem.question}
                        </span>
                      ))}
                    </div>
                    <div className="flex flex-col gap-[10px]">
                      <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                        {c.goals.business.title}
                      </h3>
                      <p className="max-w-[40ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">
                        {c.goals.business.body}
                      </p>
                    </div>
                  </div>
                  {/* phones: the shapes as a cropped strip under the copy */}
                  <TicketShapes className="block h-[120px] w-full sm:hidden" />
                </div>

                {/* human — the copy on the left, a phone breaking out of the card on the right */}
                <div className="relative mt-[8px] rounded-[var(--radius-tile)] bg-accent-soft lg:my-[40px]">
                  <div aria-hidden className="absolute inset-0 overflow-hidden rounded-[inherit]">
                    <TrustShapes />
                  </div>
                  <div className="relative grid items-center gap-[28px] p-[22px] pb-0 sm:p-[40px] sm:pb-0 lg:grid-cols-[1fr_auto] lg:gap-[40px] lg:p-[56px] lg:pr-[72px]">
                    <div className="flex flex-col gap-[22px]">
                      <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                        {c.goals.human.title}
                      </h3>
                      <div className="flex flex-col gap-[6px]">
                        <p className="text-[15px] text-ink-body sm:text-[16px]">{c.goals.human.lead}</p>
                        <ul className="flex flex-col">
                          {c.goals.human.things.map((t) => (
                            <li
                              key={t}
                              className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-accent sm:text-[28px]"
                            >
                              {t}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <p className="max-w-[44ch] text-[15px] leading-[1.6] font-medium text-ink sm:text-[16px]">
                        {c.goals.human.close}
                      </p>
                    </div>
                    {/* the phone runs past the card's top and bottom; its tracking card lifts off */}
                    <div className="mx-auto -mb-[36px] w-[190px] sm:w-[210px] lg:-my-[96px] lg:mr-0 lg:w-[230px]">
                      <PopScreens
                        aspect={9 / 19.5}
                        stageWidth={230}
                        screens={[
                          {
                            src: "/assets/work/tracking/03-on-the-way.png",
                            ...DIMS["/assets/work/tracking/03-on-the-way.png"],
                            alt: "On the way: delivery 28 Oct, 2 days left",
                            x: 0, y: 0, width: 100, rot: 3,
                            pieces: [{ box: [54, 927, 1037, 1661], r: 30, to: { x: -34, y: 4, s: 1.04, rot: -2, z: 60 } }],
                          },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* ── research ──────────────────────────────────── */}
            <section id="research" className="scroll-mt-[96px]">
              <Band tone="black">
                <Heading light className="max-w-[18ch]">
                  {r.heading}
                </Heading>

                <div className="mt-[36px] flex flex-col sm:mt-[56px]">
                  {/* alter ego — as the dialogue it was */}
                  <div className="grid gap-[22px] border-t border-white/12 py-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:py-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      {r.alterEgo.title}
                    </h3>
                    <div className="flex flex-col gap-[22px]">
                      <div className="flex flex-col gap-[14px]">
                        {r.alterEgo.dialogue.map((x) => (
                          <div key={x.q} className="flex flex-col gap-[14px]">
                            <div className="flex flex-col items-start gap-[6px]">
                              <span className="font-mono text-[12px] text-white/60">Alter ego</span>
                              <p className="max-w-[44ch] rounded-[18px] rounded-tl-[4px] bg-white/[0.09] px-[16px] py-[12px] text-[15px] leading-[1.5] text-white sm:text-[16px]">
                                {x.q}
                              </p>
                            </div>
                            <div className="flex flex-col items-end gap-[6px]">
                              <span className="font-mono text-[12px] text-white/60">Me</span>
                              <p className="max-w-[44ch] rounded-[18px] rounded-tr-[4px] bg-accent-lime px-[16px] py-[12px] text-[15px] leading-[1.5] font-medium text-ink sm:text-[16px]">
                                {x.a}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                      <Verdict>{r.alterEgo.verdict}</Verdict>
                    </div>
                  </div>

                  {/* customer service — the failure modes, as the tickets they were */}
                  <div className="grid gap-[22px] border-t border-white/12 py-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:py-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      {r.support.title}
                    </h3>
                    <div className="flex flex-col gap-[20px]">
                      <p className="max-w-[56ch] text-[15px] leading-[1.6] text-white/80 sm:text-[16px]">
                        {r.support.body}
                      </p>
                      <ul className="flex flex-wrap gap-[10px]">
                        {r.support.tickets.map((t) => {
                          const theQuestion = t === c.problem.question;
                          return (
                            <li
                              key={t}
                              className={`flex items-center gap-[10px] rounded-[12px] border px-[14px] py-[10px] text-[13px] sm:text-[15px] ${
                                theQuestion
                                  ? "border-accent-lime bg-accent-lime/10 font-semibold text-accent-lime"
                                  : "border-white/15 text-white"
                              }`}
                            >
                              <span
                                aria-hidden
                                className={`size-[6px] rounded-full ${theQuestion ? "bg-accent-lime" : "bg-white/50"}`}
                              />
                              {t}
                            </li>
                          );
                        })}
                      </ul>
                      <Verdict>{r.support.verdict}</Verdict>
                    </div>
                  </div>

                  {/* customers — seven conversations, five of them quiet */}
                  <div className="grid gap-[22px] border-t border-white/12 pt-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:pt-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      {r.customers.title}
                    </h3>
                    <div className="flex flex-col gap-[22px]">
                      <div className="flex flex-col gap-[14px]">
                        <ol className="flex flex-wrap gap-[8px]" aria-label="Seven customer conversations">
                          {Array.from({ length: r.customers.total }).map((_, i) => {
                            const quiet = i < r.customers.quiet;
                            return (
                              <li
                                key={i}
                                className={`font-mono grid size-[36px] place-items-center rounded-full text-[12px] sm:size-[40px] sm:text-[13px] ${
                                  quiet ? "bg-white/10 text-white/60" : "bg-accent-lime font-semibold text-ink"
                                }`}
                              >
                                {i + 1}
                              </li>
                            );
                          })}
                        </ol>
                        <p className="text-[15px] leading-[1.5] text-white/80 sm:text-[16px]">
                          The first five: &ldquo;{r.customers.quietQuote.text}&rdquo;{" "}
                          <span className="font-semibold text-accent-lime">{r.customers.quietQuote.aside}</span>
                        </p>
                      </div>

                      <div className="grid gap-[12px] sm:grid-cols-2">
                        {r.customers.quotes.map((q) => (
                          <blockquote
                            key={q.who}
                            className="flex flex-col justify-between gap-[14px] rounded-[16px] bg-white/[0.07] p-[18px] sm:p-[22px]"
                          >
                            <p className="font-display text-[18px] leading-[1.35] font-semibold text-white sm:text-[18px]">
                              &ldquo;{q.text}&rdquo;
                            </p>
                            <footer className="font-mono text-[12px] text-accent-lime">{q.who}</footer>
                          </blockquote>
                        ))}
                      </div>
                      <Verdict>{r.customers.verdict}</Verdict>
                    </div>
                  </div>
                </div>
              </Band>
            </section>

            {/* ── the turn ──────────────────────────────────── */}
            <section id="turn" className="flex scroll-mt-[96px] flex-col gap-[32px] sm:gap-[48px]">
              <Heading>{c.turn.heading}</Heading>

              <div className="flex flex-col gap-[20px] sm:flex-row sm:gap-[56px]">
                {c.turn.benchmarks.map((b) => (
                  <div key={b.label} className="flex flex-col gap-[10px]">
                    <p className="text-[13px] text-ink-body">{b.label}</p>
                    <ul className="flex flex-wrap gap-[8px]">
                      {b.names.map((n) => (
                        <li
                          key={n}
                          className="rounded-full border border-chip-idle-border bg-chip-idle px-[14px] py-[7px] text-[13px] font-medium text-ink sm:text-[13px]"
                        >
                          {n}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              <StoryTrack beats={c.turn.beats} />

              <Band tone="blue" className="mt-[8px]">
                <div className="grid gap-[24px] lg:grid-cols-[auto_1fr] lg:items-center lg:gap-[64px]">
                  <h3 className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-white sm:text-[56px]">
                    <span className="text-accent-lime">{c.execution.figure}</span> {c.execution.unit}
                  </h3>
                  <div className="flex flex-col gap-[20px]">
                    <p className="max-w-[56ch] text-[16px] leading-[1.6] text-white sm:text-[18px]">
                      {c.execution.body}
                    </p>
                    <ul className="flex flex-wrap gap-[10px]">
                      {c.execution.who.map((w) => (
                        <li
                          key={w}
                          className="rounded-full border border-white/30 px-[15px] py-[8px] text-[13px] font-medium text-white sm:text-[13px]"
                        >
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Band>
            </section>

            {/* ── anatomy ───────────────────────────────────── */}
            <section id="anatomy" className="flex scroll-mt-[96px] flex-col gap-[48px] sm:gap-[88px]">
              <Heading>{c.anatomy.heading}</Heading>

              {/* the map — a phone-width fragment, its three behaviours beside it */}
              <MapViews
                title={c.anatomy.map.title}
                body={c.anatomy.map.body}
                image={c.anatomy.map.image}
                alt={c.anatomy.map.alt}
                points={c.anatomy.map.points}
                icons={MAP_ICONS}
                ratio="1092 / 900"
              />

              {/* the tracking card — isolated, pinned */}
              <div className="flex flex-col gap-[28px]">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                    {c.anatomy.card.title}
                  </h3>
                  <p className="text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">{c.anatomy.card.body}</p>
                </div>
                <AnnotatedCard
                  src={c.anatomy.card.image}
                  alt={c.anatomy.card.alt}
                  width={984}
                  height={735}
                  annotations={c.anatomy.card.annotations}
                />
              </div>

              {/* the timeline — a tall fragment beside its notes */}
              <div className="flex flex-col gap-[28px] lg:flex-row lg:items-center lg:gap-[72px]">
                <div className="mx-auto w-full max-w-[300px] shrink-0 lg:mx-0">
                  <Piece src={c.anatomy.timeline.image} alt={c.anatomy.timeline.alt} />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[24px]">
                  <div className="flex flex-col gap-[8px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                      {c.anatomy.timeline.title}
                    </h3>
                    <p className="text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">
                      {c.anatomy.timeline.body}
                    </p>
                  </div>
                  <ul className="flex flex-col divide-y divide-shell-border border-y border-shell-border">
                    {c.anatomy.timeline.points.map((pt) => (
                      <li key={pt.title} className="flex flex-col gap-[6px] py-[18px] sm:flex-row sm:gap-[28px]">
                        <p className="shrink-0 text-[16px] font-bold text-ink sm:w-[190px] sm:text-[16px]">
                          {pt.title}
                        </p>
                        <p className="text-[13px] leading-[1.55] text-ink-body sm:text-[15px]">{pt.body}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* the whole thing, assembled */}
              <div className="rounded-[var(--radius-card)] bg-beyond-surface p-[24px] sm:p-[56px]">
                <div className="flex flex-col items-center gap-[32px] lg:flex-row lg:gap-[72px]">
                  <div className="order-2 flex flex-1 flex-col gap-[16px] lg:order-1">
                    <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                      {c.anatomy.whole.title}
                    </h3>
                    <p className="max-w-[44ch] text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">
                      {c.anatomy.whole.body}
                    </p>
                    <ul className="mt-[6px] flex flex-wrap gap-[8px]">
                      {[c.anatomy.map.title, c.anatomy.card.title, c.anatomy.timeline.title].map((x) => (
                        <li
                          key={x}
                          className="rounded-full border border-chip-idle-border bg-white px-[14px] py-[7px] text-[13px] font-medium text-ink"
                        >
                          {x}
                        </li>
                      ))}
                    </ul>
                  </div>
                  {/* the map and the card, lifting back off the screen they make up */}
                  <div className="order-1 w-full max-w-[420px] shrink-0 lg:order-2">
                    <PopScreens
                      aspect={0.84}
                      stageWidth={420}
                      screens={[
                        {
                          src: c.anatomy.whole.image,
                          ...DIMS[c.anatomy.whole.image],
                          alt: c.anatomy.whole.alt,
                          crop: 2640,
                          x: 28, y: 3, width: 44, rot: 0,
                          pieces: [
                            { box: [0, 120, 1092, 840], r: 44, to: { x: 16, y: -5, s: 1.02, rot: 1.5 } },
                            { box: [54, 927, 1037, 1661], r: 30, to: { x: -22, y: 2, s: 1.03, rot: -1.5, z: 60 } },
                          ],
                        },
                      ]}
                    />
                  </div>
                </div>
              </div>
            </section>

            {/* ── the flow ──────────────────────────────────── */}
            <section id="flow" className="scroll-mt-[96px]">
              <Band tone="blue">
                <div className="flex flex-col gap-[12px] sm:gap-[16px]">
                  <Heading light>{c.flow.heading}</Heading>
                  <p className="max-w-[54ch] text-[15px] leading-[1.6] text-white/80 sm:text-[18px]">
                    {c.flow.intro}
                  </p>
                </div>

                <div className="mt-[32px] sm:mt-[48px]">
                  <JourneyRail screens={c.flow.screens} dims={DIMS} />
                </div>

                <div className="mt-[40px] grid gap-[24px] border-t border-white/20 pt-[32px] sm:mt-[56px] sm:pt-[44px] lg:grid-cols-[1fr_auto] lg:items-center lg:gap-[56px]">
                  <div className="flex flex-col gap-[10px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      {c.flow.journeys.title}
                    </h3>
                    <p className="max-w-[42ch] text-[15px] leading-[1.6] text-white/80 sm:text-[16px]">
                      {c.flow.journeys.body}
                    </p>
                  </div>
                  <div className="flex gap-[14px] sm:gap-[18px]">
                    {c.flow.journeys.screens.map((s) => (
                      <figure key={s.src} className="flex w-[140px] flex-col gap-[10px] sm:w-[170px]">
                        <div className="aspect-[9/19.5] overflow-hidden rounded-[16px] bg-white shadow-[0_22px_44px_-22px_rgba(0,0,0,0.55)]">
                          <Image
                            src={s.src}
                            alt={`B2C — ${s.state}`}
                            width={DIMS[s.src].w}
                            height={DIMS[s.src].h}
                            sizes="170px"
                            className="block size-full object-cover object-top"
                          />
                        </div>
                        <figcaption className="flex flex-col gap-[2px]">
                          <span className="font-mono text-[12px] text-white/70">B2C</span>
                          <span className="text-[13px] font-semibold text-white sm:text-[13px]">{s.state}</span>
                        </figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              </Band>
            </section>

            {/* ── edge cases ────────────────────────────────── */}
            <section id="edge" className="scroll-mt-[96px]">
              <div className="flex flex-col gap-[32px] lg:flex-row lg:items-center lg:gap-[72px]">
                {/* the delay screen, its alert and the rain chip lifting off */}
                <div className="mx-auto w-full max-w-[440px] shrink-0 lg:mx-0">
                  <PopScreens
                    aspect={0.82}
                    stageWidth={440}
                    panel={{ className: "rounded-[var(--radius-tile)] bg-[linear-gradient(180deg,#f3f4fe_0%,#e9ecfc_100%)] ring-1 ring-inset ring-[#e1e5fb]", top: 12, bottom: 6 }}
                    screens={[
                      {
                        src: c.edge.image,
                        ...DIMS[c.edge.image],
                        alt: c.edge.alt,
                        crop: 3100,
                        x: 29, y: 2, width: 42, rot: 0,
                        pieces: [
                          { box: [6, 262, 1086, 468], r: 30, to: { x: -14, y: -4, s: 1.03, rot: -1.5, z: 60 } },
                          { box: [308, 807, 801, 893], r: 43, to: { x: 20, y: 2, s: 1.15, rot: 1.5, z: 50 } },
                        ],
                      },
                    ]}
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-[24px]">
                  <div className="flex flex-col gap-[14px]">
                    <Heading>{c.edge.heading}</Heading>
                    <p className="max-w-[52ch] text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">
                      {c.edge.body}
                    </p>
                  </div>
                  <ul className="grid grid-cols-2 gap-[10px] sm:grid-cols-4">
                    {c.edge.cases.map((cs) => (
                      <li
                        key={cs.id}
                        className="flex flex-col gap-[16px] rounded-[16px] bg-beyond-surface p-[16px]"
                      >
                        <Icon name={cs.id as IconName} className="size-[22px] text-accent" />
                        <span className="text-[13px] leading-[1.25] font-semibold text-ink sm:text-[15px]">
                          {cs.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* ── impact — the question from the top, answered ──── */}
            <section id="impact" className="scroll-mt-[96px]">
              <Band tone="blue">
                <div className="grid gap-[40px] lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-[72px]">
                  <div className="flex flex-col gap-[20px]">
                    <h2 className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-balance text-white sm:text-[56px]">
                      {c.impact.question}
                    </h2>
                    <p className="flex max-w-[40ch] items-start gap-[12px] text-[16px] leading-[1.5] text-white/80 sm:text-[18px]">
                      <span className="mt-[2px] grid size-[24px] shrink-0 place-items-center rounded-full bg-accent-lime text-ink sm:mt-[4px]">
                        <Icon name="check" className="size-[14px]" />
                      </span>
                      <span>
                        {c.impact.lead}{" "}
                        <span className="font-semibold text-white">{c.impact.answer}</span>
                      </span>
                    </p>
                  </div>
                  <TicketBars stat={c.impact.stat} label={c.impact.statLabel} />
                </div>
              </Band>
            </section>

            <MoreWork exclude={c.slug} />
          </div>
        </div>
      </Shell>
    </main>
  );
}
