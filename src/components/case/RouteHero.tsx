/**
 * The Order Tracking hero's picture: the product's own idea, drawn. A parcel
 * crosses Maharashtra by highway, from the pickup in Nashik (blue pin) through
 * the Nanded hub toward the drop in Wardha (red pin); the road it has covered
 * turns solid, and the promise the redesign makes (a date, and how far off it
 * is) lands beside it. It is drawn at the scale the app's map uses for a
 * cross-country parcel: cities, highways, rivers and state borders, flat and
 * pale. Places and dates are the ones on the case study's screens. City
 * positions are approximate, not surveyed. The parcel moves with SVG
 * animateMotion so it stays on the line at any size; the line draws with a
 * dash offset.
 */

/** Nashik → Aurangabad → Nanded → Yavatmal → Wardha, along the highways below */
const ROUTE =
  "M52 188 C80 193 102 199 126 205 C162 213 202 234 236 250 C256 226 274 194 290 172 C300 152 309 133 318 118";
/** how much of the route the parcel has covered, 0–1 */
const DONE = 0.7;
const EASE = "0.22 1 0.36 1";

const LAND = "#eaf4f1";
const PATCH = "#dcefe7";
const FOREST = "#cfe7d9";
const WATER = "#bfe3f2";
const HIGHWAY = "#c4cdf1";
const BORDER = "#93a0ae";

/** [x, y, name, big?, label offset] */
const CITIES: readonly [number, number, string, boolean, number, number][] = [
  [126, 205, "Aurangabad", false, -26, -8],
  [270, 122, "Amravati", false, -52, -6],
  [346, 95, "Nagpur", true, 7, -4],
  [290, 172, "Yavatmal", false, 7, 4],
  [352, 190, "Chandrapur", false, 7, 4],
  [340, 308, "Karimnagar", false, 7, 4],
  [452, 76, "Raipur", false, -10, 14],
];

