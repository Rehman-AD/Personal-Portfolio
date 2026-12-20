"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";

/** Pinned photo set: the centre photo settles while the side photos fly in. Scrolling up plays it backwards. */
export default function Gallery() {
  const ref = useRef<HTMLElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced) return;
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: ref.current, start: "top top", end: "+=140%", pin: true, scrub: 1, anticipatePin: 1 },
      });
      tl.from("h2", { y: 40 }, 0)
        .from(".mid", { scale: 0.6, y: "12svh", rotate: -4, duration: 0.8 }, 0)
        .from(".l", { xPercent: -160, rotate: -14, y: "10svh", duration: 0.8 }, 0.1)
        .from(".r", { xPercent: 160, rotate: 14, y: "10svh", duration: 0.8 }, 0.1)
        .to(".l", { rotate: -5, y: "3svh", duration: 0.3 }, 0.9)
        .to(".r", { rotate: 5, y: "3svh", duration: 0.3 }, 0.9)
        .to({}, { duration: 0.35 }); // short rest before the pin releases
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <section className="gallery" ref={ref} aria-label="Photos" data-dark>
      <h2>The best views come after the hardest climbs.</h2>
      <div className="frames">
        <figure className="frame side l">
          <Image src="/images/denim.jpg" alt="In a denim jacket in a courtyard below green hills" fill sizes="(max-width: 760px) 30vw, 24vw" />
        </figure>
        <figure className="frame mid">
          <Image src="/images/cliff.jpg" alt="Standing on a rock ledge above a valley with snowy peaks behind" fill sizes="(max-width: 760px) 50vw, 42vw" priority={false} />
        </figure>
        <figure className="frame side r">
          <Image src="/images/rocks.jpg" alt="Sitting on a boulder by the river, adjusting sunglasses" fill sizes="(max-width: 760px) 30vw, 24vw" />
        </figure>
      </div>
    </section>
  );
}
