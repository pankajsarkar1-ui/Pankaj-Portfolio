import type { CSSProperties, ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import { CaseNav, type CaseSection } from "@/components/CaseNav";
import { MoreWork } from "@/components/MoreWork";
import { BookingWindow } from "@/components/case/BookingWindow";
import { BoxToCoin } from "@/components/case/BoxToCoin";
import { CaseBanner } from "@/components/case/CaseBanner";
import { Icon } from "@/components/case/CaseIcons";
import { BAND_STRIP, Band, CaseHeroNav, FactStrip, Heading, Intro, Lede, STRIP, Shell } from "@/components/case/CasePrimitives";
import { CoinRun, RunKey } from "@/components/case/CoinRun";
import { CoinGrid } from "@/components/case/CoinShapes";
import { FilmPlayer } from "@/components/case/FilmPlayer";
import { LoopClip } from "@/components/case/LoopClip";
import { NumberChange } from "@/components/case/NumberChange";
import { Phone } from "@/components/case/Phone";
import { RuleCompare } from "@/components/case/RuleCompare";
import { WalletShare } from "@/components/case/WalletShare";
import { delhiveryCoins as c } from "@/content/delhiveryCoins";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `${c.title} - ${site.name}`,
  description: c.subtitle,
};

const SECTIONS: readonly CaseSection[] = [
  { id: "problem", label: "Problem" },
  { id: "research", label: "Research" },
  { id: "approach", label: "Approach" },
  { id: "coin", label: "The coin" },
  { id: "app", label: "The app" },
  { id: "proof", label: "Proof" },
  { id: "reflection", label: "Reflection" },
];

/**
 * Two colours only: the coin's gold and navy, with white and light grey as
 * neutrals. Gold is a fill, or text on navy; on light grounds it is too pale to
 * read, so text and numbers there are navy.
 */
const THEME = {
  "--color-accent": "#121926",
  "--color-accent-soft": "#f4f5f7",
  "--color-accent-lime": "#f7c04a",
  "--color-ink": "#121926",
} as CSSProperties;

const GOLD = "bg-accent-lime";

/**
 * The page is light. Navy is kept for its three key moments only: the film, the
 * two sets of rules side by side, and the share of wallet result.
 */
/** The Figma exports carry their frame's fills; tiles behind them match exactly. */
const MIST = "bg-[#f9f9fb]";

/** A part's heading and its one paragraph, inside a section. */
function Part({ title, body }: { title: string; body?: string }) {
  return (
    <div className="flex flex-col gap-[10px] sm:gap-[14px]">
      <h3 className="font-display text-[22px] leading-[1.1] font-bold tracking-[-0.015em] text-balance text-ink sm:text-[32px]">{title}</h3>
      {body ? <p className="max-w-[60ch] text-[16px] leading-[1.6] text-ink-body sm:text-[18px]">{body}</p> : null}
    </div>
  );
}

/** One research step: what we did on the left, what we found on the right. */
function Step({ title, body, verdict, children }: { title: string; body?: string; verdict: string; children: ReactNode }) {
  return (
    <li className="grid gap-[24px] border-t border-ink/15 py-[36px] sm:py-[52px] lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-[56px]">
      <div className="flex flex-col gap-[10px]">
        <h3 className="font-display text-[20px] leading-[1.2] font-bold text-balance text-ink sm:text-[24px]">{title}</h3>
        {body ? <p className="max-w-[52ch] text-[15px] leading-[1.55] text-ink-body sm:text-[16px]">{body}</p> : null}
      </div>
      <div className="flex min-w-0 flex-col gap-[24px] sm:gap-[32px]">
        {children}
        <p className="font-display flex items-start gap-[10px] text-[18px] leading-[1.35] font-bold text-balance text-ink sm:text-[22px]">
          <span aria-hidden className={`grid size-[26px] shrink-0 place-items-center rounded-full sm:size-[30px] ${GOLD}`}>
            <Icon name="arrow" className="size-[16px]" />
          </span>
          {verdict}
        </p>
      </div>
    </li>
  );
}

