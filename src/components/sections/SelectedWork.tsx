"use client";

import { useEffect, useRef, useState } from "react";
import { BannerCard } from "@/components/BannerCard";
import { SectionLabel } from "@/components/SectionLabel";
import { projects } from "@/content/projects";
import { AppHighlights } from "./AppHighlights";

function ScrollReveal({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    // Reveal once and stay revealed. Setting `visible` to isIntersecting in
    // both directions meant a card scrolling out of the top edge flipped back
    // to its hidden pose the instant it fell under the threshold, so any small
    // scroll around that line made it flicker.
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setVisible(true);
        observer.disconnect();
      },
      // any sliver counts, so the first card peeking in under the hero on a
      // phone is already drawn rather than a blank gap
      { threshold: 0 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={
        visible
          ? "animate-[scrollReveal_600ms_cubic-bezier(.22,1,.36,1)_both]"
          : "opacity-0 translate-y-[40px] scale-[0.96] transition-[opacity,transform] duration-300"
      }
    >
      {children}
    </div>
  );
}

export function SelectedWork() {
  return (
    <section id="work" className="flex flex-col gap-5">
      <SectionLabel>Selected Works</SectionLabel>

      <div className="flex flex-col gap-[32px]">
        {projects.map((project) => (
          <ScrollReveal key={project.id}>
            <BannerCard project={project} />
          </ScrollReveal>
        ))}
      </div>

      <div className="mt-[16px] sm:mt-[28px]">
        <AppHighlights />
      </div>
    </section>
  );
}
