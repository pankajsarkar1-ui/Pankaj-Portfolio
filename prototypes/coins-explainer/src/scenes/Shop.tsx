import { useCurrentFrame } from "remotion";
import { CUT, on } from "../cues";
import { Canvas, Draw, FAINT, GOLD, INOUT, jolt, Label, NAVY, Parcel, SOFT, spring, t, WHITE } from "../kit";
import { layout } from "../layout";

/** A shop front: awning, door and window, as plain geometry. */
const Shop = ({ x, y, p }: { x: number; y: number; p: (late: number) => number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Draw p={p(0)} d="M20 -130V0H240V-130" />
    <Draw p={p(5)} d="M30 -210H230L260 -140H0Z" />
    <Draw p={p(10)} d="M0 -140C0 -108 52 -108 52 -140C52 -108 104 -108 104 -140C104 -108 156 -108 156 -140C156 -108 208 -108 208 -140C208 -108 260 -108 260 -140" />
    <Draw p={p(13)} d="M156 0V-82H212V0" />
    <Draw p={p(15)} d="M48 -82H126V-32H48Z" />
  </g>
);

/** Where the goods go: a plain house with a door. */
const House = ({ x, y, p }: { x: number; y: number; p: (late: number) => number }) => (
  <g transform={`translate(${x} ${y})`}>
    <Draw p={p(4)} d="M22 -118V0H218V-118" />
    <Draw p={p(9)} d="M0 -104L120 -206L240 -104" />
    <Draw p={p(14)} d="M92 0V-76H148V0" />
  </g>
);

/** `speed` runs from 0 to 1: the load leans back, the wheels turn and lines trail behind. */
const Truck = ({ x, y, speed }: { x: number; y: number; speed: number }) => (
  <g transform={`translate(${x} ${y})`}>
    {[-112, -78, -48].map((ly, i) => (
      <path key={ly} d={`M${-22 - i * 12} ${ly}h${-speed * (110 - i * 22)}`} stroke={WHITE} strokeWidth={4} strokeLinecap="round" opacity={Math.max(0, speed - 0.25) * 0.5} />
    ))}
    <g transform={`rotate(${-speed * 2.4} 46 -22) translate(0 ${Math.sin(x / 17) * 2.2 * speed})`}>
      <path d="M0 -130H150V-26H0ZM150 -92H196L222 -58V-26H150Z" fill={NAVY} stroke={WHITE} strokeWidth={5} strokeLinejoin="round" />
      <path d="M166 -78H190L204 -58H166Z" fill="none" stroke={WHITE} strokeWidth={4} strokeLinejoin="round" />
      <Parcel cx={75} cy={-76} r={34} />
    </g>
    {[46, 178].map((cx) => (
      <g key={cx} transform={`translate(${cx} -22) rotate(${(x / 20) * 57.3})`}>
        <circle r={20} fill={NAVY} stroke={WHITE} strokeWidth={5} />
        <path d="M-9 0H9M0 -9V9" stroke={WHITE} strokeWidth={4} strokeLinecap="round" />
      </g>
    ))}
  </g>
);

/** The first trip takes its time; after that the weeks fly by. */
const TRIPS = [
  { from: 20, to: 62 },
  { from: 64, to: 94 },
  { from: 95, to: 121 },
  { from: 122, to: on("shop", "trip") + 4 },
];

/** A shop books the same trip, week after week. */
export const ShopScene = ({ tall }: { tall: boolean }) => {
  const frame = useCurrentFrame();
  const { W, H } = layout(tall);
  const ground = tall ? 820 : 690;
  const left = tall ? 50 : 250;
  const right = tall ? 790 : 1430;
  const slot = tall ? 220 : 290;

  const i = Math.max(0, TRIPS.findLastIndex((trip) => frame >= trip.from));
  const trip = TRIPS[i];
  // it pulls out from behind the shop and goes in behind the house
  const a = left + 10;
  const b = right + 24;
  const where = (f: number) => t(f, trip.from, trip.to, a, b, INOUT);
  const speed = Math.min(1, Math.abs(where(frame + 0.5) - where(frame - 0.5)) / 60);
  const draw = (late: number) => t(frame, late * 0.8, 20 + late, 0, 1, INOUT);
  const pan = t(frame, CUT.phones, CUT.phones + 28, 0, 1, INOUT);

  return (
    <div style={{ position: "absolute", inset: 0, translate: `${-pan * W}px 0` }}>
      <Canvas w={W} h={H}>
        <defs>
          <clipPath id="road">
            <rect x={left + 243} y={0} width={right + 19 - left - 243} height={H} />
          </clipPath>
        </defs>
        <Draw p={draw(0)} d={`M${left - (tall ? 20 : 60)} ${ground}H${right + (tall ? 260 : 300)}`} stroke={FAINT} />
        <Shop x={left} y={ground} p={draw} />
        <g transform={`translate(0 ${TRIPS.reduce((sum, x) => sum + jolt(frame, x.to - 6) * -7, 0)})`}>
          <House x={right} y={ground} p={draw} />
        </g>
        <g clipPath="url(#road)">
          <Truck x={where(frame)} y={ground} speed={speed} />
        </g>
      </Canvas>
      {TRIPS.map((done, n) => {
        const at = done.to - 8;
        const x = W / 2 + (n - 1.5) * slot;
        return (
          <div key={n}>
            <Label x={x} y={tall ? 330 : 250} size={tall ? 38 : 36} color={SOFT} opacity={t(frame, at, at + 8)} width={300}>
              Week {n + 1}
            </Label>
            <Label x={x} y={(tall ? 396 : 316) + (1 - spring(frame, at, 0.4, 0.62)) * 34} size={tall ? 68 : 72} weight={700} color={GOLD} opacity={t(frame, at, at + 6)} width={300}>
              ₹300
            </Label>
          </div>
        );
      })}
    </div>
  );
};