/** The same trip on two apps: the problem as a shipper sees it. */
function TwoTrips({ trips, fare, back, caption }: Pick<typeof c.problem.statement, "trips" | "fare" | "back" | "caption">) {
  return (
    <figure className="flex w-full flex-col gap-[14px]">
      <ul className="grid gap-[12px] sm:grid-cols-2 lg:grid-cols-1">
        {trips.map((t) => (
          <li key={t.app} className="flex flex-col gap-[14px] rounded-[20px] bg-white p-[18px] shadow-[0_24px_48px_-24px_rgba(18,25,38,0.45)] sm:p-[22px]">
            <p className="flex items-center gap-[10px] text-[16px] font-bold text-ink sm:text-[18px]">
              <Icon name="phone" className="size-[20px]" />
              {t.app}
            </p>
            <dl className="flex flex-col gap-[10px] border-t border-shell-border pt-[14px] text-[14px] sm:text-[15px]">
              <div className="flex items-center justify-between gap-[12px]">
                <dt className="text-ink-body">{fare.label}</dt>
                <dd className="font-semibold text-ink">{fare.value}</dd>
              </div>
              <div className="flex min-h-[32px] items-center justify-between gap-[12px]">
                <dt className="text-ink-body">{back.label}</dt>
                <dd
                  className={
                    t.coins
                      ? `rounded-full px-[12px] py-[5px] font-bold text-ink ${GOLD}`
                      : "rounded-full border border-dashed border-ink/40 px-[12px] py-[4px] font-semibold text-ink-body"
                  }
                >
                  {t.coins ?? back.none}
                </dd>
              </div>
            </dl>
          </li>
        ))}
      </ul>
      <figcaption className="text-[14px] text-ink">{caption}</figcaption>
    </figure>
  );
}

