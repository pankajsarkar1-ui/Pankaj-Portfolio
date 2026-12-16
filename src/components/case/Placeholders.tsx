/**
 * Stand-ins the user will swap for real images, made to look finished rather
 * than broken, so the page reads well while they are in place:
 * - `ScenePlaceholder`: a vector scene for a scenario the story tells (a
 *   gift stuck at a hub, a customer waiting on a window, a parcel checked all
 *   day). Soft layered shapes, with a chip that names the scene to come.
 * - `ShotPlaceholder`: a phone or browser frame with a skeleton of the screen
 *   and a chip naming which screen goes there.
 * - `Tbd`: an inline, dashed figure for a number the user still has to add,
 *   so nothing invented ever reads as real data.
 */
import Image from "next/image";

type Tone = "light" | "dark";
type Motif = "gift" | "clock" | "phone" | "rain" | "team";

function Chip({ kind, label, tone }: { kind: string; label: string; tone: Tone }) {
  return (
    <span
      className={`inline-flex max-w-full items-center gap-[8px] rounded-full py-[6px] pr-[12px] pl-[6px] text-[12px] leading-[1.3] backdrop-blur-md ${
        tone === "dark" ? "bg-white/12 text-white" : "bg-white/85 text-ink shadow-[0_8px_20px_-12px_rgba(0,0,0,0.3)]"
      }`}
    >
      <span
        className={`shrink-0 rounded-full px-[8px] py-[2px] font-mono text-[10px] tracking-[0.04em] uppercase ${
          tone === "dark" ? "bg-accent-lime text-ink" : "bg-accent text-white"
        }`}
      >
        {kind}
      </span>
      <span className="truncate font-medium">{label}</span>
    </span>
  );
}

function SceneArt({ motif, tone }: { motif: Motif; tone: Tone }) {
  const dark = tone === "dark";
  const hillA = dark ? "#262838" : "#dfe3fd";
  const hillB = dark ? "#1d1f2c" : "#cfd5fb";
  const ink = dark ? "#f4f5ff" : "#1b1d2b";
  const soft = dark ? "#3a3d55" : "#ffffff";
  const accent = "#4354ee";
  const lime = "#96ff9a";
  const id = `sc-${motif}-${tone}`;
  return (
    <svg viewBox="0 0 400 300" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <defs>
        <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={dark ? "#121320" : "#f3f4fe"} />
          <stop offset="1" stopColor={dark ? "#1a1c2b" : "#e7eafc"} />
        </linearGradient>
        <radialGradient id={`${id}-sun`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor={dark ? accent : "#ffffff"} stopOpacity={dark ? 0.55 : 1} />
          <stop offset="1" stopColor={dark ? accent : "#ffffff"} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${id}-bg)`} />
      <circle cx="300" cy="86" r="120" fill={`url(#${id}-sun)`} />
      <path d="M0 214 C 70 176 130 190 200 206 S 330 170 400 188 V300 H0Z" fill={hillA} />
      <path d="M0 246 C 90 222 170 238 250 244 S 360 226 400 232 V300 H0Z" fill={hillB} />

      {motif === "gift" && (
        <g>
          {/* the hub, far off */}
          <rect x="44" y="150" width="76" height="52" rx="6" fill={soft} opacity="0.9" />
          <rect x="56" y="170" width="20" height="32" rx="3" fill={hillB} />
          <rect x="84" y="164" width="24" height="10" rx="2" fill={hillB} />
          {/* the road home, dashed, with the distance on it */}
          <path d="M120 196 C 190 178 250 214 330 188" fill="none" stroke={accent} strokeWidth="3" strokeDasharray="2 9" strokeLinecap="round" />
          <circle cx="330" cy="188" r="7" fill={accent} />
          <circle cx="330" cy="188" r="16" fill={accent} opacity="0.15" />
          <rect x="196" y="160" width="58" height="22" rx="11" fill={soft} />
          <text x="225" y="175" textAnchor="middle" fontSize="11" fontWeight="700" fill={ink}>50 km</text>
          {/* the gift, waiting */}
          <g transform="translate(70 108)">
            <rect x="0" y="16" width="46" height="36" rx="5" fill="#ff6c6c" />
            <rect x="-3" y="8" width="52" height="12" rx="4" fill="#ff8a8a" />
            <rect x="20" y="8" width="7" height="44" fill={lime} />
            <path d="M23 8 C 10 -6 4 6 23 8 C 42 6 36 -6 23 8Z" fill={lime} />
          </g>
        </g>
      )}

      {motif === "clock" && (
        <g>
          <circle cx="200" cy="112" r="56" fill={soft} />
          <circle cx="200" cy="112" r="56" fill="none" stroke={accent} strokeWidth="5" strokeDasharray="88 264" strokeLinecap="round" transform="rotate(-90 200 112)" />
          <path d="M200 112 V80 M200 112 L224 123" stroke={ink} strokeWidth="5" strokeLinecap="round" />
          <circle cx="200" cy="112" r="5" fill={ink} />
          <rect x="246" y="98" width="88" height="24" rx="12" fill={lime} />
          <text x="290" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#000">2–3 hours</text>
        </g>
      )}

      {motif === "phone" && (
        <g>
          <rect x="146" y="44" width="108" height="196" rx="20" fill={dark ? "#0b0c14" : ink} />
          <rect x="153" y="51" width="94" height="182" rx="14" fill={soft} />
          {[78, 118, 158].map((y, i) => (
            <g key={y} opacity={1 - i * 0.28}>
              <rect x="162" y={y} width="76" height="30" rx="8" fill={dark ? "#2b2e44" : "#eef0fe"} />
              <rect x="170" y={y + 8} width="40" height="5" rx="2.5" fill={accent} />
              <rect x="170" y={y + 18} width="56" height="4" rx="2" fill={dark ? "#555a7a" : "#c7ccf6"} />
            </g>
          ))}
          <circle cx="292" cy="96" r="20" fill={lime} />
          <text x="292" y="101" textAnchor="middle" fontSize="14" fontWeight="800" fill="#000">₹</text>
          <path d="M108 128 q 14 -18 28 0 q -14 18 -28 0Z" fill="none" stroke={accent} strokeWidth="4" />
          <circle cx="122" cy="128" r="5" fill={accent} />
        </g>
      )}

      {motif === "rain" && (
        <g>
          <path d="M140 120 a34 34 0 0 1 66 -10 a26 26 0 0 1 48 16 a22 22 0 0 1 -4 44 h-104 a26 26 0 0 1 -6 -50Z" fill={soft} />
          {[150, 180, 210, 240].map((x, i) => (
            <path key={x} d={`M${x} ${196 + (i % 2) * 6} l-8 18`} stroke={accent} strokeWidth="4" strokeLinecap="round" />
          ))}
        </g>
      )}

      {motif === "team" && (
        <g>
          <rect x="112" y="150" width="176" height="16" rx="8" fill={soft} />
          {[140, 200, 260].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy="104" r="16" fill={i === 1 ? accent : soft} />
              <rect x={x - 22} y="124" width="44" height="30" rx="14" fill={i === 1 ? accent : soft} />
            </g>
          ))}
          <rect x="164" y="56" width="72" height="26" rx="8" fill={lime} />
          <rect x="176" y="66" width="48" height="6" rx="3" fill="#000" opacity="0.6" />
        </g>
      )}
    </svg>
  );
}

