"use client";

import { useInViewVideo } from "@/components/useInViewVideo";

/** A muted clip that loops in place while it is on screen. */
export function LoopClip({ src, poster, label, className = "" }: { src: string; poster: string; label: string; className?: string }) {
  const { ref, near } = useInViewVideo();
  return (
    <video
      ref={ref}
      src={near ? src : undefined}
      poster={poster}
      muted
      loop
      playsInline
      preload={near ? "auto" : "none"}
      aria-label={label}
      className={className}
    />
  );
}