export function RouteHero() {
  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-tile)]" style={{ background: LAND }}>
      <svg viewBox="0 0 480 360" className="absolute inset-0 h-full w-full" aria-hidden>
        <defs>
          <filter id="rh-pin" x="-60%" y="-60%" width="220%" height="220%">
            <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#121926" floodOpacity="0.22" />
          </filter>
        </defs>

        {/* terrain: paler and greener patches, like the app's base map */}
        <g>
          <path d="M60 40 C110 20 170 50 190 90 C150 110 90 100 60 80 Z" fill={PATCH} />
          <path d="M150 280 C200 268 240 300 220 340 C180 352 140 330 150 280 Z" fill={PATCH} />
          <path d="M380 130 C420 110 470 140 470 200 C440 230 390 210 380 170 Z" fill={FOREST} />
          <path d="M400 250 C430 240 470 262 480 300 L480 360 L410 360 C392 320 384 280 400 250 Z" fill={FOREST} />
          <path d="M-10 250 C30 240 60 270 50 310 C20 330 -10 320 -10 300 Z" fill={PATCH} />
          <path d="M220 60 C260 50 300 70 296 96 C270 108 230 100 220 60 Z" fill={PATCH} />
        </g>

        {/* rivers: the Godavari past Nanded, the Wainganga east of Nagpur */}
        <g fill="none" stroke={WATER} strokeLinecap="round">
          <path d="M-10 236 C60 228 150 252 236 262 C300 268 352 300 420 332 C452 346 478 360 490 372" strokeWidth={2.4} />
          <path d="M392 40 C388 90 380 140 372 190 C366 228 356 262 350 300" strokeWidth={1.8} />
        </g>
        <ellipse cx={200} cy={286} rx={9} ry={4} fill={WATER} transform="rotate(-20 200 286)" />

        {/* state borders */}
        <g fill="none" stroke={BORDER} strokeWidth={1.2} strokeDasharray="1.5 3.5" strokeLinecap="round">
          <path d="M150 372 C168 332 200 300 232 286 C262 272 282 262 300 232 C318 206 342 214 372 230 C392 240 412 220 430 182 C440 150 432 122 420 100 C410 80 428 50 440 -10" />
          <path d="M-10 52 C60 34 130 70 200 58 C262 48 300 70 334 54 C368 40 400 54 430 40" />
          <path d="M28 -10 C36 40 18 80 -10 104" />
        </g>

        {/* highways */}
        <g fill="none" stroke={HIGHWAY} strokeWidth={2.2} strokeLinecap="round">
          <path d="M-10 176 C20 184 36 188 52 188" />
          <path d={ROUTE} />
          <path d="M318 118 C328 108 338 100 346 95" />
          <path d="M-10 214 C60 202 150 162 270 122 C300 112 322 100 346 95 C380 90 420 82 490 68" />
          <path d="M346 95 C350 140 352 166 352 190 C348 240 342 280 340 308 C338 330 330 350 320 372" />
          <path d="M236 250 C270 270 308 294 340 308" />
          <path d="M346 95 C344 60 340 30 336 -10" />
          <path d="M52 188 C46 140 40 80 30 -10" />
          <path d="M126 205 C130 250 128 300 120 372" />
          <path d="M236 250 C236 290 230 330 226 372" />
          <path d="M340 308 C380 300 430 300 490 304" />
        </g>

        {/* state names */}
        <g fontSize={10.5} fontWeight={600} letterSpacing={2.6} fill="#7c8a99">
          <text x={24} y={340}>MAHARASHTRA</text>
          <text x={470} y={22} textAnchor="end">CHHATTISGARH</text>
          <text x={96} y={30}>MADHYA PRADESH</text>
        </g>

        {/* other cities on the way, as the app labels them */}
        <g fontSize={9.5} fontWeight={600} fill="#3d4654">
          {CITIES.map(([x, y, name, big, dx, dy]) => (
            <g key={name}>
              <circle cx={x} cy={y} r={big ? 3.6 : 2.8} fill="#fff" stroke="#3d4654" strokeWidth={1.3} />
              <text x={x + dx} y={y + dy} fontSize={big ? 12 : 9.5} fontWeight={big ? 700 : 600}>
                {name}
              </text>
            </g>
          ))}
        </g>

        {/* the road ahead, then the road covered */}
        <path d={ROUTE} fill="none" stroke="#8f9af0" strokeWidth={3} strokeDasharray="1 7" strokeLinecap="round" />
        <path
          d={ROUTE}
          pathLength={100}
          fill="none"
          stroke="#4354EE"
          strokeWidth={4}
          strokeLinecap="round"
          strokeDasharray="100"
          className="[animation:routeDraw_2.4s_cubic-bezier(.22,1,.36,1)_0.3s_both] motion-reduce:[animation:none] motion-reduce:[stroke-dashoffset:30]"
          style={{ strokeDashoffset: 100 - DONE * 100 }}
        />

        {/* the hub it passed */}
        <circle cx={236} cy={250} r={5} fill="#fff" stroke="#4354EE" strokeWidth={3} />

        {/* pickup and drop, as lollipop pins; the drop softly pulses */}
        <Pin x={52} y={188} color="#2397fa" />
        <circle cx={318} cy={97} r={11} fill="#ee1c3a" opacity={0.2} className="origin-[318px_97px] [animation:routePing_2.2s_ease-out_2.6s_infinite] motion-reduce:[animation:none]" />
        <Pin x={318} y={118} color="#ee1c3a" />

        {/* the parcel, riding the line to where it is now */}
        <g>
          <animateMotion dur="2.4s" begin="0.3s" fill="freeze" calcMode="spline" keyPoints={`0;${DONE}`} keyTimes="0;1" keySplines={EASE} path={ROUTE} />
          <circle r={13} fill="#121926" />
          <path d="M-5.5 -3.2 L0 -6.4 L5.5 -3.2 L5.5 4.2 L0 7.4 L-5.5 4.2 Z M-5.5 -3.2 L0 0 L5.5 -3.2 M0 0 V7.4" fill="none" stroke="#fff" strokeWidth={1.5} strokeLinejoin="round" />
        </g>
      </svg>

      {/* the three places on the case study's screens */}
      <Tag className="top-[30%] left-[3%]">Nashik · Picked up</Tag>
      <Tag className="top-[64%] right-[53%] max-sm:hidden">Nanded hub</Tag>
      <Tag className="top-[8%] left-[52%]" dark>
        Drop · Wardha
      </Tag>

      {/* the promise the redesign makes */}
      <div className="absolute right-[4%] bottom-[5%] flex flex-col gap-[4px] rounded-[12px] bg-white px-[10px] py-[8px] sm:rounded-[14px] shadow-[0_18px_40px_-16px_rgba(18,25,38,0.35)] [animation:heroRise_700ms_cubic-bezier(.22,1,.36,1)_2.2s_both] motion-reduce:[animation:none] sm:px-[18px] sm:py-[14px]">
        <span className="text-[10px] text-ink-body sm:text-[12px]">Expected delivery</span>
        <span className="flex items-center gap-[8px]">
          <span className="font-display text-[17px] leading-none font-bold text-ink sm:text-[26px]">28 Oct</span>
          <span className="rounded-full bg-[#e7f7ee] px-[7px] py-[2px] text-[10px] font-semibold text-[#15803d] sm:px-[8px] sm:py-[3px] sm:text-[12px]">2 days left</span>
        </span>
      </div>
    </div>
  );
}

/** A lollipop pin standing on (x, y): a ground shadow, a black stem, and a
    white disc with a coloured centre. */
function Pin({ x, y, color }: { x: number; y: number; color: string }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={7} ry={2.8} fill="#cfd6d4" />
      <rect x={x - 1.7} y={y - 14} width={3.4} height={14} rx={1.7} fill="#111" />
      <circle cx={x} cy={y - 21} r={9.5} fill="#f6f6f6" filter="url(#rh-pin)" />
      <circle cx={x} cy={y - 21} r={6.3} fill={color} />
    </g>
  );
}

function Tag({ className, dark, children }: { className: string; dark?: boolean; children: React.ReactNode }) {
  return (
    <span
      className={`absolute rounded-[8px] px-[8px] py-[4px] text-[10px] font-semibold whitespace-nowrap sm:text-[12px] ${
        dark ? "bg-[#121926] text-white" : "bg-white text-ink shadow-[0_4px_14px_-6px_rgba(18,25,38,0.3)]"
      } ${className}`}
    >
      {children}
    </span>
  );
}
