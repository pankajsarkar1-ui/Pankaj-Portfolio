import { useCurrentFrame } from "remotion";
import { CUT, on, START } from "../cues";
import { Canvas, CORAL, Draw, GOLD, hex, INK, INOUT, Label, Leave, LINE, MINT, mix, MUTED, PAPER, SKY, spring, STONE, t } from "../kit";
import { layout } from "../layout";

/** Coins each ₹300 booking earns at 3 per ₹100. */
const PER = 9;
/** When each booking comes in: quicker each time. */
const BOOKINGS = [-4, 15, 30];

/** How it works: bookings drop coins in a jar, and at checkout the coins come off the price. */
export const EarnScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const l = layout(tall);
  const { phone, jar, card } = l;
  const rise = (at: number, by = 50) => {
    const p = spring(frame, at, 0.5, 0.8);
    return { opacity: Math.min(1, p * 1.6), translate: `0 ${(1 - p) * by}px` };
  };

  const at = BOOKINGS.map((d) => START.earn + d);
  const landed = at.filter((a) => frame >= a + 20).length;
  const bump = landed ? spring(frame, at[landed - 1] + 20, 0.3, 0.5) : 1;
  const mouth = { x: jar.x, y: jar.base - jar.h + 36 };
  const row = (i: number) => phone.top + 150 + i * 116;

  // checkout
  const flip = on("spend", "money") - 6;
  const knob = spring(frame, flip, 0.32, 0.7);
  const off = on("spend", "off");
  const newPrice = spring(frame, off, 0.4, 0.62);
  const cardTop = card.y - 210;

  return (
    <>
      <Leave at={CUT.spend}>
        {/* the phone, with bookings coming in */}
        <div style={{ position: "absolute", left: phone.x - phone.w / 2, top: phone.top, width: phone.w, height: phone.h, borderRadius: 46, boxShadow: `0 12px 0 ${STONE}`, background: PAPER, ...rise(CUT.earn + 2) }}>
          <div style={{ position: "absolute", left: "50%", top: 16, width: 90, height: 10, marginLeft: -45, borderRadius: 9, background: LINE }} />
          <div style={{ position: "absolute", left: 30, top: 58, fontSize: 30, fontWeight: 700, color: INK }}>My bookings</div>
        </div>
        <Canvas w={l.W} h={l.H}>
          {at.map((a, i) => {
            const p = spring(frame, a, 0.42, 0.78);
            const y = row(i);
            const left = phone.x - phone.w / 2 + 22;
            return (
              <g key={i} opacity={Math.min(1, p * 1.8)} transform={`translate(0 ${(1 - p) * 26})`}>
                <rect x={left} y={y - 42} width={phone.w - 44} height={84} rx={18} fill={SKY.light} />
                <rect x={left + 16} y={y - 20} width={40} height={30} rx={5} fill={PAPER} />
                <circle cx={left + 26} cy={y + 16} r={6} fill={PAPER} />
                <circle cx={left + 48} cy={y + 16} r={6} fill={PAPER} />
                <text x={left + 72} y={y - 4} fontSize={24} fontWeight={700} fill={INK}>
                  Truck booking
                </text>
                <text x={left + 72} y={y + 26} fontSize={22} fontWeight={500} fill={MUTED}>
                  ₹300
                </text>
                <circle cx={left + phone.w - 80} cy={y} r={17} fill={MINT.deep} opacity={t(frame, a + 6, a + 10)} />
                <path d={`M${left + phone.w - 88} ${y}l6 6 11-12`} fill="none" stroke={PAPER} strokeWidth={4} strokeLinecap="round" strokeLinejoin="round" opacity={t(frame, a + 6, a + 10)} />
              </g>
            );
          })}

          {/* the jar */}
          <g style={rise(CUT.earn + 8)} filter="url(#grain)">
            <path
              d={`M${jar.x - jar.w / 2 + 20} ${jar.base - jar.h + 40}Q${jar.x - jar.w / 2} ${jar.base - jar.h + 60} ${jar.x - jar.w / 2} ${jar.base - jar.h + 110}V${jar.base - 30}Q${jar.x - jar.w / 2} ${jar.base} ${jar.x - jar.w / 2 + 30} ${jar.base}H${jar.x + jar.w / 2 - 30}Q${jar.x + jar.w / 2} ${jar.base} ${jar.x + jar.w / 2} ${jar.base - 30}V${jar.base - jar.h + 110}Q${jar.x + jar.w / 2} ${jar.base - jar.h + 60} ${jar.x + jar.w / 2 - 20} ${jar.base - jar.h + 40}Z`}
              fill={MINT.light}
              opacity={0.85}
              strokeLinejoin="round"
            />
            <rect x={jar.x - jar.w / 2 + 12} y={jar.base - jar.h + 8} width={jar.w - 24} height={34} rx={10} fill={CORAL.deep} />
            {/* the pile: three coins a booking */}
            {Array.from({ length: 9 }, (_, k) => {
              const b = Math.floor(k / 3);
              const p = t(frame, at[b] + 20 + (k % 3) * 2, at[b] + 26 + (k % 3) * 2);
              const col = [-1, 0, 1, -0.5, 0.5, 1.5, -1.5, 0, 1][k];
              const r = jar.w * 0.11;
              const cx = jar.x + col * r * 1.9;
              const cy = jar.base - 34 - b * r * 1.6 - (k % 2) * 4;
              return (
                <g key={k} opacity={p} transform={`translate(0 ${(1 - p) * -40})`}>
                  <path d={hex(cx, cy, r)} fill={GOLD.deep} strokeLinejoin="round" />
                  <path d={hex(cx, cy, r * 0.55)} fill={GOLD.light} />
                </g>
              );
            })}
          </g>

          {/* each booking's coin, on its way to the jar */}
          {at.map((a, i) => {
            const p = t(frame, a + 6, a + 20, 0, 1, INOUT);
            if (p <= 0 || p >= 1) return null;
            const from = { x: phone.x + phone.w / 2 - 58, y: row(i) };
            const x = mix(from.x, mouth.x, p);
            const y = mix(from.y, mouth.y, p) - Math.sin(p * Math.PI) * 150;
            return (
              <g key={i}>
                <path d={hex(x, y, 26)} fill={GOLD.deep} strokeLinejoin="round" />
                <path d={hex(x, y, 14)} fill={GOLD.light} />
              </g>
            );
          })}
        </Canvas>

        {/* how many coins are in the jar */}
        <div style={{ position: "absolute", left: l.jarCoin.x + 44, top: l.jarCoin.y - 32, height: 64, display: "flex", alignItems: "center", gap: 10, fontSize: 46, fontWeight: 800, color: INK, letterSpacing: "-0.02em", fontVariantNumeric: "tabular-nums", ...rise(CUT.earn + 10, 20) }}>
          <span style={{ display: "inline-block", scale: String(mix(1.12, 1, bump)), transformOrigin: "left center" }}>{landed * PER}</span>
          <span style={{ fontSize: 30, fontWeight: 600, color: MUTED }}>coins</span>
        </div>
        {at.map((a, i) => (
          <Label key={i} x={jar.x + jar.w / 2 + 34} y={mouth.y + 20 - t(frame, a + 20, a + 40) * 70} size={36} weight={800} color={MINT.deep} align="left" width={200} opacity={t(frame, a + 20, a + 24) * t(frame, a + 34, a + 42, 1, 0)}>
            +{PER}
          </Label>
        ))}
      </Leave>

      {/* checkout */}
      <Leave at={CUT.hexagon}>
        <div style={{ position: "absolute", left: card.x - card.w / 2, top: cardTop, width: card.w, height: 420, borderRadius: 32, boxShadow: `0 12px 0 ${STONE}`, background: PAPER, ...rise(CUT.spend + 2, 70) }}>
          <div style={{ position: "absolute", left: 40, top: 36, fontSize: 34, fontWeight: 800, color: INK }}>Checkout</div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 108, display: "flex", justifyContent: "space-between", fontSize: 32, fontWeight: 500, color: INK }}>
            <span>Truck booking</span>
            <span>₹300</span>
          </div>
          {/* the coins row */}
          <div style={{ position: "absolute", left: 24, right: 24, top: 190, height: 100, borderRadius: 22, background: GOLD.light, boxShadow: `0 12px 0 ${STONE}` }}>
            <div style={{ position: "absolute", left: 118, top: 0, bottom: 0, display: "flex", alignItems: "center", fontSize: 32, fontWeight: 700, color: INK }}>Use 27 coins</div>
            <div style={{ position: "absolute", right: 26, top: 26, width: 92, height: 48, borderRadius: 99, boxShadow: `0 12px 0 ${STONE}`, background: knob > 0.5 ? MINT.deep : PAPER, transition: "none" }}>
              <div style={{ position: "absolute", top: 5, left: mix(6, 48, knob), width: knob > 0 && knob < 1 ? 38 + Math.sin(knob * Math.PI) * 8 : 32, height: 32, borderRadius: 99, background: knob > 0.5 ? PAPER : INK }} />
            </div>
          </div>
          <div style={{ position: "absolute", left: 40, right: 40, top: 318, borderTop: `2.5px solid ${LINE}` }} />
          <div style={{ position: "absolute", left: 40, right: 40, top: 340, display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: 38, fontWeight: 800, color: INK }}>
            <span>To pay</span>
            <span style={{ display: "flex", alignItems: "center", gap: 18 }}>
              <span style={{ position: "relative", color: frame >= off ? MUTED : INK, fontWeight: frame >= off ? 600 : 800, fontSize: frame >= off ? 30 : 38 }}>
                ₹300
                <svg style={{ position: "absolute", left: -4, top: "50%", width: "calc(100% + 8px)", height: 6, overflow: "visible" }}>
                  <Draw p={t(frame, off - 4, off + 6)} d="M0 3H80" stroke={CORAL.deep} width={4} />
                </svg>
              </span>
              <span style={{ display: frame >= off - 2 ? "inline-block" : "none", opacity: Math.min(1, newPrice * 1.6), translate: `0 ${(1 - newPrice) * 24}px` }}>₹273</span>
            </span>
          </div>
        </div>
        {/* the saving */}
        <div
          style={{
            position: "absolute",
            left: card.x + card.w / 2 - 230,
            top: cardTop - 34,
            padding: "12px 26px",
            borderRadius: 99,
            background: CORAL.deep,
            color: PAPER,
            fontSize: 34,
            fontWeight: 800,
            boxShadow: `0 12px 0 ${STONE}`,
            opacity: Math.min(1, spring(frame, off + 6, 0.4, 0.6) * 1.8),
            scale: String(mix(0.75, 1, spring(frame, off + 6, 0.4, 0.6))),
            rotate: "-4deg",
          }}
        >
          ₹27 off
        </div>
      </Leave>
    </>
  );
};
