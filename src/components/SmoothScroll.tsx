"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollSmoother, ScrollTrigger, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Nav from "./Nav";

type Ctx = { ready: boolean; reduced: boolean };
const SmoothCtx = createContext<Ctx>({ ready: false, reduced: false });

/** Sections call this and only build their ScrollTriggers once `ready` is true,
 *  so ScrollSmoother always exists first (GSAP requires that order). */
export const useSmooth = () => useContext(SmoothCtx);

/** Scroll to a section id, using ScrollSmoother when it is active. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const smoother = ScrollSmoother.get();
  if (smoother) smoother.scrollTo(el, true, "top 88px");
  else el.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
}

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<Ctx>({ ready: false, reduced: false });
  const pathname = usePathname();
  const first = useRef(true);

  useGSAP(() => {
    const reduced = prefersReducedMotion();
    if (!reduced) {
      ScrollSmoother.create({
        wrapper: "#smooth-wrapper",
        content: "#smooth-content",
        smooth: 1.1, // seconds the content takes to catch up with the scrollbar
        effects: true, // enables data-speed / data-lag parallax attributes
        smoothTouch: 0.1,
      });
    }
    setState({ ready: true, reduced });
  }, []);

  // After every section has built its triggers: order them by page position and measure once.
  useEffect(() => {
    if (!state.ready) return;
    const id = requestAnimationFrame(() => {
      ScrollTrigger.sort();
      ScrollTrigger.refresh();
      if (first.current && location.hash) scrollToId(location.hash.slice(1));
      first.current = false;
    });
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener("load", onLoad);
    document.fonts?.ready.then(onLoad);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("load", onLoad);
    };
  }, [state.ready, pathname]);

  // New page: start at the top.
  useEffect(() => {
    if (first.current) return;
    const smoother = ScrollSmoother.get();
    if (smoother) smoother.scrollTo(0, false);
    else window.scrollTo(0, 0);
    gsap.delayedCall(0.05, () => ScrollTrigger.refresh());
  }, [pathname]);

  return (
    <SmoothCtx.Provider value={state}>
      {/* fixed elements must live outside the smoothed content */}
      <Nav />
      <div id="smooth-wrapper">
        <div id="smooth-content">{children}</div>
      </div>
    </SmoothCtx.Provider>
  );
}
