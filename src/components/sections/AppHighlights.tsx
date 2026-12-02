import Link from "next/link";
import { appHighlights } from "@/content/projects";

/**
 * The rest of the app, under the three case-study banners. Each tile leads
 * with its result, so the biggest outcomes are on the homepage even before
 * their case studies are written.
 */
export function AppHighlights() {
  return (
    <div className="flex flex-col gap-[16px] sm:gap-[20px]">
      <div className="flex items-baseline justify-between gap-[12px] px-[4px]">
        <h3 className="font-display text-[22px] leading-[1.1] font-bold text-ink sm:text-[28px]">
          More from the app
        </h3>
        <Link
          href="/work"
          className="shrink-0 text-[14px] font-medium text-ink-body underline-offset-4 transition-colors hover:text-ink hover:underline sm:text-[15px]"
        >
          All work →
        </Link>
      </div>

      <ul className="grid grid-cols-2 gap-[10px] sm:grid-cols-3 sm:gap-[12px] lg:gap-[16px]">
        {appHighlights.map((w) => (
          <li
            key={w.id}
            style={{ "--tone": w.tone } as React.CSSProperties}
            // on phones the lead tile takes the full row, the other two pair up
            className="theme-surface first:max-sm:col-span-2 flex flex-col gap-[14px] rounded-[var(--radius-tile)] border border-[color-mix(in_srgb,var(--tone)_14%,white)] bg-[linear-gradient(160deg,color-mix(in_srgb,var(--tone)_7%,white),white_70%)] p-[16px] sm:gap-[18px] sm:p-[24px]"
          >
            <div className="flex flex-col gap-[6px]">
              <span className="font-display text-[30px] leading-none font-bold tracking-[-0.02em] whitespace-nowrap text-[var(--tone)] sm:text-[40px]">
                {w.stat}
              </span>
              <span className="text-[13px] font-medium text-ink-body sm:text-[14px]">{w.statLabel}</span>
            </div>
            <div className="flex flex-col gap-[6px]">
              <p className="text-[16px] font-bold text-ink sm:text-[18px]">{w.title}</p>
              <p className="text-[13px] leading-[1.5] text-ink-body sm:text-[15px]">{w.body}</p>
            </div>
            <span className="mt-auto self-start rounded-full bg-[color-mix(in_srgb,var(--tone)_10%,white)] px-[10px] py-[5px] text-[11px] font-medium text-[var(--tone)] sm:text-[12px]">
              Case study coming
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
