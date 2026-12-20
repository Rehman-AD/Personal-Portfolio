"use client";

import { useRef } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";
import { skills } from "@/content/site";

/** Skills strip that runs with your scroll: faster when you scroll fast, backwards when you scroll up. */
export default function Marquee() {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced) return;
      const loop = gsap.to(".track", { xPercent: -50, ease: "none", duration: 28, repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (s) => {
          const boost = Math.min(Math.abs(s.getVelocity()) / 180, 8);
          gsap.to(loop, { timeScale: s.direction * (1 + boost), duration: 0.2, overwrite: true });
          gsap.to(loop, { timeScale: s.direction, duration: 1.2, delay: 0.25, ease: "power2.out" });
        },
      });
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <div className="marq" ref={ref} aria-label="Skills" data-dark>
      <div className="track">
        {skills.map((s) => <span key={s}>{s}</span>)}
        {/* second copy makes the loop seamless */}
        {skills.map((s) => <span key={`${s}-2`} aria-hidden="true">{s}</span>)}
      </div>
    </div>
  );
}
