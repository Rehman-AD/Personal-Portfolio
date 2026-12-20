"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { scrollToId, useSmooth } from "./SmoothScroll";
import { site } from "@/content/site";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced) return;

      // Entrance: photo rises in, headline lines slide up out of a mask.
      gsap.from(".hero-photo", { yPercent: 8, opacity: 0, scale: 0.96, duration: 1.6, ease: "expo.out" });
      SplitText.create(".hero-grid h1", {
        type: "lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, { yPercent: 110, duration: 1.2, stagger: 0.12, ease: "expo.out", delay: 0.15 }),
      });
      gsap.from(".hero-grid p, .hero-grid .row", { y: 24, opacity: 0, duration: 1, stagger: 0.08, delay: 0.5 });

      // Mouse: photo and the giant name drift in opposite directions for a sense of depth.
      const px = gsap.quickTo(".hero-photo-inner", "x", { duration: 0.9, ease: "power3" });
      const py = gsap.quickTo(".hero-photo-inner", "y", { duration: 0.9, ease: "power3" });
      const pr = gsap.quickTo(".hero-photo-inner", "rotation", { duration: 0.9, ease: "power3" });
      const gx = gsap.quickTo(".giant-inner", "x", { duration: 1.2, ease: "power3" });
      const move = (e: PointerEvent) => {
        const mx = e.clientX / innerWidth - 0.5;
        const my = e.clientY / innerHeight - 0.5;
        px(mx * 26);
        py(my * 14);
        pr(mx * 2);
        gx(mx * -40);
      };
      window.addEventListener("pointermove", move);

      // Scroll: photo sinks slower than the page and grows slightly; the name drifts down behind it.
      const st = { trigger: ref.current, start: "top top", end: "bottom top", scrub: true };
      gsap.to(".hero-photo", { yPercent: 14, scale: 1.05, ease: "none", scrollTrigger: st });
      gsap.to(".giant", { yPercent: 40, ease: "none", scrollTrigger: { ...st } });
      gsap.to(".hero-grid", { yPercent: -12, opacity: 0.2, ease: "none", scrollTrigger: { ...st } });

      return () => window.removeEventListener("pointermove", move);
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <header className="hero" ref={ref} id="top">
      <div className="giant" aria-hidden="true"><span className="giant-inner">{site.name}</span></div>
      <div className="hero-photo">
        <div className="hero-photo-inner">
          <Image src="/images/rehman-hero-studio.webp" alt={`Portrait of ${site.name} in a dark turtleneck`} fill priority sizes="(max-width: 760px) 90vw, 45vw" />
        </div>
      </div>
      <div className="hero-grid">
        <div>
          <p className="side">
            {site.available && <span><span className="dot" /><strong>Available for new projects</strong> · </span>}
            {site.location}
          </p>
          <h1>{site.headline}</h1>
          <p>{site.intro}</p>
          <div className="row">
            <a className="cta" href="#work" onClick={(e) => { e.preventDefault(); scrollToId("work"); }}>See my work →</a>
            <a className="cta ghost" href="#contact" onClick={(e) => { e.preventDefault(); scrollToId("contact"); }}>Get in touch</a>
          </div>
        </div>
      </div>
    </header>
  );
}
