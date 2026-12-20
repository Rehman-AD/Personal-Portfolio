"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";

/** Tinted name fitted inside the footer. Letters rise one by one as you reach the bottom,
 *  and sink back when you scroll up. */
export default function FooterName({ name }: { name: string }) {
  const box = useRef<HTMLDivElement>(null);
  const word = useRef<HTMLSpanElement>(null); // split this inner span so the letters stay on one line
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced || !word.current) return;
      SplitText.create(word.current, {
        type: "chars",
        mask: "chars",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 100,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: box.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 },
          }),
      });
    },
    { dependencies: [ready] },
  );

  return (
    <div className="footer-giant" ref={box} aria-hidden="true">
      <span ref={word}>{name}</span>
    </div>
  );
}