export default function DelhiveryCoinsPage() {
  return (
    <main style={THEME} className="pb-[64px] sm:pb-[112px]">
      {/* ── hero ─────────────────────────────────────────────── */}
      <Shell>
        <div className="mt-[16px] flex flex-col overflow-hidden rounded-[var(--radius-card)] border border-shell-border bg-white sm:mt-[28px]">
          <CaseHeroNav />

          <div className="flex flex-col gap-[40px] px-[16px] pt-[32px] sm:gap-[64px] sm:px-[48px] sm:pt-[56px]">
            <div className="flex flex-col gap-[18px] sm:gap-[24px]">
            <h1 style={{ "--d": "260ms" } as CSSProperties} className="intro-rise font-display max-w-[14ch] text-[40px] leading-[0.98] font-bold tracking-[-0.03em] text-ink sm:text-[72px]">
              {c.title}
            </h1>
            <p style={{ "--d": "380ms" } as CSSProperties} className="intro-rise max-w-[52ch] text-[15px] leading-[1.6] text-ink-body sm:text-[18px]">{c.subtitle}</p>

            </div>

            <FactStrip meta={c.meta} />
          </div>

          {/* the project's banner: the Coins hub and intro, and a truck full of coins */}
          <div style={{ "--d": "860ms" } as CSSProperties} className="intro-rise">
            <CaseBanner
              desktop="/assets/work/coins/banner-desktop.webp"
              mobile="/assets/work/coins/banner-mobile-v2.webp"
              alt="Two Delhivery Coins screens: the coin balance with its history, and the Book Order, Earn Coins intro, beside a truck loaded with coins on its route"
            />
          </div>
        </div>
      </Shell>

      {/* ── body: sticky top rail + sections ─────────────────── */}
      <Shell>
        <div className="mt-[40px] sm:mt-[64px]">
          <CaseNav sections={SECTIONS} />

          <div className="mt-[56px] flex min-w-0 flex-col gap-[96px] sm:mt-[96px] sm:gap-[160px]">
            {/* ── problem - the film tells it, then it's said plainly ── */}
            <section id="problem" className="flex scroll-mt-[96px] flex-col gap-[36px] sm:gap-[56px]">
              <Intro>
                <Heading className="max-w-[20ch]">{c.problem.heading}</Heading>
                <Lede>{c.problem.lede}</Lede>
              </Intro>

              <FilmPlayer {...c.problem.film} />

              <Band tone="plain" floor roomy className={GOLD}>
                <div className="grid gap-[36px] lg:grid-cols-[minmax(0,1fr)_340px] lg:items-center lg:gap-[72px]">
                  <div className="flex flex-col gap-[16px] sm:gap-[22px]">
                    <h3 className="text-[15px] font-semibold text-ink sm:text-[16px]">{c.problem.statement.title}</h3>
                    <p className="font-display max-w-[20ch] text-[28px] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-ink sm:text-[44px]">
                      {c.problem.statement.text}
                    </p>
                    <p className="text-[16px] leading-[1.6] text-ink sm:text-[18px]">{c.problem.statement.then}</p>
                  </div>
                  <TwoTrips {...c.problem.statement} />
                </div>
              </Band>
            </section>

            {/* ── research - three checks, and the question they changed ── */}
            <section id="research" className="scroll-mt-[96px]">
              <Band tone="cream" roomy>
                <Heading className="max-w-[20ch]">
                  {c.research.heading}
                </Heading>

                <ol className="mt-[36px] flex flex-col sm:mt-[56px]">
                  <Step title={c.research.rival.title} verdict={c.research.rival.verdict}>
                    <dl className="grid grid-cols-3 gap-[12px] sm:gap-[24px]">
                      {c.research.rival.rules.map((r) => (
                        <div key={r.body} className="flex flex-col gap-[6px]">
                          <dt className="order-last text-[13px] leading-[1.4] text-ink-body sm:text-[15px]">{r.body}</dt>
                          <dd className="font-display text-[40px] leading-[1] font-bold tracking-[-0.03em] text-ink sm:text-[56px]">{r.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="flex flex-col gap-[18px] rounded-[var(--radius-tile)] bg-white p-[20px] sm:p-[32px]">
                      <h4 className="text-[14px] font-semibold text-ink sm:text-[15px]">{c.research.rival.account.title}</h4>
                      <CoinGrid total={c.research.rival.account.earned} round expired className="grid-cols-7 gap-[8px] sm:grid-cols-14 sm:gap-[10px]" />
                      <p className="text-[15px] leading-[1.5] text-ink sm:text-[16px]">{c.research.rival.account.body}</p>
                    </div>
                  </Step>

                  <Step title={c.research.average.title} body={c.research.average.body} verdict={c.research.average.verdict}>
                    <figure className="flex flex-col gap-[20px]">
                      <h4 className="text-[14px] font-semibold text-ink sm:text-[15px]">{c.research.average.chart}</h4>
                      <CoinRun
                        name={c.approach.compare.rival}
                        perBooking={(c.rules.fare / 100) * c.rules.rival.per100}
                        minimum={c.rules.rival.minimum}
                        gap={7}
                        life={c.rules.life}
                        top={30}
                        callout={c.research.average.callout}
                        plotClass="h-[220px] sm:h-[300px]"
                        light
                      />
                      <RunKey
                        light
                        items={[
                          { mark: "held", text: c.research.average.keys.held },
                          { mark: "line", text: c.research.average.keys.needed },
                          { mark: "gone", text: c.research.average.keys.gone },
                        ]}
                      />
                      <figcaption className="max-w-[70ch] text-[13px] leading-[1.55] text-ink-body">{c.research.average.note}</figcaption>
                    </figure>
                  </Step>

                  <Step title={c.research.frequency.title} body={c.research.frequency.body} verdict={c.research.frequency.verdict}>
                    <figure className="flex flex-col gap-[20px]">
                      <BookingWindow
                        start={c.research.frequency.start}
                        end={c.research.frequency.end}
                        life={c.rules.life}
                        services={c.research.frequency.services}
                      />
                      <figcaption className="max-w-[70ch] text-[13px] leading-[1.55] text-ink-body">{c.research.frequency.note}</figcaption>
                    </figure>
                  </Step>
                </ol>

                <div className={`flex flex-col gap-[16px] rounded-[var(--radius-tile)] p-[24px] sm:gap-[22px] sm:p-[48px] ${GOLD}`}>
                  <p className="text-[16px] text-ink line-through decoration-ink decoration-[1.5px] sm:text-[20px]">{c.research.reframe.from}</p>
                  <p className="font-display max-w-[24ch] text-[26px] leading-[1.08] font-bold tracking-[-0.025em] text-balance text-ink sm:text-[44px]">
                    {c.research.reframe.lead} {c.research.reframe.to}
                  </p>
                </div>
              </Band>
            </section>

            {/* ── approach - two numbers, tried on one shipper, then on thousands ── */}
            <section id="approach" className="flex scroll-mt-[96px] flex-col gap-[16px] sm:gap-[20px]">
              <div className="mb-[20px] sm:mb-[36px]">
                <Intro>
                  <Heading>{c.approach.heading}</Heading>
                  <Lede>{c.approach.lede}</Lede>
                </Intro>
              </div>

              <div className="grid gap-[16px] sm:gap-[20px] md:grid-cols-2">
                {c.approach.changes.map((x) => (
                  <NumberChange key={x.label} {...x} />
                ))}
              </div>

              <Band tone="black" roomy>
                <RuleCompare
                  {...c.approach.compare}
                  fare={c.rules.fare}
                  life={c.rules.life}
                  rival={c.rules.rival}
                  ours={c.rules.ours}
                  names={{ rival: c.approach.compare.rival, ours: c.approach.compare.ours }}
                />

                <div className="mt-[40px] grid gap-[28px] border-t border-white/15 pt-[36px] sm:mt-[56px] sm:pt-[52px] lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-[64px]">
                  <h3 className="font-display text-[22px] leading-[1.15] font-bold text-balance text-white sm:text-[28px]">{c.approach.model.title}</h3>
                  <figure className="flex flex-col gap-[20px]">
                    <p className="text-[14px] text-white/75 sm:text-[15px]">{c.approach.model.label}</p>
                    <dl className="flex flex-col gap-[18px]">
                      {c.approach.model.rows.map((r) => (
                        <div key={r.name} className="flex flex-col gap-[8px]">
                          <div className="flex items-baseline justify-between gap-[16px]">
                            <dt className="text-[15px] font-semibold text-white sm:text-[16px]">{r.name}</dt>
                            <dd className="font-display text-[24px] leading-[1] font-bold text-white tabular-nums sm:text-[32px]">{Math.round(r.value)}%</dd>
                          </div>
                          <div aria-hidden className="h-[14px] overflow-hidden rounded-[4px] bg-white/15">
                            <div className={`h-full rounded-r-[4px] ${GOLD}`} style={{ width: `${r.value}%` }} />
                          </div>
                        </div>
                      ))}
                    </dl>
                    <figcaption className="text-[13px] leading-[1.55] text-white/75">{c.approach.model.note}</figcaption>
                  </figure>
                </div>
              </Band>

              {/* who it's for, and how they find out */}
              <div className="grid gap-[32px] rounded-[var(--radius-card)] bg-accent-soft p-[24px] sm:p-[56px] lg:grid-cols-[minmax(0,1fr)_minmax(0,400px)] lg:items-center lg:gap-[72px] lg:p-[72px]">
                <Part title={c.approach.entry.title} body={c.approach.entry.body} />
                {/* the lower half of Home, where the unlock card sits */}
                <div className="relative -mx-[24px] -mb-[24px] h-[330px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,#000_34%)] sm:-mb-[56px] sm:h-[460px]">
                  <Phone
                    {...c.approach.entry.screen}
                    sizes="(max-width: 640px) 270px, 350px"
                    className="absolute bottom-[64px] left-1/2 w-[270px] -translate-x-1/2 sm:bottom-[80px] sm:w-[350px]"
                  />
                </div>
              </div>
            </section>

            {/* ── the coin - why a hexagon, then how it was made ── */}
            <section id="coin" className="scroll-mt-[96px]">
              <Band tone="cream" roomy>
                <Intro>
                  <Heading>
                    {c.coin.heading.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </Heading>
                  <Lede>{c.coin.lede}</Lede>
                </Intro>

                <div className="mt-[36px] sm:mt-[56px]">
                  <BoxToCoin labels={c.coin.origin} coin={c.coin.build.steps[5].src} />
                </div>

                <h3 className="font-display mt-[48px] text-[20px] leading-[1.2] font-bold text-ink sm:mt-[80px] sm:text-[24px]">{c.coin.sketches.title}</h3>
                <div className="mt-[18px] grid gap-[16px] sm:mt-[24px] sm:grid-cols-2 sm:gap-[24px]">
                  {c.coin.sketches.items.map((s) => (
                    <Image
                      key={s.src}
                      src={s.src}
                      alt={s.alt}
                      width={s.w}
                      height={s.h}
                      sizes="(max-width: 640px) 92vw, 540px"
                      className="block h-auto w-full rounded-[18px]"
                    />
                  ))}
                </div>

                {/* the build, one layer at a time */}
                <h3 className="font-display mt-[48px] text-[20px] leading-[1.2] font-bold text-ink sm:mt-[80px] sm:text-[24px]">{c.coin.build.title}</h3>
                <ol className="mt-[18px] grid grid-cols-3 gap-[12px] sm:mt-[24px] sm:grid-cols-6 sm:gap-[16px]">
                  {c.coin.build.steps.map((s) => (
                    <li key={s.src} className="flex flex-col items-center gap-[12px] rounded-[16px] bg-white p-[12px] pb-[16px] sm:p-[18px]">
                      <Image src={s.src} alt="" width={438} height={438} sizes="(max-width: 640px) 30vw, 146px" className="block h-auto w-full max-w-[146px]" />
                      <span className="text-[13px] text-ink-body">{s.label}</span>
                    </li>
                  ))}
                </ol>

                {/* the finished coin: moving on the left, its two states on the right */}
                <ul className="mt-[24px] grid gap-[16px] sm:mt-[32px] sm:gap-[24px] lg:grid-cols-2 lg:grid-rows-2">
                  <li className="flex flex-col items-center gap-[20px] rounded-[var(--radius-tile)] bg-white p-[20px] pb-[24px] sm:p-[32px] lg:row-span-2">
                    {/* the clip is mostly empty white; the crop keeps the coin and logo */}
                    <LoopClip
                      src={c.coin.motion.video}
                      poster={c.coin.motion.poster}
                      label={c.coin.motion.alt}
                      className="aspect-[772/860] w-full max-w-[380px] object-cover object-[50%_33%]"
                    />
                    <div className="flex flex-col gap-[6px] text-center">
                      <h3 className="font-display text-[22px] leading-[1.1] font-bold text-ink sm:text-[28px]">{c.coin.motion.title}</h3>
                      <p className="text-[15px] text-ink-body sm:text-[16px]">{c.coin.motion.body}</p>
                    </div>
                  </li>
                  {c.coin.finals.map((f) => (
                    <li key={f.title} className="flex items-center gap-[20px] rounded-[var(--radius-tile)] bg-white p-[20px] sm:gap-[32px] sm:p-[32px]">
                      <Image src={f.src} alt={`${f.title} coin`} width={529} height={529} sizes="150px" className="size-[96px] shrink-0 sm:size-[150px]" />
                      <div className="flex flex-col gap-[6px]">
                        <h3 className="font-display text-[22px] leading-[1.1] font-bold text-ink sm:text-[28px]">{f.title}</h3>
                        <p className="text-[15px] text-ink-body sm:text-[16px]">{f.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </Band>
            </section>

            {/* ── the app - earn, spend, expire ──────────────── */}
            <section id="app" className="flex scroll-mt-[96px] flex-col gap-[36px] sm:gap-[56px]">
              <Intro>
                <Heading>{c.app.heading}</Heading>
                <Lede>{c.app.lede}</Lede>
              </Intro>

              {/* what you'll earn: four dark pages, then one light */}
              <Band tone="cream" roomy>
                <Part title={c.app.landing.title} body={c.app.landing.body} />
                <ol className={`${BAND_STRIP} mt-[32px] items-start sm:mt-[56px] lg:grid lg:items-end lg:grid-cols-[repeat(4,minmax(0,1fr))_40px_minmax(0,1.38fr)] lg:gap-[20px]`}>
                  {c.app.landing.explorations.map((e) => (
                    <li key={e.src} className="flex w-[168px] shrink-0 snap-start flex-col items-center gap-[14px] sm:w-[200px] lg:w-auto">
                      <Phone src={e.src} alt={`${e.label}: an early, dark coins page`} sizes="(max-width: 1024px) 200px, 180px" className="w-full" />
                      <span className="text-[13px] text-ink-body sm:text-[15px]">{e.label}</span>
                    </li>
                  ))}
                  <li aria-hidden className="hidden place-items-center self-center pb-[40px] text-ink lg:grid">
                    <Icon name="arrow" className="size-[28px]" />
                  </li>
                  <li className="flex w-[168px] shrink-0 snap-start flex-col items-center gap-[14px] sm:w-[200px] lg:w-auto">
                    <Phone
                      src={c.app.landing.final.src}
                      alt="The final coins landing page: light and warm, with the earn rate worked through"
                      sizes="(max-width: 1024px) 200px, 250px"
                      className="w-full"
                    />
                    <span className="text-[15px] font-bold text-ink">{c.app.landing.final.label}</span>
                  </li>
                </ol>
              </Band>

              {/* what you can spend: one card, three rounds, four balances */}
              <div className="mt-[24px] flex flex-col gap-[28px] sm:mt-[48px] sm:gap-[40px]">
                <Part title={c.app.checkout.title} body={c.app.checkout.body} />

                <div className={`rounded-[var(--radius-card)] p-[16px] pt-[28px] sm:px-[20px] sm:py-[48px] lg:p-[48px] ${MIST}`}>
                  <ol className={`${STRIP} lg:grid lg:grid-cols-3 lg:gap-[48px]`}>
                    {c.app.checkout.rounds.map((r, i) => {
                      const final = i === c.app.checkout.rounds.length - 1;
                      return (
                        <li key={r.title} className="flex w-[270px] shrink-0 snap-start flex-col gap-[10px] lg:w-auto">
                          <Image src={r.phone} alt={`Booking review screen, ${r.title.toLowerCase()}`} width={700} height={1638} quality={90} sizes="(max-width: 1024px) 270px, 350px" className="block h-auto w-full" />
                          <Image src={r.card} alt={`The coin card, ${r.title.toLowerCase()}`} width={700} height={285} quality={90} sizes="(max-width: 1024px) 270px, 350px" className="block h-auto w-full" />
                          <div className="mt-[12px] flex items-center gap-[12px]">
                            <span
                              aria-hidden
                              className={`grid size-[32px] shrink-0 place-items-center rounded-full text-[13px] font-bold ${
                                final ? `${GOLD} text-ink` : "bg-white text-ink-body ring-1 ring-shell-border"
                              }`}
                            >
                              {final ? <Icon name="check" className="size-[16px]" /> : i + 1}
                            </span>
                            <div className="flex flex-col gap-[2px]">
                              <h4 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{r.title}</h4>
                              <p className="text-[13px] text-ink-body sm:text-[15px]">{r.when}</p>
                            </div>
                          </div>
                        </li>
                      );
                    })}
                  </ol>
                </div>

                <div className="mt-[8px] flex flex-col gap-[24px] sm:mt-[16px] sm:gap-[32px]">
                  <h4 className="font-display text-[20px] leading-[1.2] font-bold text-ink sm:text-[24px]">{c.app.checkout.states.title}</h4>
                  <ul className="grid gap-[36px] sm:grid-cols-2 sm:gap-x-[32px] sm:gap-y-[48px]">
                    {c.app.checkout.states.items.map((s) => (
                      <li key={s.title} className="flex flex-col gap-[18px]">
                        <div className={`overflow-hidden rounded-[var(--radius-tile)] border border-shell-border ${MIST}`}>
                          <Image src={s.src} alt={`Coin card: ${s.title.toLowerCase()}`} width={1170} height={s.h} quality={90} sizes="(max-width: 640px) 92vw, 560px" className="block h-auto w-full" />
                        </div>
                        <div className="flex flex-col gap-[6px]">
                          <h5 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{s.title}</h5>
                          <p className="max-w-[48ch] text-[15px] leading-[1.5] text-ink-body sm:text-[16px]">{s.body}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* what's about to expire: the last-day reminder, and the coins tab */}
              <Band tone="cream" roomy className="mt-[24px] sm:mt-[48px]">
                <div className="grid gap-[40px] lg:grid-cols-[minmax(0,1fr)_minmax(0,500px)] lg:items-center lg:gap-[72px]">
                  <div className="flex flex-col gap-[28px] sm:gap-[40px]">
                    <Part title={c.app.expiry.title} body={c.app.expiry.body} />
                    <div className="flex max-w-[440px] items-start gap-[14px] rounded-[20px] bg-white p-[16px] shadow-[0_24px_48px_-24px_rgba(18,25,38,0.35)] sm:p-[20px]">
                      <Image src={c.coin.build.steps[5].src} alt="" width={438} height={438} sizes="44px" className="size-[44px] shrink-0" />
                      <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
                        <p className="flex items-baseline justify-between gap-[12px]">
                          <span className="text-[15px] font-bold text-ink">{c.app.expiry.reminder.app}</span>
                          <span className="text-[13px] text-ink-body">{c.app.expiry.reminder.time}</span>
                        </p>
                        <p className="text-[15px] leading-[1.45] text-ink">{c.app.expiry.reminder.text}</p>
                      </div>
                    </div>
                  </div>
                  <ol className="grid grid-cols-2 gap-[16px] sm:gap-[32px]">
                    {c.app.expiry.screens.map((s) => (
                      <li key={s.src} className="flex flex-col gap-[18px]">
                        <Phone src={s.src} alt={`${s.title}: ${s.body}`} sizes="(max-width: 640px) 42vw, 240px" className="w-full" />
                        <div className="flex flex-col gap-[6px]">
                          <h4 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{s.title}</h4>
                          <p className="text-[13px] leading-[1.45] text-ink-body sm:text-[15px]">{s.body}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                </div>
              </Band>
            </section>

            {/* ── proof - the problem's two halves, checked one by one ── */}
            <section id="proof" className="scroll-mt-[96px]">
              <Band tone="cream" roomy>
                <Intro>
                  <Heading>{c.proof.heading}</Heading>
                  <Lede>{c.proof.lede}</Lede>
                </Intro>

                <div className="mt-[44px] flex flex-col gap-[20px] sm:mt-[72px] sm:gap-[28px]">
                  <Part title={c.proof.spent.title} />
                  <figure className="grid gap-[28px] rounded-[var(--radius-tile)] bg-white p-[20px] sm:p-[40px] lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:items-center lg:gap-[64px]">
                    <p className="flex flex-col gap-[10px]">
                      <span className="font-display text-[64px] leading-[0.95] font-bold tracking-[-0.03em] text-ink sm:text-[104px]">{c.proof.spent.percent}%</span>
                      <span className="font-display max-w-[20ch] text-[18px] leading-[1.25] font-bold text-balance text-ink sm:text-[24px]">{c.proof.spent.label}</span>
                    </p>
                    <div className="flex flex-col gap-[20px]">
                      <CoinGrid total={100} spent={c.proof.spent.percent} className="grid-cols-10 gap-[6px] sm:grid-cols-20 sm:gap-[8px]" />
                      <figcaption className="max-w-[64ch] text-[14px] leading-[1.55] text-ink-body sm:text-[15px]">{c.proof.spent.body}</figcaption>
                    </div>
                  </figure>
                </div>

                <div className="mt-[44px] flex flex-col gap-[20px] sm:mt-[72px] sm:gap-[28px]">
                  <Part title={c.proof.wallet.title} body={c.proof.wallet.body} />
                  <WalletShare {...c.proof.wallet.chart} />
                </div>

                <ul className="mt-[44px] grid gap-[28px] sm:mt-[72px] md:grid-cols-3 md:gap-[32px]">
                  {c.proof.open.map((o) => (
                    <li key={o.title} className="flex flex-col gap-[10px] border-t-2 border-ink pt-[20px] sm:gap-[12px]">
                      <h3 className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">{o.title}</h3>
                      <p className="max-w-[56ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">{o.body}</p>
                    </li>
                  ))}
                </ul>
              </Band>
            </section>

            {/* ── reflection - the closing thought, back on gold ── */}
            <section id="reflection" className="scroll-mt-[96px]">
              <Band tone="plain" floor roomy className={GOLD}>
                <div className="flex flex-col gap-[16px] pb-[24px] sm:pb-[56px]">
                  <h2 className="text-[15px] font-semibold text-ink sm:text-[16px]">{c.reflection.title}</h2>
                  <p className="font-display max-w-[30ch] text-[28px] leading-[1.12] font-bold tracking-[-0.02em] text-ink sm:text-[48px]">{c.reflection.text}</p>
                </div>
              </Band>
            </section>

            <MoreWork exclude={c.slug} light />
          </div>
        </div>
      </Shell>
    </main>
  );
}
