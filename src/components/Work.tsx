"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";
import { RevealHeading } from "./Reveal";
import { projects } from "@/content/projects";

/** Pinned section: scrolling down slides the project cards left, scrolling up brings them back. */
export default function Work() {
  const ref = useRef<HTMLElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const { ready, reduced } = useSmooth();

  useGSAP(
    () => {
      if (!ready || reduced || !rail.current) return;
      const r = rail.current;
      const dist = () => Math.max(r.scrollWidth - innerWidth, 0);
      const st = { trigger: ref.current, start: "top top", end: () => "+=" + dist(), scrub: 1 };
      gsap.to(r, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: { ...st, pin: true, anticipatePin: 1, invalidateOnRefresh: true, onUpdate: (s) => gsap.set(".prog i", { scaleX: s.progress }) },
      });
      // covers drift slightly against the card for depth (placeholder mock UIs where there's no cover yet)
      const depth = gsap.utils.toArray<HTMLElement>(".shot .cover, .shot .ui");
      if (depth.length) gsap.fromTo(depth, { yPercent: 4 }, { yPercent: -4, ease: "none", scrollTrigger: { ...st } });
    },
    { scope: ref, dependencies: [ready] },
  );

  return (
    <section className="work band" id="work" ref={ref} data-dark>
      <div className="head">
        <div>
          <RevealHeading>Selected work</RevealHeading>
        </div>
        <div className="prog" aria-hidden="true"><i /></div>
      </div>
      <div className={`rail${reduced ? " static" : ""}`} ref={rail}>
        {projects.map((p) => (
          <Link className="card" key={p.slug} href={`/work/${p.slug}`}>
            <div className="shot" style={{ ["--c" as string]: p.color }}>
              {p.cover ? (
                <Image className={`cover ${p.cover.fit ?? "cover"}`} src={p.cover.src} alt={p.cover.alt} fill sizes="(max-width: 760px) 82vw, 520px" />
              ) : (
                <div className="ui"><i /><u><s /><s /></u></div>
              )}
              {p.platform && <span className="badge">{p.platform}</span>}
            </div>
            <div className="body">
              <h3>{p.title}</h3>
              <p>{p.summary}</p>
              <div className="tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
              <span className="more">Read case study →</span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
