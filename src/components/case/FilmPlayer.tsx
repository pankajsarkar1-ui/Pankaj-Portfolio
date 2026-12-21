"use client";

import { useEffect, useRef, useState } from "react";
import { Icon } from "./CaseIcons";

type Cut = { src: string; poster: string };

const clock = (seconds: number) => `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`;

/**
 * A captioned film with a voice-over. Browsers only autoplay video with the
 * sound off, so it starts muted while on screen, and "Play with sound" starts it
 * over from the beginning with the voice. The wide cut plays on larger screens,
 * the tall one on phones. It can be paused, scrubbed and replayed, a visitor's
 * own pause holds when they scroll back, and prefers-reduced-motion waits for
 * the play button.
 */
export function FilmPlayer({ title, wide, tall, script }: { title: string; wide: Cut; tall: Cut; script: readonly string[] }) {
  const ref = useRef<HTMLVideoElement>(null);
  const held = useRef(false);
  const [src, setSrc] = useState<string>();
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(60);
  const [sound, setSound] = useState(false);
  // once the voice has been heard, sound comes back where the film is, not from the start
  const [heard, setHeard] = useState(false);

  // The file is fetched once the player nears the screen.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setSrc(window.matchMedia("(max-width: 639px)").matches ? tall.src : wide.src);
        observer.disconnect();
      },
      { rootMargin: "400px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [tall.src, wide.src]);

  useEffect(() => {
    const el = ref.current;
    if (!el || !src) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) held.current = true;

    let onScreen = false;
    const sync = () => {
      if (!onScreen || document.hidden) el.pause();
      else if (!held.current && !el.ended) void el.play().catch(() => {});
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.5 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [src]);

  const toggle = () => {
    const el = ref.current;
    if (!el) return;
    held.current = !el.paused;
    if (el.paused) void el.play().catch(() => {});
    else el.pause();
  };

  const listen = () => {
    const el = ref.current;
    if (!el) return;
    // the story only makes sense from the start, so the voice starts it over
    el.muted = false;
    el.currentTime = 0;
    held.current = false;
    setSound(true);
    setHeard(true);
    void el.play().catch(() => {});
  };

  const mute = () => {
    const el = ref.current;
    if (!el) return;
    el.muted = sound;
    setSound(!sound);
  };

  const begun = time > 0 || playing;
  const action = playing ? "Pause" : ended ? "Play again" : "Play";

  return (
    <figure className="overflow-hidden rounded-[var(--radius-card)] bg-ink">
      <div className="relative aspect-[4/5] sm:aspect-video">
        <video
          ref={ref}
          src={src}
          muted={!sound}
          playsInline
          preload={src ? "auto" : "none"}
          aria-label={title}
          onClick={toggle}
          onPlay={() => {
            setPlaying(true);
            setEnded(false);
          }}
          onPause={() => setPlaying(false)}
          onEnded={() => setEnded(true)}
          onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
          onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
          className="absolute inset-0 size-full cursor-pointer object-contain"
        />
        {/* the poster sits on top, so each screen size gets its own cut's frame; it clears before the film's first line is drawn */}
        <picture className={`pointer-events-none absolute inset-0 transition-opacity duration-200 ${begun ? "opacity-0" : ""}`}>
          <source media="(max-width: 639px)" srcSet={tall.poster} />
          <img src={wide.poster} alt="" className="size-full object-cover" />
        </picture>
        {heard ? null : (
          <button
            type="button"
            onClick={listen}
            className="absolute top-[12px] right-[12px] flex items-center gap-[8px] rounded-full bg-ink py-[9px] pr-[16px] pl-[12px] text-[14px] font-bold text-white shadow-[0_12px_32px_-14px_rgba(18,25,38,0.55)] transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink active:scale-[0.97] sm:top-[20px] sm:right-[20px] sm:text-[15px]"
          >
            <Icon name="sound" className="size-[20px]" />
            Play with sound
          </button>
        )}
      </div>

      {/* a step lighter than the film, whose navy a browser may render a touch differently */}
      <div className="flex items-center gap-[12px] bg-white/[0.07] px-[16px] py-[12px] sm:gap-[20px] sm:px-[32px] sm:py-[16px]">
        <button
          type="button"
          onClick={toggle}
          aria-label={`${action}: ${title}`}
          className="grid size-[44px] shrink-0 place-items-center rounded-full bg-accent-lime text-ink transition-transform duration-150 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white active:scale-[0.97] [@media(hover:hover)_and_(pointer:fine)]:hover:scale-105"
        >
          <Icon name={playing ? "pause" : ended ? "reattempt" : "start"} className="size-[20px]" />
        </button>
        <figcaption className="text-[15px] font-semibold text-white max-sm:hidden">{title}</figcaption>
        <input
          type="range"
          min={0}
          max={length}
          step={0.1}
          value={Math.min(time, length)}
          onChange={(e) => {
            const to = Number(e.target.value);
            setTime(to);
            setEnded(false);
            if (ref.current) ref.current.currentTime = to;
          }}
          aria-label="Position in the film"
          aria-valuetext={`${clock(time)} of ${clock(length)}`}
          className="film-range min-w-0 flex-1"
          style={{ "--at": `${(Math.min(time, length) / length) * 100}%` } as React.CSSProperties}
        />
        <span className="shrink-0 text-[13px] text-white/75 tabular-nums">
          {clock(time)} / {clock(length)}
        </span>
        <button
          type="button"
          onClick={heard ? mute : listen}
          aria-label={sound ? "Mute the voice-over" : heard ? "Turn the voice-over back on" : "Play with sound"}
          className="grid size-[44px] shrink-0 place-items-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          <Icon name={sound ? "sound" : "muted"} className="size-[22px]" />
        </button>
      </div>

      <div className="sr-only">
        <p>The film has a voice-over and captions. They say:</p>
        {script.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </figure>
  );
}
