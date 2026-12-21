import { Fragment, type CSSProperties } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CaseNav, type CaseSection } from "@/components/CaseNav";
import { MoreWork } from "@/components/MoreWork";
import { Icon } from "@/components/case/CaseIcons";
import { Band, CaseHeroNav, FactStrip, Heading, Shell } from "@/components/case/CasePrimitives";
import { EscalationThread } from "@/components/case/EscalationThread";
import { EtaDrift } from "@/components/case/EtaDrift";
import { ParcelArt, TicketsArt } from "@/components/case/GoalArt";
import { PrototypePlayer } from "@/components/case/PrototypePlayer";
import { KnowledgeGap } from "@/components/case/KnowledgeGap";
import { PlatformShots } from "@/components/case/PlatformShots";
import { ShotPlaceholder } from "@/components/case/Placeholders";
import { StoryTrack } from "@/components/case/StoryTrack";
import { TrackingStates } from "@/components/case/TrackingStates";
import { TicketTrend } from "@/components/case/TicketTrend";
import { orderTracking as c } from "@/content/orderTracking";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${c.title} - ${site.name}`,
  description: c.subtitle,
};

const SECTIONS: readonly CaseSection[] = [
  { id: "problem", label: "Problem" },
  { id: "goals", label: "Goals" },
  { id: "research", label: "Research" },
  { id: "insights", label: "Insights" },
  { id: "turn", label: "Directions" },
  { id: "solution", label: "Solution" },
  { id: "impact", label: "Impact" },
  { id: "learnings", label: "Learnings" },
];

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

/** The assembled screen, with its four parts outlined and numbered. */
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
                    <Image
                      src="/assets/work/tracking/route.webp"
                      alt="A Delhivery hub with parcels waiting, and a home 50 km away along a winding road"
                      width={1600}
                      height={700}
                      sizes="(min-width: 1024px) 520px, 100vw"
                      className="aspect-[16/7] w-full max-w-[520px] rounded-[var(--radius-tile)] object-cover ring-1 ring-shell-border"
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
                  { n: 1, g: c.goals.business, tone: "bg-beyond-surface", art: <TicketsArt /> },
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
            <section id="research" className="flex scroll-mt-[96px] flex-col gap-[16px] sm:gap-[20px]">
              {/* it started on site: a week in Goa with the people who live with tracking */}
              <Band tone="plain" className="bg-wash ring-1 ring-[#e6edf7]">
                <div className="grid gap-[24px] lg:grid-cols-[minmax(0,580px)_minmax(0,1fr)] lg:items-center lg:gap-[56px]">
                  <div className="flex flex-col gap-[20px] sm:gap-[24px]">
                    {/* the team at work, on the same wash as the band; multiply lets it show through the drawing's pale ground */}
                    <figure className="bg-wash relative w-full overflow-hidden rounded-[var(--radius-tile)] border-[2.4px] border-white">
                      <Image
                        src={c.execution.image.src}
                        alt={c.execution.image.alt}
                        width={1672}
                        height={941}
                        sizes="(max-width: 1024px) 92vw, 580px"
                        className="block h-auto w-full mix-blend-multiply"
                      />
                      <figcaption className="absolute bottom-[10px] left-[10px] rounded-full bg-white/85 px-[12px] py-[6px] text-[12px] font-semibold text-ink backdrop-blur-sm sm:text-[13px]">
                        {c.execution.scene}
                      </figcaption>
                    </figure>
                  </div>
                  <div className="flex flex-col gap-[20px] max-lg:order-first">
                    <h3 className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-ink sm:text-[56px]">
                      <span className="text-accent">{c.execution.figure}</span> {c.execution.unit}
                    </h3>
                    <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">
                      {c.execution.body}
                    </p>
                    <ul className="flex flex-wrap gap-[10px]">
                      {c.execution.who.map((w) => (
                        <li
                          key={w}
                          className="rounded-full border border-ink/15 bg-white/60 px-[15px] py-[8px] text-[13px] font-medium text-ink sm:text-[13px]"
                        >
                          {w}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Band>
              <Band tone="black">
                <div className="flex flex-col gap-[14px] sm:gap-[18px]">
                  <Heading light className="max-w-[18ch]">
                    {r.heading}
                  </Heading>
                  <p className="max-w-[58ch] text-[16px] leading-[1.6] text-white/80 sm:text-[18px]">{r.intro}</p>
                </div>

                {/* the three steps at a glance, in the order they're told below */}
                <ol className="mt-[32px] grid gap-[10px] sm:mt-[44px] sm:grid-cols-3">
                  {r.plan.map((x) => (
                    <li key={x.step} className="flex flex-col gap-[8px] rounded-[16px] bg-white/[0.07] p-[18px] sm:p-[22px]">
                      <span className="font-mono text-[13px] text-accent-lime">{x.step}</span>
                      <span className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[20px]">{x.title}</span>
                      <span className="text-[14px] leading-[1.45] text-white/70 sm:text-[15px]">{x.detail}</span>
                    </li>
                  ))}
                </ol>

                <div className="mt-[36px] flex flex-col sm:mt-[56px]">
                  {/* alter ego - as the dialogue it was */}
                  <div className="grid gap-[22px] border-t border-white/12 py-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:py-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      <span className="mb-[6px] block font-mono text-[13px] font-normal text-accent-lime">{r.plan[0].step}</span>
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

                  {/* customer care - why people call, in their words */}
                  <div className="grid gap-[22px] border-t border-white/12 py-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:py-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      <span className="mb-[6px] block font-mono text-[13px] font-normal text-accent-lime">{r.plan[1].step}</span>
                      {r.support.title}
                    </h3>
                    <div className="flex flex-col gap-[20px]">
                      <p className="max-w-[56ch] text-[15px] leading-[1.6] text-white/80 sm:text-[16px]">
                        {r.support.body}
                      </p>
                      <ol className="grid gap-[8px] sm:grid-cols-2">
                        {r.support.tickets.map((t, i) => {
                          const top = t.text === c.problem.question;
                          return (
                            <li
                              key={t.text}
                              className={`flex items-center gap-[14px] rounded-[14px] p-[12px] pr-[16px] ${
                                top ? "bg-accent-lime text-ink sm:col-span-2" : "bg-white/[0.07] text-white"
                              }`}
                            >
                              <span
                                className={`grid size-[40px] shrink-0 place-items-center rounded-full ${
                                  top ? "bg-ink text-accent-lime" : "bg-white/10 text-accent-lime"
                                }`}
                              >
                                <Icon name={t.icon} className="size-[20px]" />
                              </span>
                              <span className="flex-1 text-[15px] leading-[1.35] font-semibold sm:text-[16px]">
                                &ldquo;{t.text}&rdquo;
                              </span>
                              {top ? (
                                <span className="shrink-0 rounded-full bg-ink px-[10px] py-[4px] font-mono text-[11px] text-accent-lime uppercase">
                                  {r.support.mostAsked}
                                </span>
                              ) : (
                                <span className="font-mono text-[12px] text-white/40">0{i + 1}</span>
                              )}
                            </li>
                          );
                        })}
                      </ol>
                      <Verdict>{r.support.verdict}</Verdict>
                    </div>
                  </div>

                  {/* users - what I asked, who answered, and what the two who opened up said */}
                  <div className="grid gap-[22px] border-t border-white/12 pt-[30px] lg:grid-cols-[230px_1fr] lg:gap-[48px] lg:pt-[44px]">
                    <h3 className="font-display text-[18px] leading-[1.2] font-bold text-white sm:text-[22px]">
                      <span className="mb-[6px] block font-mono text-[13px] font-normal text-accent-lime">{r.plan[2].step}</span>
                      {r.customers.title}
                    </h3>
                    <div className="flex flex-col gap-[26px]">
                      {/* the seven, with a key */}
                      <div className="flex flex-col gap-[14px]">
                        <ol className="flex gap-[6px] sm:gap-[8px]" aria-label="Seven customer conversations">
                          {Array.from({ length: r.customers.total }).map((_, i) => {
                            const quiet = i < r.customers.quiet;
                            return (
                              <li
                                key={i}
                                className={`font-mono grid size-[34px] place-items-center rounded-full text-[12px] sm:size-[40px] sm:text-[13px] ${
                                  quiet ? "bg-white/10 text-white/60" : "bg-accent-lime font-semibold text-ink"
                                }`}
                              >
                                {i + 1}
                              </li>
                            );
                          })}
                        </ol>
                        <ul className="flex flex-col gap-[8px] text-[14px] leading-[1.45] sm:text-[15px]">
                          <li className="flex items-start gap-[10px] text-white/80">
                            <span aria-hidden className="mt-[5px] size-[10px] shrink-0 rounded-full bg-white/25" />
                            <span>
                              <span className="font-semibold text-white">
                                {r.customers.quiet} of {r.customers.total}
                              </span>{" "}
                              {r.customers.key.quiet.toLowerCase()}: &ldquo;{r.customers.quietQuote.text}&rdquo;{" "}
                              <span className="font-semibold text-accent-lime">{r.customers.quietQuote.aside}</span>
                            </span>
                          </li>
                          <li className="flex items-start gap-[10px] text-white/80">
                            <span aria-hidden className="mt-[5px] size-[10px] shrink-0 rounded-full bg-accent-lime" />
                            <span>
                              <span className="font-semibold text-white">
                                {r.customers.total - r.customers.quiet} of {r.customers.total}
                              </span>{" "}
                              {r.customers.key.spoke.toLowerCase()}:
                            </span>
                          </li>
                        </ul>
                      </div>

                      <div className="grid gap-[12px] sm:grid-cols-2">
                        {r.customers.quotes.map((q) => (
                          <blockquote
                            key={q.who}
                            className="flex flex-col gap-[16px] rounded-[16px] bg-white/[0.07] p-[20px] sm:p-[24px]"
                          >
                            <span className="grid size-[44px] place-items-center rounded-full bg-accent-lime text-ink">
                              <Icon name={q.icon} className="size-[22px]" />
                            </span>
                            <p className="font-display text-[18px] leading-[1.35] font-semibold text-white">
                              &ldquo;{q.text}&rdquo;
                            </p>
                            <footer className="mt-auto font-mono text-[12px] text-accent-lime">{q.who}</footer>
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
              <ol className="flex flex-col border-t border-shell-border">
                {c.insights.items.map((it) => (
                  <li
                    key={it.id}
                    className="grid gap-[14px] border-b border-shell-border py-[22px] sm:py-[28px] md:grid-cols-[minmax(0,1fr)_minmax(0,280px)] md:gap-[48px]"
                  >
                    <div className="flex gap-[14px] sm:gap-[20px]">
                      <span className="w-[16px] shrink-0 pt-[3px] font-mono text-[12px] tracking-[0.04em] text-ink-body sm:w-[18px] sm:pt-[5px]">0{it.id}</span>
                      <div className="flex flex-col gap-[8px]">
                        <p className="font-display text-[18px] leading-[1.25] font-bold text-ink sm:text-[22px]">{it.insight}</p>
                        <p className="text-[15px] leading-[1.55] text-ink-body">{it.evidence}</p>
                      </div>
                    </div>
                    <div className="ml-[30px] sm:ml-[38px] md:ml-0 md:pt-[4px]">
                      <Answers ids={[it.id]} />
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

            </section>

            {/* ── the solution: four parts, the prototype, then the web ── */}
            <div id="solution" className="flex scroll-mt-[96px] flex-col gap-[80px] sm:gap-[136px]">
            {/* ── anatomy: four parts, each a question, each with its states ── */}
            <section id="anatomy" className="flex scroll-mt-[96px] flex-col gap-[40px] sm:gap-[64px]">
              <div className="flex flex-col gap-[14px] sm:gap-[18px]">
                <Heading>{c.anatomy.heading}</Heading>
                <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.anatomy.intro}</p>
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
                    {c.anatomy.answers[pt.id as keyof typeof c.anatomy.answers].length > 0 && (
                      <Answers ids={c.anatomy.answers[pt.id as keyof typeof c.anatomy.answers]} />
                    )}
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
                    className={`flex min-w-0 flex-col justify-center gap-[28px] rounded-[var(--radius-card)] p-[18px] sm:p-[32px] ${
                      pt.id === "map" ? "bg-beyond-surface" : "bg-white ring-1 ring-shell-border"
                    }`}
                  >
                    <States items={pt.states} cols={pt.states.length === 3 && pt.id !== "instructions" ? 3 : 2} rounded={pt.id === "map"} />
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

            {/* ── before and after: the old screen beside the new one ── */}
            <section className="flex flex-col gap-[28px] rounded-[var(--radius-card)] bg-white p-[24px] ring-1 ring-shell-border sm:gap-[40px] sm:p-[56px]">
              <div className="flex flex-col gap-[14px]">
                <Heading>{c.beforeAfter.title}</Heading>
                <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.beforeAfter.body}</p>
              </div>
              <ul className="grid gap-[48px] sm:grid-cols-2 sm:gap-[32px] lg:gap-[64px]">
                {c.beforeAfter.sides.map((side, i) => (
                  <li key={side.label} className="flex flex-col items-center gap-[24px]">
                    <span
                      className={`rounded-full px-[14px] py-[6px] text-[13px] font-bold tracking-[0.06em] uppercase ${
                        i ? "bg-ink text-white" : "bg-ink/[0.07] text-ink-body"
                      }`}
                    >
                      {side.label}
                    </span>
                    {/* a slim bezel like the prototype's; the inner corners stay tight so the baked-in status bar isn't clipped */}
                    <div className="w-[min(280px,78vw)] overflow-hidden rounded-[24px] border-[6px] border-ink bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)]">
                      <Image src={side.src} alt={side.alt} width={720} height={side.h} sizes="280px" quality={90} className="block h-auto w-full" />
                    </div>
                    <ul className="flex w-full max-w-[320px] flex-col gap-[10px]">
                      {side.points.map((pt) => (
                        <li key={pt} className="flex items-start gap-[10px] text-[15px] leading-[1.5] text-ink-body sm:text-[16px]">
                          <span
                            aria-hidden
                            className={`mt-[2px] grid size-[20px] shrink-0 place-items-center rounded-full ${i ? "bg-ink text-white" : "bg-ink/[0.07] text-ink-body"}`}
                          >
                            <Icon name={i ? "check" : "cross"} className="size-[12px]" />
                          </span>
                          {pt}
                        </li>
                      ))}
                    </ul>
                  </li>
                ))}
              </ul>
            </section>

            {/* ── the prototype ─────────────────────────────── */}
            <section id="prototype" className="flex scroll-mt-[96px] flex-col gap-[16px] sm:gap-[20px]">
              <div className="rounded-[var(--radius-card)] bg-beyond-surface p-[24px] sm:p-[56px]">
                {/* the journey states beside the phone, driving the app inside it */}
                <PrototypePlayer src={c.prototype.src} title="Order tracking prototype" states={c.prototype.states}>
                  <div className="flex flex-col gap-[14px]">
                    <Heading>{c.prototype.title}</Heading>
                    <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.prototype.body}</p>
                  </div>
                </PrototypePlayer>
              </div>
            </section>


            {/* ── the web: the same system on desktop and mobile web ── */}
            <section id="web" className="scroll-mt-[96px]">
              <div className="rounded-[var(--radius-card)] bg-beyond-surface p-[24px] sm:p-[56px]">
                <div className="flex flex-col gap-[14px]">
                  <Heading>{c.web.heading}</Heading>
                  <p className="max-w-[56ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{c.web.body}</p>
                </div>
                <figure className="mt-[32px] sm:mt-[48px]">
                  <div className="relative pr-[16%] pb-[10%] sm:pr-[14%]">
                    <Image
                      src={c.web.desktop.src}
                      width={c.web.desktop.w}
                      height={c.web.desktop.h}
                      alt={c.web.desktop.alt}
                      sizes="(min-width: 1280px) 860px, 84vw"
                      className="block h-auto w-full rounded-[10px] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-black/5 sm:rounded-[14px]"
                    />
                    <div className="absolute right-0 bottom-0 w-[30%] max-w-[240px] overflow-hidden rounded-[16px] border-[4px] border-ink bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.45)] sm:rounded-[30px] sm:border-[6px]">
                      <Image
                        src={c.web.mobile.src}
                        width={c.web.mobile.w}
                        height={c.web.mobile.h}
                        alt={c.web.mobile.alt}
                        sizes="240px"
                        className="block h-auto w-full"
                      />
                    </div>
                  </div>
                  <figcaption className="mt-[16px] flex justify-between gap-[16px] font-mono text-[12px] text-ink-body">
                    <span>{c.web.desktop.label}</span>
                    <span>{c.web.mobile.label}</span>
                  </figcaption>
                </figure>
              </div>
            </section>
            </div>

            {/* ── user testing: it happened; the findings are for conversation, not the page ── */}
            <section id="testing" className="scroll-mt-[96px]">
              <div className="flex flex-col gap-[20px] rounded-[var(--radius-card)] border border-dashed border-accent/40 bg-accent-soft p-[24px] sm:flex-row sm:items-center sm:gap-[32px] sm:p-[40px]">
                <span className="grid size-[56px] shrink-0 place-items-center rounded-full bg-white text-accent ring-1 ring-accent/20">
                  <Icon name="otp" className="size-[24px]" />
                </span>
                <div className="flex flex-col gap-[8px]">
                  <span className="font-mono text-[12px] tracking-[0.04em] text-accent uppercase">{c.testing.label}</span>
                  <h3 className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
                    {c.testing.heading}
                  </h3>
                  <p className="max-w-[64ch] text-[15px] leading-[1.6] text-ink-body sm:text-[17px]">{c.testing.body}</p>
                </div>
              </div>
            </section>

            {/* ── impact - the question from the top, answered ──── */}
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
                  <TicketTrend
                    stat={c.impact.stat}
                    label={c.impact.statLabel}
                    months={c.impact.tickets}
                    launch={c.impact.launch}
                    caption={c.impact.caption}
                  />
                </div>

                {/* the other outcomes */}
                <ul className="mt-[40px] grid gap-[12px] border-t border-white/20 pt-[32px] sm:mt-[56px] sm:pt-[44px] md:grid-cols-2">
                  {c.impact.secondary.map((m) => (
                    <li key={m.label} className="flex flex-col gap-[10px] rounded-[16px] bg-white/[0.1] p-[18px] backdrop-blur-sm sm:p-[22px]">
                      <span className="font-display text-[32px] leading-[1] font-bold tracking-[-0.03em] text-accent-lime sm:text-[40px]">
                        {m.value}
                      </span>
                      <span className="text-[15px] leading-[1.4] font-semibold text-white">{m.label}</span>
                      <span className="font-mono text-[12px] text-white/70">{m.unit}</span>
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