export function ScenePlaceholder({
  motif,
  label,
  tone = "light",
  className = "",
}: {
  motif: Motif;
  /** what the real image will show */
  label: string;
  tone?: Tone;
  className?: string;
}) {
  return (
    <figure
      className={`relative overflow-hidden rounded-[var(--radius-tile)] ${
        tone === "dark" ? "ring-1 ring-white/10" : "ring-1 ring-[#e1e5fb]"
      } ${className}`}
    >
      <SceneArt motif={motif} tone={tone} />
      <figcaption className="absolute inset-x-[12px] bottom-[12px] flex">
        <Chip kind="Scene" label={label} tone={tone} />
      </figcaption>
    </figure>
  );
}

/** A phone or browser, drawn as a skeleton, waiting for its screenshot. */
export function ShotPlaceholder({
  kind = "phone",
  label,
  src,
  alt,
  tone = "light",
  className = "",
}: {
  kind?: "phone" | "browser";
  /** The real screen, once there is one: it replaces the skeleton. */
  src?: string | null;
  alt?: string;
  label: string;
  tone?: Tone;
  className?: string;
}) {
  const dark = tone === "dark";

  if (src && kind === "phone") {
    return (
      <div
        className={`relative aspect-[9/19.5] overflow-hidden rounded-[26px] border-[5px] border-ink bg-white shadow-[0_26px_50px_-28px_rgba(0,0,0,0.45)] ${className}`}
      >
        <Image src={src} alt={alt ?? label} fill sizes="(min-width: 1024px) 260px, 200px" className="object-cover object-top" />
      </div>
    );
  }
  const block = dark ? "bg-white/10" : "bg-[#eef0f6]";
  const line = dark ? "bg-white/15" : "bg-[#e3e6ef]";

  if (kind === "browser") {
    return (
      <figure className={`relative flex flex-col overflow-hidden rounded-[14px] border border-shell-border bg-white shadow-[0_22px_48px_-26px_rgba(0,0,0,0.35)] ${className}`}>
        <div className="flex items-center gap-[6px] border-b border-shell-border px-[12px] py-[9px]">
          {["#ff6058", "#ffbd2e", "#29ca41"].map((c) => (
            <span key={c} className="size-[8px] rounded-full" style={{ background: c }} />
          ))}
          <span className="ml-[10px] h-[14px] flex-1 rounded-full bg-[#f1f2f6]" />
        </div>
        <div className="grid flex-1 grid-cols-[1.1fr_1fr] gap-[12px] p-[16px]">
          <div className="flex flex-col gap-[10px]">
            <span className="h-[80px] rounded-[10px] bg-[linear-gradient(135deg,#eef0fe,#dfe7fb)]" />
            <span className="h-[46px] rounded-[10px] border border-[#ffd0cc] bg-white" />
            <span className={`h-[8px] w-[70%] rounded-full ${line}`} />
            <span className={`h-[8px] w-[50%] rounded-full ${line}`} />
          </div>
          <div className="flex flex-col gap-[10px]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex items-center gap-[8px]">
                <span className={`size-[10px] shrink-0 rounded-full ${i < 2 ? "bg-[#1aa864]" : line}`} />
                <span className={`h-[8px] flex-1 rounded-full ${line}`} />
              </span>
            ))}
          </div>
        </div>
        <figcaption className="absolute inset-0 grid place-items-center p-[16px]">
          <Chip kind="Screen" label={label} tone="light" />
        </figcaption>
      </figure>
    );
  }

  return (
    <figure
      className={`relative aspect-[9/19.5] overflow-hidden rounded-[30px] border-[5px] ${
        dark ? "border-[#2a2c3a] bg-[#16171f]" : "border-ink bg-white"
      } shadow-[0_26px_50px_-28px_rgba(0,0,0,0.45)] ${className}`}
    >
      <span aria-hidden className="absolute top-[8px] left-1/2 z-10 h-[16px] w-[34%] -translate-x-1/2 rounded-full bg-black" />
      <div aria-hidden className="flex h-full flex-col">
        {/* map */}
        <div className="relative h-[34%] bg-[linear-gradient(160deg,#e9f1fb,#dbe6f7)]">
          <svg viewBox="0 0 100 60" className="absolute inset-0 size-full" preserveAspectRatio="none">
            <path d="M12 44 L34 30 L56 38 L84 16" fill="none" stroke="#9aa6c4" strokeWidth="1.4" strokeDasharray="1 3" strokeLinecap="round" />
            <circle cx="12" cy="44" r="2.6" fill="#4b7bec" />
            <circle cx="84" cy="16" r="3.4" fill="#ee4d4d" />
          </svg>
        </div>
        {/* tracking card */}
        <div className="-mt-[12px] flex flex-1 flex-col gap-[8%] rounded-t-[16px] bg-white px-[8%] pt-[8%]">
          <div className="flex flex-col gap-[8px] rounded-[12px] border border-[#ffd0cc] p-[10%]">
            <span className={`h-[6px] w-[50%] rounded-full ${line}`} />
            <span className="h-[12px] w-[62%] rounded-[4px] bg-[#1b1d2b]" />
            <span className={`mt-[6px] h-[6px] w-[70%] rounded-full ${line}`} />
          </div>
          <span className={`h-[22px] rounded-full ${block}`} />
          <div className="flex flex-col gap-[10px]">
            {[0, 1, 2, 3].map((i) => (
              <span key={i} className="flex items-center gap-[8px]">
                <span className={`size-[8px] shrink-0 rounded-full ${i < 2 ? "bg-[#1aa864]" : line}`} />
                <span className={`h-[6px] rounded-full ${line}`} style={{ width: `${70 - i * 10}%` }} />
              </span>
            ))}
          </div>
        </div>
      </div>
      <figcaption className="absolute inset-x-[8px] bottom-[14%] flex justify-center">
        <Chip kind="Screen" label={label} tone="light" />
      </figcaption>
    </figure>
  );
}

/** A figure still to be filled in: dashed, so it can never pass for data. */
export function Tbd({ children = "xx", tone = "light" }: { children?: React.ReactNode; tone?: Tone }) {
  return (
    <span
      title="Placeholder: add the real figure"
      className={`inline-block rounded-[8px] border-2 border-dashed px-[0.18em] leading-[1.05] ${
        tone === "dark" ? "border-white/45 text-white/75" : "border-accent/45 text-accent/80"
      }`}
    >
      {children}
    </span>
  );
}
