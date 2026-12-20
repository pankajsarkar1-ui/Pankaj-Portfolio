"use client";

import { useEffect, useRef, useState } from "react";

/**
 * For a muted, looping clip that plays in place. Give `ref` to the <video> and
 * set its `src` only once `near` is true: the file is fetched when the clip
 * nears the screen, and until then the poster stands in. Playback pauses off
 * screen and in a hidden tab, and prefers-reduced-motion stays on the poster.
 */
export function useInViewVideo() {
  const ref = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Runs once the clip has a source: an earlier pause() would clear the
  // element's autoplay, so playback is started here rather than left to it.
  useEffect(() => {
    const el = ref.current;
    if (!el || !near) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.pause();
      return;
    }

    let onScreen = true;
    const sync = () => {
      if (onScreen && !document.hidden) void el.play().catch(() => {});
      else el.pause();
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        onScreen = entry.isIntersecting;
        sync();
      },
      { threshold: 0.2 },
    );
    observer.observe(el);
    document.addEventListener("visibilitychange", sync);

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
    };
  }, [near]);

  return { ref, near };
}
