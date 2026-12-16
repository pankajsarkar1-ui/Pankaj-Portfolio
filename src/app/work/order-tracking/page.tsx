import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CaseNav, type CaseSection } from "@/components/CaseNav";
import { MoreWork } from "@/components/MoreWork";
import { Icon, type IconName } from "@/components/case/CaseIcons";
import { Band, CaseHeroNav, FactStrip, Heading, Shell } from "@/components/case/CasePrimitives";
import { EscalationThread } from "@/components/case/EscalationThread";
import { EtaDrift } from "@/components/case/EtaDrift";
import { ParcelArt, TicketsArt } from "@/components/case/GoalArt";
import { JourneyRail } from "@/components/case/JourneyRail";
import { KnowledgeGap } from "@/components/case/KnowledgeGap";
import { PlatformShots } from "@/components/case/PlatformShots";
import { ScenePlaceholder, ShotPlaceholder, Tbd } from "@/components/case/Placeholders";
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
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "goals", label: "Goals" },
  { id: "research", label: "Research" },
  { id: "insights", label: "Insights" },
  { id: "turn", label: "Directions" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
  { id: "learnings", label: "Learnings" },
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
};

function Verdict({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-start gap-[10px] text-[16px] leading-[1.4] font-semibold text-accent-lime sm:text-[18px]">
      <Icon name="arrow" className="mt-[2px] size-[18px] sm:mt-[3px]" />
      {children}
    </p>
  );
}

/** A part's number, in the accent circle the screen's outlines use. */
function PartNumber({ n }: { n: number }) {
  return (
    <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-accent text-[13px] font-bold text-white">
      {n}
    </span>
  );
}

/** The assembled screen, with the map, card and timeline outlined and numbered. */
function ExplodedScreen() {
  const s = c.anatomy.screen;
  const shown = 70; // percent of the screen's height kept in the frame
  return (
    <figure className="relative mx-auto w-full max-w-[264px]">
      <div
        className="relative overflow-hidden rounded-[30px] border-[6px] border-ink bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]"
        style={{ aspectRatio: `${s.w} / ${(s.h * shown) / 100}` }}
      >
        <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="264px" className="absolute top-0 left-0 block h-auto w-full" />
        <span aria-hidden className="absolute inset-x-0 bottom-0 h-[18%] bg-gradient-to-t from-white to-transparent" />
      </div>
      {c.anatomy.parts.map((pt, i) => {
        const [a, b] = s.bands[pt.id as keyof typeof s.bands];
        return (
          <span
            key={pt.id}
            aria-hidden
            className="pointer-events-none absolute inset-x-[5px] rounded-[14px] border-2 border-accent bg-accent/[0.06]"
            style={{ top: `${(a / shown) * 100}%`, height: `${((b - a) / shown) * 100}%` }}
          >
            <span className="absolute top-1/2 -right-[16px] -translate-y-1/2">
              <PartNumber n={i + 1} />
            </span>
          </span>
        );
      })}
    </figure>
  );
}

