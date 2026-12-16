"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";

/**
 * Phone screens with parts of the UI lifted out of them: a status card, a
 * button or a map pin rises off its own screen, grows a little and floats
 * beside the phone, while the whole group drifts slowly in 3D. The pieces are
 * cut from the same export as the screen, so before they move they sit exactly
 * over their own pixels and the lift reads as the UI coming apart.
 *
 * Everything is placed in percentages: screens in % of the stage, pieces in
 * export pixels, and lifts in % of their phone's width (cqw), so the
 * composition holds at any size. Styles live in globals.css under "pop-".
 */

/** [x0, y0, x1, y1] in export pixels */
type Box = readonly [number, number, number, number];

export type PopPiece = {
  box: Box;
  /** corner radius in export pixels */
  r: number;
  /** where it ends up: offset in % of the phone's width, scale, tilt */
  to: { x: number; y: number; s?: number; rot?: number; z?: number };
  /** start somewhere else (export px), hidden, and appear as it lifts - for
      parts that live below the visible crop */
  from?: readonly [number, number];
  delay?: number;
};

export type PopScreen = {
  src: string;
  /** export size */
  w: number;
  h: number;
  alt: string;
  /** visible height from the top, in export px (defaults to a 9:19.5 phone) */
  crop?: number;
  /** placement in % of the stage */
  x: number;
  y: number;
  width: number;
  rot?: number;
  delay?: number;
  pieces?: readonly PopPiece[];
  /** a quiet label under the phone: a step number and the state */
  label?: { step: string; text: string };
};

export function PopScreens({
  screens,
  aspect,
  stageWidth,
  panel,
  priority,
  label,
  className = "",
}: {
  screens: readonly PopScreen[];
  /** stage width / height */
  aspect: number;
  /** the widest the stage gets, for image sizes */
  stageWidth: number;
  /** a coloured shape behind the phones, which they break out of */
  panel?: { className: string; top: number; bottom: number; x?: number };
  priority?: boolean;
  label?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [live, setLive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setLive(e.isIntersecting);
        if (e.isIntersecting && e.intersectionRatio >= 0.2) setShown(true);
      },
      { threshold: [0, 0.2] },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      role={label ? "group" : undefined}
      aria-label={label}
      data-in={shown}
      data-live={live}
      className={`pop-stage relative w-full ${className}`}
      style={{ aspectRatio: aspect }}
    >
      {panel ? (
        <div
          aria-hidden
          className={`absolute overflow-hidden ${panel.className}`}
          style={{ top: `${panel.top}%`, bottom: `${panel.bottom}%`, left: `${panel.x ?? 0}%`, right: `${panel.x ?? 0}%` }}
        />
      ) : null}

      <div className="pop-drift absolute inset-0">
        {screens.map((s, i) => {
          const crop = s.crop ?? Math.round((s.w * 19.5) / 9);
          const px = Math.round((s.width / 100) * stageWidth);
          const sizes = `(max-width: 640px) ${Math.round(s.width * 1.1)}vw, ${px}px`;
          return (
            <div
              key={s.src + i}
              className="pop-screen"
              style={
                {
                  left: `${s.x}%`,
                  top: `${s.y}%`,
                  width: `${s.width}%`,
                  "--rot": `${s.rot ?? 0}deg`,
                  "--d": `${s.delay ?? i * 0.12}s`,
                  zIndex: i,
                } as CSSProperties
              }
            >
              <div className="pop-glass" style={{ aspectRatio: `${s.w} / ${crop}` }}>
                <Image
                  src={s.src}
                  alt={s.alt}
                  width={s.w}
                  height={s.h}
                  sizes={sizes}
                  quality={90}
                  priority={priority}
                  className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
                />
              </div>
              {s.label ? (
                <p className="pop-label">
                  <span className="font-mono">{s.label.step}</span>
                  <b>{s.label.text}</b>
                </p>
              ) : null}

              {s.pieces?.map((p, j) => {
                const [x0, y0, x1, y1] = p.box;
                const pw = x1 - x0;
                const ph = y1 - y0;
                const [hx, hy] = p.from ?? [x0, y0];
                return (
                  <div
                    key={j}
                    aria-hidden
                    data-from={p.from ? "" : undefined}
                    className="pop-piece"
                    style={
                      {
                        left: `${(hx / s.w) * 100}%`,
                        top: `${(hy / crop) * 100}%`,
                        width: `${(pw / s.w) * 100}%`,
                        "--tx": p.to.x,
                        "--ty": p.to.y,
                        "--s": p.to.s ?? 1.06,
                        "--r": `${p.to.rot ?? 0}deg`,
                        "--tz": `${p.to.z ?? 60}px`,
                        "--d": `${p.delay ?? 0.8 + j * 0.18}s`,
                      } as CSSProperties
                    }
                  >
                    <div className="pop-float" style={{ "--fd": `${-j * 1.7}s` } as CSSProperties}>
                      <div
                        className="pop-chip"
                        style={{ aspectRatio: `${pw} / ${ph}`, borderRadius: `${(p.r / pw) * 100}% / ${(p.r / ph) * 100}%` }}
                      >
                        <Image
                          src={s.src}
                          alt=""
                          width={s.w}
                          height={s.h}
                          sizes={sizes}
                          quality={90}
                          priority={priority}
                          className="absolute h-auto max-w-none"
                          style={{
                            width: `${(s.w / pw) * 100}%`,
                            left: `${(-x0 / pw) * 100}%`,
                            top: `${(-y0 / ph) * 100}%`,
                          }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}
