"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";

/** Giant tinted name at the foot of the page. Letters rise one by one as you reach the bottom,
 *  and sink back when you scroll up. */
export default function FooterName({ name }: { name: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced || !ref.current) return;
      SplitText.create(ref.current, {
        type: "chars",
        mask: "chars",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.chars, {
            yPercent: 100,
            stagger: 0.06,
            ease: "none",
            scrollTrigger: { trigger: ref.current, start: "top bottom", end: "bottom bottom", scrub: 0.8 },
          }),
      });
    },
    { dependencies: [ready] },
  );

  return <div className="footer-giant" ref={ref} aria-hidden="true">{name}</div>;
}
