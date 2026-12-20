"use client";

import { useRef } from "react";
import { gsap, SplitText, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";

/** Heading whose words rise out of a mask as it scrolls into view, and sink back when you scroll up past it. */
export function RevealHeading({ children, className, as: Tag = "h2" }: { children: React.ReactNode; className?: string; as?: "h1" | "h2" }) {
  const ref = useRef<HTMLHeadingElement>(null);
  const { ready, reduced } = useSmooth();
  useGSAP(
    () => {
      if (!ready || reduced || !ref.current) return;
      SplitText.create(ref.current, {
        type: "words,lines",
        mask: "lines",
        linesClass: "split-line",
        autoSplit: true,
        onSplit: (self) =>
          gsap.from(self.words, {
            yPercent: 110,
            duration: 1,
            stagger: 0.04,
            ease: "expo.out",
            scrollTrigger: { trigger: ref.current, start: "top 85%", toggleActions: "play none none reverse" },
          }),
      });
    },
    { dependencies: [ready] },
  );
  return <Tag ref={ref} className={className}>{children}</Tag>;
}

/** Children rise in one after another as the group scrolls into view. */
export function RevealGroup({ children, className, selector = ":scope > *" }: { children: React.ReactNode; className?: string; selector?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { ready, reduced } = useSmooth();
  useGSAP(
    () => {
      if (!ready || reduced || !ref.current) return;
      gsap.from(ref.current.querySelectorAll(selector), {
        y: 40,
        opacity: 0,
        duration: 0.9,
        stagger: 0.1,
        scrollTrigger: { trigger: ref.current, start: "top 88%", toggleActions: "play none none reverse" },
      });
    },
    { dependencies: [ready] },
  );
  return <div ref={ref} className={className}>{children}</div>;
}
