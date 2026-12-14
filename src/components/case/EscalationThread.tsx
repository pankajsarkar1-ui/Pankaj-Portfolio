import { Icon } from "@/components/case/CaseIcons";

type Message = { from: string; day: string; text: string };
type Moment = { line: string; lead: string; status: string; detail: string };

/**
 * One scenario, told start to finish: the parcel stuck, the status the
 * tracking page showed for it, and the support thread that status set off —
 * three days of the same question and stock replies, ending in an escalation.
 * Everything hangs off a single timeline so the page and the thread read as
 * cause and effect, not two separate exhibits. The customer sits on the right
 * in ink, support on the left in white.
 */
export function EscalationThread({
  moment,
  title,
  tally,
  body,
  caption,
  messages,
  outcome,
}: {
  moment: Moment;
  title: string;
  tally: string;
  body: string;
  caption: string;
  messages: readonly Message[];
  outcome: string;
}) {
  return (
    <figure className="flex flex-col gap-[32px] rounded-[var(--radius-tile)] bg-beyond-surface p-[22px] sm:p-[32px] lg:grid lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-[56px] lg:p-[48px]">
      {/* the story: the situation first, then what it turned into */}
      <figcaption className="flex flex-col gap-[16px] lg:sticky lg:top-[120px]">
        <h3 className="text-[13px] font-semibold tracking-[0.01em] text-ink-body sm:text-[14px]">
          {title}
        </h3>
        <p className="font-display max-w-[18ch] text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-ink sm:text-[28px]">
          {moment.line}
        </p>
        <p className="max-w-[44ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">{body}</p>
        <p className="font-display text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-accent sm:text-[28px]">
          {tally}
        </p>
        <p className="text-[13px] text-ink-body">{caption}</p>
      </figcaption>

      {/* the timeline: the page's status sets the thread off */}
      <ol className="flex flex-col gap-[14px]">
        <li className="flex flex-col items-start gap-[6px]">
          <span className="text-[12px] text-ink-body">{moment.lead}</span>
          <div className="flex w-fit items-center gap-[14px] rounded-[16px] border border-shell-border bg-white py-[14px] pr-[22px] pl-[16px] shadow-[0_14px_30px_-18px_rgba(0,0,0,0.3)]">
            <span className="grid size-[40px] shrink-0 place-items-center rounded-full bg-beyond-surface text-ink-body">
              <Icon name="delay" className="size-[20px]" />
            </span>
            <div className="flex flex-col gap-[2px]">
              <p className="text-[16px] font-semibold text-ink">{moment.status}</p>
              <p className="text-[13px] text-ink-body">{moment.detail}</p>
            </div>
          </div>
        </li>

        {messages.map((m, i) => {
          const mine = m.from === "customer";
          return (
            <li key={i} className={`flex flex-col gap-[6px] ${mine ? "items-end" : "items-start"}`}>
              <span className="text-[12px] text-ink-body">
                {mine ? "Customer" : "Support"} · {m.day}
              </span>
              <p
                className={`max-w-[38ch] rounded-[18px] px-[16px] py-[12px] text-[15px] leading-[1.5] sm:text-[16px] ${
                  mine
                    ? "rounded-tr-[4px] bg-ink text-white"
                    : "rounded-tl-[4px] border border-shell-border bg-white text-ink"
                }`}
              >
                {m.text}
              </p>
            </li>
          );
        })}

        {/* where the thread ends up */}
        <li className="mt-[6px] flex items-center gap-[12px]" aria-label={`Outcome: ${outcome}`}>
          <span aria-hidden className="h-px flex-1 bg-experience-border" />
          <span className="rounded-full bg-ink px-[16px] py-[8px] text-[13px] font-semibold text-white">
            {outcome}
          </span>
          <span aria-hidden className="h-px flex-1 bg-experience-border" />
        </li>
      </ol>
    </figure>
  );
}
