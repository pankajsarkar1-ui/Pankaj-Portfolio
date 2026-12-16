import { Fragment } from "react";
import { Icon } from "@/components/case/CaseIcons";

type Message = { from: string; day: string; text: string };
type Moment = { line: string; status: string; detail: string };

/**
 * One scenario, told start to finish. On the left, the story in two sizes:
 * the situation and its tally as headlines, one short line between them.
 * On the right, the thread it set off, inside a mock support chat: the
 * parcel's status pinned under the header as the chat's context, the
 * customer in ink on the right, support in white on the left, a divider per
 * day, and the escalation as the closing system note.
 */
export function EscalationThread({
  scene,
  moment,
  tally,
  body,
  caption,
  messages,
  outcome,
}: {
  /** the scenario, as a picture above the story */
  scene?: React.ReactNode;
  moment: Moment;
  tally: string;
  body: string;
  caption: string;
  messages: readonly Message[];
  outcome: string;
}) {
  return (
    <figure className="flex flex-col gap-[32px] rounded-[var(--radius-tile)] bg-beyond-surface p-[22px] sm:p-[32px] lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-center lg:gap-[56px] lg:px-[48px] lg:py-[24px]">
      {/* the story: two headlines, one line between them */}
      <figcaption className="flex flex-col gap-[16px] sm:gap-[20px]">
        {scene}
        <p className="font-display max-w-[18ch] text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
          {moment.line}
        </p>
        <p className="max-w-[40ch] text-[15px] leading-[1.6] text-ink-body sm:text-[16px]">{body}</p>
        <p className="font-display text-[18px] leading-[1.2] font-bold text-accent sm:text-[22px]">
          {tally}
        </p>
      </figcaption>

      {/* the thread, as the support chat it was */}
      <div className="mx-auto flex w-full max-w-[360px] flex-col overflow-hidden rounded-[32px] border-[6px] border-white bg-white shadow-[0_30px_60px_-30px_rgba(0,0,0,0.35)] ring-1 ring-shell-border lg:max-h-[calc(100svh-136px)]">
        {/* chat header */}
        <div className="flex shrink-0 items-center gap-[10px] border-b border-shell-border px-[14px] py-[10px]">
          <Icon name="arrow" className="size-[18px] rotate-180 text-ink" />
          <span aria-hidden className="grid size-[32px] place-items-center rounded-full bg-ink text-[13px] font-bold text-white">
            S
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-[14px] font-semibold text-ink">Customer support</span>
            <span className="text-[11px] text-ink-body">Order chat</span>
          </div>
        </div>

        {/* the order the chat is about, pinned */}
        <div className="flex shrink-0 items-center gap-[10px] border-b border-shell-border bg-white px-[14px] py-[8px]">
          <span className="grid size-[30px] shrink-0 place-items-center rounded-full bg-beyond-surface text-ink-body">
            <Icon name="delay" className="size-[16px]" />
          </span>
          <div className="flex min-w-0 flex-col">
            <span className="text-[13px] font-semibold text-ink">{moment.status}</span>
            <span className="truncate text-[11px] text-ink-body">{moment.detail}</span>
          </div>
        </div>

        {/* messages */}
        <ol className="flex min-h-0 flex-1 flex-col gap-[6px] overflow-y-auto bg-beyond-surface px-[12px] pt-[10px] pb-[12px]">
          {messages.map((m, i) => {
            const mine = m.from === "customer";
            const newDay = i === 0 || messages[i - 1].day !== m.day;
            return (
              <Fragment key={i}>
                {newDay && (
                  <li aria-hidden className="mt-[2px] self-center rounded-full bg-white px-[10px] py-[3px] text-[11px] text-ink-body">
                    {m.day}
                  </li>
                )}
                <li className={`flex ${mine ? "justify-end" : "justify-start"}`}>
                  <p
                    className={`max-w-[82%] rounded-[16px] px-[12px] py-[7px] text-[13px] leading-[1.4] ${
                      mine
                        ? "rounded-br-[4px] bg-ink text-white"
                        : "rounded-bl-[4px] border border-shell-border bg-white text-ink"
                    }`}
                  >
                    <span className="sr-only">{mine ? "Customer" : "Support"}, {m.day}: </span>
                    {m.text}
                  </p>
                </li>
              </Fragment>
            );
          })}

          {/* where the thread ends up */}
          <li className="mt-[4px] flex items-center gap-[8px]">
            <span aria-hidden className="h-px flex-1 bg-shell-border" />
            <span className="rounded-full bg-[#ffe4df] px-[10px] py-[3px] text-[11px] font-semibold text-[#c2321f]">
              Ticket {outcome.toLowerCase()}
            </span>
            <span aria-hidden className="h-px flex-1 bg-shell-border" />
          </li>
        </ol>

        {/* composer */}
        <div aria-hidden className="flex shrink-0 items-center gap-[8px] border-t border-shell-border px-[12px] pt-[8px] pb-[4px]">
          <span className="flex-1 rounded-full bg-beyond-surface px-[12px] py-[7px] text-[12px] text-ink-body/70">
            Type a message
          </span>
          <span className="grid size-[28px] place-items-center rounded-full bg-ink text-white">
            <Icon name="arrow" className="size-[14px]" />
          </span>
        </div>

        <p className="shrink-0 px-[12px] pt-[2px] pb-[8px] text-center text-[10px] text-ink-body">{caption}</p>
      </div>
    </figure>
  );
}