/** A part's real states from the component library, captioned; a swipe row on phones. */
function States({
  items,
  cols,
  rounded = false,
}: {
  items: readonly { src: string; w: number; h: number; label: string }[];
  cols: 2 | 3;
  rounded?: boolean;
}) {
  return (
    <ul
      className={`-mx-[18px] flex snap-x snap-mandatory gap-[14px] overflow-x-auto px-[18px] pb-[4px] [scrollbar-width:none] sm:mx-0 sm:grid sm:items-start sm:gap-[20px] sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden ${
        cols === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2"
      }`}
    >
      {items.map((st) => (
        <li key={st.src} className="flex w-[72%] shrink-0 snap-start flex-col gap-[10px] sm:w-auto">
          <Image
            src={st.src}
            alt={st.label}
            width={st.w}
            height={st.h}
            sizes="(min-width: 1024px) 360px, 72vw"
            className={`block h-auto w-full ${
              rounded ? "overflow-hidden rounded-[16px] shadow-[0_14px_36px_-22px_rgba(0,0,0,0.35)]" : ""
            }`}
          />
          <span className="flex items-center gap-[8px] text-[13px] font-medium text-ink-body">
            <span className="size-[6px] rounded-full bg-accent" />
            {st.label}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** The principles a part of the design answers, as chips: P1, P2… from Insights. */
function Answers({ ids, light = false }: { ids: readonly number[]; light?: boolean }) {
  return (
    <ul className="flex flex-wrap gap-[6px]" aria-label="Principles this answers">
      {ids.map((id) => {
        const p = c.insights.items.find((x) => x.id === id);
        if (!p) return null;
        return (
          <li
            key={id}
            className={`inline-flex items-center gap-[6px] rounded-full py-[4px] pr-[10px] pl-[4px] text-[12px] font-medium ${
              light ? "bg-white/15 text-white" : "bg-accent-soft text-accent-ink"
            }`}
          >
            <span
              className={`grid h-[18px] min-w-[22px] place-items-center rounded-full px-[4px] text-[10px] font-bold ${
                light ? "bg-accent-lime text-ink" : "bg-accent text-white"
              }`}
            >
              P{id}
            </span>
            {p.principle}
          </li>
        );
      })}
    </ul>
  );
}

/** The problem moment's tracking screen: a status, and the two answers it left blank. */
function BlankAnswers({
  status,
  detail,
  blanks,
  caption,
}: {
  status: string;
  detail: string;
  blanks: readonly { label: string; ask: string }[];
  caption: string;
}) {
  return (
    <figure className="flex w-full max-w-[340px] flex-col gap-[12px] max-lg:mx-auto">
      <div className="flex flex-col gap-[14px] rounded-[20px] bg-white p-[18px] shadow-[0_24px_48px_-20px_rgba(0,0,0,0.35)] sm:p-[20px]">
        <div className="flex items-center gap-[12px]">
          <span className="grid size-[36px] shrink-0 place-items-center rounded-full bg-accent-soft text-accent">
            <Icon name="parcel" className="size-[18px]" />
          </span>
          <span className="flex flex-col">
            <span className="text-[15px] leading-[1.25] font-bold text-ink">{status}</span>
            <span className="text-[12px] leading-[1.4] text-ink-body">{detail}</span>
          </span>
        </div>
        <dl className="flex flex-col gap-[8px] border-t border-shell-border pt-[14px]">
          {blanks.map((b) => (
            <div key={b.label} className="flex items-center justify-between gap-[12px] rounded-[12px] bg-beyond-surface px-[12px] py-[10px]">
              <dt className="text-[13px] text-ink-body">{b.label}</dt>
              <dd className="flex items-center gap-[8px]">
                <span aria-hidden className="h-[10px] w-[56px] rounded-full border border-dashed border-ink/25" />
                <span className="rounded-full bg-[#ffe4df] px-[8px] py-[2px] text-[12px] font-bold text-[#c2321f]">
                  {b.ask}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="text-[13px] leading-[1.4] text-white/75 max-lg:text-center">{caption}</figcaption>
    </figure>
  );
}

/** One root cause: a numbered eyebrow over the evidence for it. */
function Cause({ n, label, children }: { n: number; label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-[14px]">
      <p className="font-mono text-[12px] tracking-[0.04em] text-accent uppercase">
        Root cause {n} · {label}
      </p>
      {children}
    </div>
  );
}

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
            <FactStrip meta={c.meta} />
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
            {/* ── overview: the case in three lines ────────────── */}
            <section id="overview" className="flex scroll-mt-[96px] flex-col gap-[20px] sm:gap-[24px]">
              <ol className="grid gap-[12px] lg:grid-cols-3">
                {c.overview.items.map((it, i) => {
                  const outcome = i === c.overview.items.length - 1;
                  return (
                    <li
                      key={it.label}
                      className={`flex flex-col gap-[12px] rounded-[var(--radius-tile)] p-[22px] sm:p-[28px] ${
                        outcome ? "bg-accent text-white" : "bg-beyond-surface text-ink"
                      }`}
                    >
                      <span className={`font-mono text-[12px] tracking-[0.04em] uppercase ${outcome ? "text-accent-lime" : "text-accent"}`}>
                        0{i + 1} · {it.label}
                      </span>
                      <p className={`text-[16px] leading-[1.55] ${outcome ? "text-white" : "text-ink"}`}>{it.body}</p>
                    </li>
                  );
                })}
              </ol>
              <p className="max-w-[72ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">
                <span className="font-semibold text-ink">My role. </span>
                {c.overview.role}
              </p>
            </section>

            {/* ── problem ───────────────────────────────────── */}
            <section id="problem" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              {/* the heading sets the question up and it lands right under it */}
              <div className="flex flex-col gap-[20px] sm:gap-[28px]">
                <div className="flex flex-col gap-[10px] sm:gap-[14px]">
                  <Heading>{c.problem.heading}</Heading>
                  <p className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-accent text-balance sm:text-[56px]">
                    {c.problem.question}
                  </p>
                </div>
                <p className="max-w-[58ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">
                  {c.problem.lede}
                </p>
              </div>

              <div className="flex flex-col gap-[48px] sm:gap-[72px]">
                {/* the symptom: one parcel, and the thread it set off */}
                <EscalationThread
                  scene={
                    <ScenePlaceholder
                      motif="gift"
                      label="A festive gift, stuck at a hub 50 km from home"
                      className="aspect-[16/10] w-full max-w-[520px]"
                    />
                  }
                  moment={c.problem.moment}
                  {...c.problem.thread}
                />

                {/* the causes: why the page went quiet, each with its evidence */}
                <div className="flex flex-col gap-[40px] sm:gap-[56px]">
                  <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                      {c.problem.causes.title}
                    </h3>
                    <ol className="grid gap-[10px] sm:grid-cols-3">
                      {[c.problem.causes.gap, c.problem.causes.drift, c.problem.causes.platforms].map((t, i) => (
                        <li key={t} className="flex items-center gap-[12px] rounded-[14px] border border-shell-border p-[14px] sm:p-[16px]">
                          <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-accent text-[13px] font-bold text-white">
                            {i + 1}
                          </span>
                          <span className="text-[15px] leading-[1.3] font-semibold text-ink">{t}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                  <Cause n={1} label={c.problem.causes.gap}>
                    <KnowledgeGap {...c.problem.gap} />
                  </Cause>
                  <Cause n={2} label={c.problem.causes.drift}>
                    <EtaDrift {...c.problem.drift} />
                  </Cause>
                  <Cause n={3} label={c.problem.causes.platforms}>
                    <PlatformShots title={c.problem.platforms.title} caption={c.problem.platforms.caption} />
                  </Cause>
                </div>

                {/* the problem, stated, and the question everything after answers */}
                <Band tone="blue" roomy>
                  <div className="relative grid gap-[40px] lg:grid-cols-[minmax(0,1fr)_minmax(0,340px)] lg:items-center lg:gap-[72px]">
                    <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                      <span className="font-mono text-[12px] tracking-[0.04em] text-accent-lime uppercase">
                        {c.problem.statement.label}
                      </span>
                      <Heading light className="max-w-[22ch]">
                        {c.problem.statement.heading.split(/\b(when|why)\b/).map((part, i) =>
                          i % 2 ? (
                            <span key={i} className="text-accent-lime">
                              {part}
                            </span>
                          ) : (
                            part
                          ),
                        )}
                      </Heading>
                      <p className="max-w-[52ch] text-[16px] leading-[1.6] text-white/85 sm:text-[18px]">
                        {c.problem.statement.body}
                      </p>
                    </div>
                    <BlankAnswers {...c.problem.statement.screen} />
                  </div>

                  {/* who it hurts, as the chain it sets off */}
                  <div className="relative mt-[48px] flex flex-col gap-[16px] sm:mt-[64px]">
                    <span className="font-mono text-[12px] tracking-[0.04em] text-accent-lime uppercase">
                      {c.problem.statement.whoLabel}
                    </span>
                    <ol className="grid gap-[8px] md:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)_auto_minmax(0,1fr)] md:items-stretch md:gap-[10px]">
                      {c.problem.statement.who.map((w, i) => (
                        <Fragment key={w.title}>
                          <li className="flex flex-col gap-[8px] rounded-[16px] bg-white/[0.1] p-[18px] backdrop-blur-sm sm:p-[22px]">
                            <span className="grid size-[26px] place-items-center rounded-full bg-white text-[12px] font-bold text-accent">
                              {i + 1}
                            </span>
                            <h3 className="font-display text-[17px] leading-[1.2] font-bold text-white sm:text-[20px]">
                              {w.title}
                            </h3>
                            <p className="text-[15px] leading-[1.5] text-white/85">{w.body}</p>
                          </li>
                          {w.then && (
                            <li
                              aria-label={`then ${w.then}`}
                              className="flex items-center gap-[8px] px-[18px] md:flex-col md:justify-center md:px-0"
                            >
                              <span className="grid size-[28px] shrink-0 place-items-center rounded-full bg-accent-lime text-ink">
                                <Icon name="arrow" className="size-[14px] rotate-90 md:rotate-0" />
                              </span>
                              <span className="font-mono text-[11px] tracking-[0.04em] whitespace-nowrap text-white/75 uppercase md:max-w-[9ch] md:text-center md:whitespace-normal">
                                {w.then}
                              </span>
                            </li>
                          )}
                        </Fragment>
                      ))}
                    </ol>
                  </div>

                  {/* the payoff: the question everything after answers */}
                  <div className="relative mt-[48px] flex flex-col gap-[14px] rounded-[24px] bg-accent-lime p-[24px] text-ink sm:mt-[64px] sm:p-[40px]">
                    <span className="font-mono text-[12px] tracking-[0.04em] uppercase">
                      {c.problem.statement.hmwLabel}
                    </span>
                    <p className="font-display max-w-[30ch] text-[26px] leading-[1.08] font-bold tracking-[-0.025em] text-balance sm:text-[40px]">
                      {c.problem.statement.hmw}
                    </p>
                  </div>
                </Band>
              </div>
            </section>

            {/* ── goals ─────────────────────────────────────── */}
            <section id="goals" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              <Heading>{c.goals.heading}</Heading>

              <ul className="grid gap-[16px] sm:gap-[20px] lg:grid-cols-2">
                {[
                  { n: 1, g: c.goals.business, tone: "bg-beyond-surface", art: <TicketsArt bg="#f6f6f6" /> },
                  { n: 2, g: c.goals.human, tone: "bg-accent-soft", art: <ParcelArt things={c.goals.human.things} /> },
                ].map(({ n, g, tone, art }) => (
                  <li key={n} className={`flex flex-col overflow-hidden rounded-[var(--radius-tile)] ${tone}`}>
                    <div className="px-[14px] pt-[22px] sm:px-[28px] sm:pt-[32px]">{art}</div>
                    <div className="flex flex-col gap-[10px] p-[22px] pt-[18px] sm:p-[40px] sm:pt-[24px]">
                      <span className="font-mono text-[12px] tracking-[0.04em] text-accent uppercase">
                        Goal {n} · {g.label}
                      </span>
                      <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{g.title}</h3>
                      <p className="max-w-[46ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">{g.body}</p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* what success means, set before the design; the values come in Impact */}
              <div className="flex flex-col gap-[16px] sm:gap-[20px]">
                <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                  {c.goals.metrics.title}
                </h3>
                <ul className="grid gap-[12px] md:grid-cols-3">
                  {c.goals.metrics.items.map((m) => (
                    <li key={m.name} className="flex flex-col gap-[10px] rounded-[16px] border border-shell-border p-[20px] sm:p-[24px]">
                      <span className="w-fit rounded-full bg-accent-soft px-[10px] py-[3px] font-mono text-[11px] tracking-[0.04em] text-accent uppercase">
                        {m.kind}
                      </span>
                      <p className="font-display text-[17px] leading-[1.2] font-bold text-ink sm:text-[20px]">{m.name}</p>
                      <p className="text-[15px] leading-[1.55] text-ink-body">{m.why}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* ── research ──────────────────────────────────── */}
            <section id="research" className="scroll-mt-[96px]">
              <Band tone="black">
                <div className="flex flex-col gap-[14px] sm:gap-[18px]">
                  <Heading light className="max-w-[18ch]">
                    {r.heading}
                  </Heading>
                  <p className="max-w-[58ch] text-[16px] leading-[1.6] text-white/80 sm:text-[18px]">{r.intro}</p>
                </div>

                {/* the research at a glance */}
                <ul className="mt-[32px] grid grid-cols-2 gap-[10px] sm:mt-[44px] lg:grid-cols-4">
                  {r.plan.map((x) => (
                    <li key={x.label} className="flex flex-col gap-[8px] rounded-[16px] bg-white/[0.07] p-[18px] sm:p-[22px]">
                      <span className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-accent-lime sm:text-[40px]">
                        {x.figure}
                      </span>
                      <span className="text-[14px] leading-[1.45] text-white/80 sm:text-[15px]">{x.label}</span>
                    </li>
                  ))}
                </ul>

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
                              <span className="font-mono text-[12px] text-white/60">Devil&rsquo;s advocate</span>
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
                        {r.customers.quotes.map((q, i) => (
                          <blockquote
                            key={q.who}
                            className="flex flex-col gap-[14px] rounded-[16px] bg-white/[0.07] p-[12px] pb-[18px] sm:p-[14px] sm:pb-[22px]"
                          >
                            <ScenePlaceholder
                              tone="dark"
                              motif={i === 0 ? "clock" : "phone"}
                              label={i === 0 ? "Waiting out a 2–3 hour window" : "Checking a high-value order all day"}
                              className="aspect-[16/9] w-full"
                            />
                            <p className="px-[6px] font-display text-[18px] leading-[1.35] font-semibold text-white sm:px-[8px]">
                              &ldquo;{q.text}&rdquo;
                            </p>
                            <footer className="px-[6px] font-mono text-[12px] text-accent-lime sm:px-[8px]">{q.who}</footer>
                          </blockquote>
                        ))}
                      </div>
                      <Verdict>{r.customers.verdict}</Verdict>
                    </div>
                  </div>
                </div>
              </Band>
            </section>

            {/* ── insights: research, distilled into principles ─── */}
            <section id="insights" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              <div className="flex flex-col gap-[14px] sm:gap-[18px]">
                <Heading>{c.insights.heading}</Heading>
                <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.insights.intro}</p>
              </div>
              <ol className="grid gap-[12px] md:grid-cols-2">
                {c.insights.items.map((it) => (
                  <li
                    key={it.id}
                    className="flex flex-col justify-between gap-[24px] rounded-[var(--radius-tile)] bg-beyond-surface p-[22px] sm:p-[32px]"
                  >
                    <div className="flex flex-col gap-[12px]">
                      <span className="font-mono text-[12px] tracking-[0.04em] text-ink-body uppercase">Insight {it.id}</span>
                      <p className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{it.insight}</p>
                      <p className="text-[15px] leading-[1.55] text-ink-body">{it.evidence}</p>
                    </div>
                    <div className="flex items-center gap-[12px] rounded-[14px] bg-white p-[12px] ring-1 ring-shell-border sm:p-[14px]">
                      <span className="grid size-[34px] shrink-0 place-items-center rounded-full bg-accent text-[13px] font-bold text-white">
                        P{it.id}
                      </span>
                      <span className="flex flex-col">
                        <span className="font-mono text-[11px] tracking-[0.04em] text-accent uppercase">Principle</span>
                        <span className="text-[15px] leading-[1.3] font-semibold text-ink">{it.principle}</span>
                      </span>
                    </div>
                  </li>
                ))}
              </ol>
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

              {/* the three directions, each with its trade-off; C is what shipped */}
              <div className="flex flex-col gap-[20px] sm:gap-[28px]">
                <div className="flex flex-col gap-[8px]">
                  <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
                    {c.turn.directions.title}
                  </h3>
                  <p className="max-w-[56ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">{c.turn.directions.body}</p>
                </div>
                <ul className="grid gap-[12px] md:grid-cols-3">
                  {c.turn.directions.items.map((d, i) => {
                    const chosen = i === c.turn.directions.items.length - 1;
                    return (
                      <li
                        key={d.name}
                        className={`flex flex-col gap-[18px] rounded-[var(--radius-tile)] p-[18px] sm:p-[22px] ${
                          chosen ? "bg-accent-soft ring-2 ring-accent" : "bg-beyond-surface"
                        }`}
                      >
                        <ShotPlaceholder
                          label={`Direction ${d.name.slice(0, 1)}`}
                          src={d.shot}
                          alt={`${d.name}: ${d.body}`}
                          className="mx-auto w-[62%] max-w-[190px]"
                        />
                        <div className="flex flex-col gap-[8px]">
                          <div className="flex items-center justify-between gap-[8px]">
                            <p className="font-display text-[17px] leading-[1.2] font-bold text-ink sm:text-[20px]">{d.name}</p>
                            {chosen ? (
                              <span className="rounded-full bg-accent px-[10px] py-[3px] text-[11px] font-semibold text-white">Shipped</span>
                            ) : null}
                          </div>
                          <p className="text-[15px] leading-[1.55] text-ink-body">{d.body}</p>
                        </div>
                        <ul className="mt-auto flex flex-col gap-[8px] border-t border-black/[0.08] pt-[14px] text-[14px] leading-[1.4]">
                          <li className="flex items-start gap-[8px] text-ink">
                            <Icon name="check" className="mt-[1px] size-[16px] shrink-0 text-[#1aa864]" />
                            {d.pro}
                          </li>
                          <li className="flex items-start gap-[8px] text-ink-body">
                            <Icon name="cross" className="mt-[1px] size-[16px] shrink-0 text-[#e5484d]" />
                            {d.con}
                          </li>
                        </ul>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <StoryTrack beats={c.turn.beats} />

              <Band tone="blue" className="mt-[8px]">
                <div className="grid gap-[24px] lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:items-center lg:gap-[64px]">
                  <div className="flex flex-col gap-[20px] sm:gap-[24px]">
                    <h3 className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-white sm:text-[56px]">
                      <span className="text-accent-lime">{c.execution.figure}</span> {c.execution.unit}
                    </h3>
                    <ScenePlaceholder
                      tone="dark"
                      motif="team"
                      label="A week in Goa with support and operations"
                      className="aspect-[4/3] w-full"
                    />
                  </div>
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

            {/* ── the solution: three parts, the flow, the prototype, the edges ── */}
            <div id="solution" className="flex scroll-mt-[96px] flex-col gap-[80px] sm:gap-[136px]">
            {/* ── anatomy: three parts, each a question, each with its states ── */}
            <section id="anatomy" className="flex scroll-mt-[96px] flex-col gap-[40px] sm:gap-[64px]">
              <div className="flex flex-col gap-[14px] sm:gap-[18px]">
                <Heading>{c.anatomy.heading}</Heading>
                <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.anatomy.intro}</p>
              </div>

              {/* the screen, taken apart: each part outlined and numbered */}
              <div className="grid gap-[32px] rounded-[var(--radius-card)] bg-beyond-surface p-[24px] sm:p-[48px] lg:grid-cols-[minmax(0,300px)_minmax(0,1fr)] lg:items-center lg:gap-[72px] lg:p-[64px]">
                <ExplodedScreen />
                <ol className="flex flex-col divide-y divide-shell-border">
                  {c.anatomy.parts.map((pt, i) => (
                    <li key={pt.id}>
                      <a href={`#part-${pt.id}`} className="group flex items-start gap-[16px] py-[20px] sm:gap-[20px] sm:py-[24px]">
                        <PartNumber n={i + 1} />
                        <span className="flex min-w-0 flex-1 flex-col gap-[6px]">
                          <span className="font-mono text-[12px] tracking-[0.04em] text-accent uppercase">{pt.title}</span>
                          <span className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{pt.question}</span>
                          <span className="text-[15px] leading-[1.55] text-ink-body">{pt.body}</span>
                        </span>
                        <Icon name="arrow" className="mt-[4px] size-[18px] shrink-0 rotate-90 text-ink-body transition-transform group-hover:translate-y-[3px]" />
                      </a>
                    </li>
                  ))}
                </ol>
              </div>

              {/* each part: what it answers, how it behaves, and its real states */}
              {c.anatomy.parts.map((pt, i) => (
                <article
                  key={pt.id}
                  id={`part-${pt.id}`}
                  className="grid scroll-mt-[96px] gap-[28px] lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)] lg:gap-[56px]"
                >
                  <div className="flex flex-col gap-[18px] lg:sticky lg:top-[112px] lg:self-start">
                    <div className="flex items-center gap-[12px]">
                      <PartNumber n={i + 1} />
                      <span className="font-mono text-[12px] tracking-[0.04em] text-accent uppercase">{pt.title}</span>
                    </div>
                    <h3 className="font-display text-[26px] leading-[1.08] font-bold tracking-[-0.025em] text-ink sm:text-[40px]">
                      {pt.question}
                    </h3>
                    <p className="text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{pt.body}</p>
                    <Answers ids={c.anatomy.answers[pt.id as "map" | "card" | "timeline"]} />
                    <ul className="mt-[4px] flex flex-col divide-y divide-shell-border border-y border-shell-border">
                      {pt.points.map((x) => (
                        <li key={x.title} className="flex flex-col gap-[4px] py-[14px]">
                          <p className="text-[15px] font-bold text-ink">{x.title}</p>
                          <p className="text-[14px] leading-[1.5] text-ink-body sm:text-[15px]">{x.body}</p>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`flex min-w-0 flex-col gap-[28px] rounded-[var(--radius-card)] p-[18px] sm:p-[32px] ${
                      pt.id === "map" ? "bg-beyond-surface" : "bg-white ring-1 ring-shell-border"
                    }`}
                  >
                    <States items={pt.states} cols={pt.states.length === 3 ? 3 : 2} rounded={pt.id === "map"} />
                    {pt.extra && (
                      <div className="flex flex-col gap-[14px] border-t border-shell-border pt-[24px]">
                        <p className="text-[15px] font-bold text-ink">{pt.extra.title}</p>
                        <States items={pt.extra.states} cols={3} rounded />
                      </div>
                    )}
                  </div>
                </article>
              ))}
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
                    <Answers ids={c.anatomy.answers.journeys} light />
                    <h3 className="mt-[6px] font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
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

                {/* the web, on the same system */}
                <div className="mt-[40px] grid gap-[24px] border-t border-white/20 pt-[32px] sm:mt-[56px] sm:pt-[44px] lg:grid-cols-[1fr_minmax(0,1.3fr)] lg:items-center lg:gap-[56px]">
                  <div className="flex flex-col gap-[10px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      {c.flow.web.title}
                    </h3>
                    <p className="max-w-[42ch] text-[15px] leading-[1.6] text-white/80 sm:text-[16px]">{c.flow.web.body}</p>
                  </div>
                  <ShotPlaceholder kind="browser" label={c.flow.web.label} className="aspect-[16/9] w-full" />
                </div>
              </Band>
            </section>

            {/* ── the prototype ─────────────────────────────── */}
            <section id="prototype" className="scroll-mt-[96px]">
              <div className="flex flex-col gap-[32px] rounded-[var(--radius-card)] bg-beyond-surface p-[24px] sm:p-[56px] lg:flex-row lg:items-center lg:gap-[72px]">
                <div className="flex flex-col gap-[14px] lg:max-w-[360px]">
                  <Heading>{c.prototype.title}</Heading>
                  <p className="text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.prototype.body}</p>
                </div>
                {/* a swipeable row on phones, three across from sm */}
                <div className="-mx-[24px] flex flex-1 snap-x snap-mandatory gap-[12px] overflow-x-auto px-[24px] pb-[4px] [scrollbar-width:none] sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-[18px] sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden">
                  {c.prototype.screens.map((sc) => (
                    <figure key={sc.label} className="flex w-[180px] shrink-0 snap-start flex-col gap-[10px] sm:w-full">
                      <ShotPlaceholder label={sc.label} src={sc.src} alt={`Prototype screen: ${sc.label}`} className="w-full" />
                      <figcaption className="text-center text-[13px] font-medium text-ink-body">{sc.label}</figcaption>
                    </figure>
                  ))}
                </div>
              </div>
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
                    <Answers ids={c.anatomy.answers.edge} />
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
            </div>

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

                {/* the other measures from Goals; dashed until the figures are in */}
                <ul className="mt-[40px] grid gap-[12px] border-t border-white/20 pt-[32px] sm:mt-[56px] sm:pt-[44px] md:grid-cols-3">
                  {c.impact.secondary.map((m) => (
                    <li key={m.label} className="flex flex-col gap-[10px] rounded-[16px] bg-white/[0.1] p-[18px] backdrop-blur-sm sm:p-[22px]">
                      <span className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-white sm:text-[40px]">
                        {m.value ?? <Tbd tone="dark">{m.placeholder}</Tbd>}
                      </span>
                      <span className="text-[15px] leading-[1.4] font-semibold text-white">{m.label}</span>
                      <span className="font-mono text-[12px] text-white/70">{m.unit}</span>
                    </li>
                  ))}
                </ul>

                {/* what shipped */}
                <ul className="mt-[28px] flex flex-wrap gap-x-[40px] gap-y-[16px] sm:mt-[36px]">
                  {c.impact.shipped.map((x) => (
                    <li key={x.label} className="flex items-baseline gap-[10px]">
                      <span className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-accent-lime sm:text-[40px]">
                        {x.figure}
                      </span>
                      <span className="text-[15px] text-white/85">{x.label}</span>
                    </li>
                  ))}
                </ul>
              </Band>
            </section>

            {/* ── learnings ─────────────────────────────────── */}
            <section id="learnings" className="flex scroll-mt-[96px] flex-col gap-[28px] sm:gap-[40px]">
              <Heading>{c.learnings.heading}</Heading>
              <ol className="grid gap-[12px] md:grid-cols-3">
                {c.learnings.items.map((l, i) => (
                  <li key={l.title} className="flex flex-col gap-[10px] rounded-[var(--radius-tile)] border border-shell-border p-[22px] sm:p-[28px]">
                    <span className="font-mono text-[12px] text-accent">0{i + 1}</span>
                    <p className="font-display text-[17px] leading-[1.2] font-bold text-ink sm:text-[20px]">{l.title}</p>
                    <p className="text-[15px] leading-[1.55] text-ink-body">{l.body}</p>
                  </li>
                ))}
              </ol>
              <p className="flex max-w-[70ch] items-start gap-[10px] text-[16px] leading-[1.5] font-semibold text-ink sm:text-[18px]">
                <Icon name="arrow" className="mt-[3px] size-[18px] shrink-0 text-accent" />
                {c.learnings.next}
              </p>
            </section>

            <MoreWork exclude={c.slug} />
          </div>
        </div>
      </Shell>
    </main>
  );
}
