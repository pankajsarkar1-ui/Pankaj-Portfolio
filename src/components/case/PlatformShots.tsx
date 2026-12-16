import Image from "next/image";
import { Icon } from "./CaseIcons";

type Shot = {
  src: string;
  w: number;
  h: number;
  surface: string;
  kind: "web" | "phone";
  alt: string;
};

/**
 * The three real surfaces, shown whole. The app's tall screen stands on the
 * left; the two web pages stack on the right, so all three keep their full
 * height without shrinking into thumbnails. Below `lg` they stack in one
 * column, the phone narrower so it doesn't run the length of the page.
 * Addresses and phone numbers are blurred in the images themselves.
 */
const SHOTS: readonly Shot[] = [
  {
    src: "/assets/work/tracking/platforms/app-full.webp",
    w: 929,
    h: 1720,
    surface: "Delhivery app",
    kind: "phone",
    alt: "The Delhivery app: a delivered status, a vertical timeline of four steps, and a get-help row with the IVR helpline",
  },
  {
    src: "/assets/work/tracking/platforms/order-full.webp",
    w: 2000,
    h: 1128,
    surface: "direct.delhivery.com",
    kind: "web",
    alt: "direct.delhivery.com: a centred order card with address, delivery and payment details",
  },
  {
    src: "/assets/work/tracking/platforms/web-full.webp",
    w: 2000,
    h: 1128,
    surface: "delhivery.com",
    kind: "web",
    alt: "delhivery.com: a dark navigation bar, a tracking summary and tracking details beside a large promotional banner",
  },
];

function Shot({ s, className = "", frame = "" }: { s: Shot; className?: string; frame?: string }) {
  return (
    <li className={`flex min-w-0 flex-col gap-[10px] ${className}`}>
      <p className="flex items-center gap-[8px] text-ink-body">
        <Icon name={s.kind} className="size-[16px]" />
        <span className="font-mono text-[13px]">{s.surface}</span>
      </p>
      <div
        className={`overflow-hidden rounded-[14px] border border-shell-border bg-white shadow-[0_22px_48px_-26px_rgba(0,0,0,0.35)] ${frame}`}
      >
        <Image
          src={s.src}
          alt={s.alt}
          width={s.w}
          height={s.h}
          sizes={s.kind === "phone" ? "(max-width: 1024px) 300px, 420px" : "(max-width: 1024px) 100vw, 680px"}
          className="block h-auto w-full lg:size-full lg:object-cover lg:object-top"
        />
      </div>
    </li>
  );
}

export function PlatformShots({ title, caption }: { title: string; caption: string }) {
  const [app, order, web] = SHOTS;
  return (
    <figure className="flex flex-col gap-[24px] sm:gap-[28px]">
      <figcaption className="flex flex-col gap-[6px]">
        <span className="font-display text-[18px] leading-[1.2] font-bold text-ink sm:text-[22px]">
          {title}
        </span>
        <span className="text-[15px] leading-[1.5] text-ink-body">{caption}</span>
      </figcaption>

      <ul className="flex flex-col gap-[24px] lg:grid lg:grid-cols-[minmax(0,0.387fr)_minmax(0,0.613fr)] lg:grid-rows-[auto_auto] lg:gap-[20px]">
        <Shot s={app} className="w-full max-w-[300px] lg:row-span-2 lg:max-w-none" frame="lg:flex-1" />
        <Shot s={order} />
        <Shot s={web} />
      </ul>
    </figure>
  );
}
