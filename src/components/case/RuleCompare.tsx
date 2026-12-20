"use client";

import { useState } from "react";
import type { CoinRules } from "@/content/delhiveryCoins";
import { CoinRun, RunKey, runBookings } from "./CoinRun";

const BOOKINGS = 7;

/**
 * One shipper on two sets of rules, side by side and on one scale. The control
 * changes how often they book, so the claim can be tried on other shippers too.
 */
export function RuleCompare({
  title,
  paceLabel,
  paces,
  fare,
  life,
  rival,
  ours,
  names,
  keys,
  note,
}: {
  title: string;
  paceLabel: string;
  paces: readonly { label: string; days: number }[];
  fare: number;
  life: number;
  rival: CoinRules;
  ours: CoinRules;
  names: { rival: string; ours: string };
  keys: { short: string; enough: string; gone: string };
  note: string;
}) {
  const [pace, setPace] = useState(1);
  const gap = paces[pace].days;
  const perBooking = (r: CoinRules) => Math.floor(fare / 100) * r.per100;
  // every pace shares one scale, so switching between them compares like with like
  const top = perBooking(ours) * (BOOKINGS - 1);

  return (
    <div className="flex flex-col gap-[28px] sm:gap-[40px]">
      <div className="flex flex-col gap-[18px] lg:flex-row lg:items-end lg:justify-between lg:gap-[40px]">
        <h3 className="font-display max-w-[18ch] text-[22px] leading-[1.1] font-bold text-white sm:text-[28px]">{title}</h3>
        <fieldset className="flex flex-col gap-[10px] sm:flex-row sm:items-center sm:gap-[16px] lg:flex-col lg:items-end lg:gap-[10px] xl:flex-row xl:items-center xl:gap-[16px]">
          <legend className="sr-only">{paceLabel}</legend>
          <span aria-hidden className="text-[14px] whitespace-nowrap text-white/75 sm:text-[15px]">
            {paceLabel}
          </span>
          <div className="flex rounded-full bg-white/10 p-[4px]">
            {paces.map((p, i) => (
              <label
                key={p.label}
                className={`flex min-h-[40px] flex-1 cursor-pointer items-center justify-center rounded-full px-[12px] text-center text-[13px] leading-[1.2] font-semibold transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-white sm:px-[18px] sm:text-[15px] sm:whitespace-nowrap ${
                  i === pace ? "bg-accent-lime text-ink" : "text-white/85 hover:text-white"
                }`}
              >
                <input type="radio" name="booking-pace" className="sr-only" checked={i === pace} onChange={() => setPace(i)} />
                {p.label}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <div className="grid gap-[40px] lg:grid-cols-2 lg:gap-[56px]">
        {([
          ["rival", rival],
          ["ours", ours],
        ] as const).map(([who, rules]) => {
          const first = runBookings({ perBooking: perBooking(rules), gap, life, bookings: BOOKINGS }).find((b) => b.held >= rules.minimum);
          return (
            <div key={who} className="flex flex-col">
              <div className="flex flex-col gap-[4px]">
                <h4 className="text-[14px] text-white/75 sm:text-[15px]">{names[who]}</h4>
                <p aria-live="polite" className={`font-display text-[20px] leading-[1.2] font-bold sm:text-[24px] ${first ? "text-accent-lime" : "text-white"}`}>
                  {first ? `Enough from booking ${first.n}` : "Never enough to spend"}
                </p>
              </div>
              {/* the first bookings are always the lowest, so the verdict can sit over their corner of the plot */}
              <div className="-mt-[28px] sm:-mt-[32px]">
                <CoinRun
                  name={names[who]}
                  perBooking={perBooking(rules)}
                  minimum={rules.minimum}
                  gap={gap}
                  life={life}
                  top={top}
                  bookings={BOOKINGS}
                  plotClass="h-[216px] sm:h-[272px]"
                />
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-[12px]">
        <RunKey
          items={[
            { mark: "held", text: keys.short },
            { mark: "enough", text: keys.enough },
            { mark: "gone", text: keys.gone },
          ]}
        />
        <p className="text-[13px] leading-[1.55] text-white/75">{note}</p>
      </div>
    </div>
  );
}
