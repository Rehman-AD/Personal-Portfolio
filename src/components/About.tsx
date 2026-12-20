"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";
import { RevealHeading } from "./Reveal";
import { about } from "@/content/site";

export default function About() {
  const ref = useRef<HTMLElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced) return;
      const st = { trigger: ".portrait", start: "top bottom", end: "center center", scrub: 0.6 };
      // Portrait rises and grows into place; scrolling up sinks it back. It never leaves its frame.
      gsap.fromTo(".portrait img", { y: "8%", scale: 0.9 }, { y: "0%", scale: 1, ease: "none", scrollTrigger: st });
      gsap.fromTo(".portrait", { rotate: -2, scale: 0.96 }, { rotate: 0, scale: 1, ease: "none", scrollTrigger: { ...st } });

      // Lead paragraph darkens word by word as you read down.
      // GSAP can't tween CSS variables or color-mix() results, so read the real colours
      // from the page and turn them into plain rgb() by painting one pixel.
      const lead = ref.current!.querySelector(".lead")!;
      const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true })!;
      const toRgb = (css: string) => {
        ctx.clearRect(0, 0, 1, 1);
        ctx.fillStyle = css;
        ctx.fillRect(0, 0, 1, 1);
        const [r, g, b] = ctx.getImageData(0, 0, 1, 1).data;
        return `rgb(${r}, ${g}, ${b})`;
      };
      const ink = toRgb(getComputedStyle(lead).color);
      const mute = toRgb(getComputedStyle(lead.nextElementSibling ?? lead).color);
      SplitText.create(".lead", {
        type: "words",
        autoSplit: true,
        onSplit: (self) =>
          gsap.fromTo(self.words, { color: mute }, {
            color: ink, stagger: 0.05, ease: "none",
            scrollTrigger: { trigger: ".lead", start: "top 80%", end: "bottom 45%", scrub: true },
          }),
      });
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <section className="about band" id="about" ref={ref}>
      <div className="wrap">
        <figure className="portrait">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/rehman-about-navy-tee.webp" alt="Portrait in a navy t-shirt, looking into the distance" loading="lazy" />
          <figcaption>Off the clock</figcaption>
        </figure>
        <div>
          <RevealHeading className="h2">About me</RevealHeading>
          <p className="lead">{about.lead}</p>
          <p style={{ color: "var(--mute)", margin: 0 }}>{about.body}</p>
          <div className="facts">
            {about.facts.map((f) => (
              <div key={f.title}><b>{f.title}</b><span>{f.text}</span></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
