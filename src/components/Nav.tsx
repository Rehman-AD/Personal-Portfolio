"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";
import { scrollToId, useSmooth } from "./SmoothScroll";
import { site } from "@/content/site";

const items = [
  { id: "about", label: "About" },
  { id: "work", label: "Work" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
];

/** Floating glass header. Always fixed. A soft pill follows your mouse across the links and
 *  rests on the section you're reading; a thin line along the bottom shows how far down the page you are. */
export default function Nav() {
  const wrap = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const hl = useRef<HTMLLIElement>(null);
  const links = useRef<HTMLUListElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const { ready, reduced } = useSmooth();
  const pathname = usePathname();
  const home = pathname === "/";
  const [active, setActive] = useState<string | null>(null);
  const [open, setOpen] = useState(false);

  // Slide the highlight pill under a link (or fade it out when there's none).
  const moveTo = (id: string | null) => {
    const pill = hl.current;
    const a = id ? links.current?.querySelector<HTMLElement>(`a[data-id="${id}"]`) : null;
    if (!pill) return;
    if (!a) return void gsap.to(pill, { opacity: 0, duration: 0.25 });
    gsap.to(pill, { x: a.offsetLeft, width: a.offsetWidth, opacity: 1, duration: reduced ? 0 : 0.45, ease: "power3.out" });
  };

  useEffect(() => moveTo(active), [active]); // eslint-disable-line react-hooks/exhaustive-deps

  useGSAP(
    () => {
      if (!ready || !nav.current) return;
      const n = nav.current;

      // Reading progress along the bottom edge of the pill.
      ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (s) => gsap.set(".nav-progress", { scaleX: s.progress }),
      });

      // A touch more solid once you leave the top of the page.
      ScrollTrigger.create({ start: 60, end: "max", toggleClass: { targets: n, className: "scrolled" } });

      // Look at what is actually on screen (works through pinned sections and smooth scrolling):
      //  - what sits under the bar → light text over dark sections
      //  - what sits mid-screen → which link to highlight
      const ids = new Set(items.map((i) => i.id));
      const below = (x: number, y: number) =>
        document.elementsFromPoint(x, y).find((e) => !wrap.current?.contains(e));
      let frame = 0;
      const check = () => {
        if (frame++ % 3) return; // every third frame is plenty
        const r = n.getBoundingClientRect();
        const under = below(innerWidth / 2, r.top + r.height / 2);
        const surface = under?.closest("[data-dark]");
        n.classList.toggle("dark", !!surface);
        n.dataset.surface = surface?.getAttribute("data-dark") || ""; // "night" → wine tint, like the section below
        if (!home) return;
        const sec = below(innerWidth / 2, innerHeight * 0.45)?.closest<HTMLElement>("section[id], header[id]");
        const id = sec && ids.has(sec.id) ? sec.id : null;
        setActive((cur) => (cur === id ? cur : id));
      };
      gsap.ticker.add(check);
      return () => gsap.ticker.remove(check);
    },
    { scope: wrap, dependencies: [ready, pathname], revertOnUpdate: true },
  );

  // Mobile menu: links rise in one after another.
  useGSAP(
    () => {
      if (!open || reduced || !menu.current) return;
      gsap.from(menu.current.querySelectorAll("li, .menu-foot"), { y: 40, opacity: 0, duration: 0.6, stagger: 0.06, ease: "power3.out" });
    },
    { dependencies: [open] },
  );

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    setOpen(false);
    if (!home) return; // let the link navigate to /#id
    e.preventDefault();
    scrollToId(id);
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <header className="nav-wrap" ref={wrap}>
      <nav className={`nav${open ? " menu-open" : ""}`} ref={nav} aria-label="Main">
        <Link className="logo" href="/" onClick={() => setOpen(false)} aria-label={`${site.name}, home`}>
          <Image className="mark" src="/images/rehman-avatar.webp" alt="" width={36} height={36} priority />
          <span>{site.name}<i>.</i></span>
        </Link>

        <ul
          className="links"
          ref={links}
          onMouseLeave={() => moveTo(active)}
          onBlur={(e) => !e.currentTarget.contains(e.relatedTarget as Node) && moveTo(active)}
        >
          <li className="hl" ref={hl} aria-hidden="true" />
          {items.map((i) => (
            <li key={i.id}>
              <Link
                href={`/#${i.id}`}
                data-id={i.id}
                className={active === i.id ? "on" : undefined}
                aria-current={active === i.id ? "true" : undefined}
                onClick={go(i.id)}
                onMouseEnter={() => moveTo(i.id)}
                onFocus={() => moveTo(i.id)}
              >
                {i.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="nav-end">
          <Link className="nav-cta" href="/#contact" onClick={go("contact")}>
            {site.available && <span className="dot" aria-hidden="true" />}
            Let&apos;s talk <span className="arr" aria-hidden="true">→</span>
          </Link>
          <button className={`burger${open ? " x" : ""}`} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
        <span className="nav-progress" aria-hidden="true" />
      </nav>

      {open && (
        <div className="menu" ref={menu} role="dialog" aria-label="Menu">
          <ul>
            {[...items, { id: "contact", label: "Contact" }].map((i) => (
              <li key={i.id}><Link href={`/#${i.id}`} onClick={go(i.id)}>{i.label}</Link></li>
            ))}
          </ul>
          <div className="menu-foot">
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={site.links.medium} target="_blank" rel="noopener noreferrer">Medium</a>
            <a href={site.links.x} target="_blank" rel="noopener noreferrer">X</a>
          </div>
        </div>
      )}
    </header>
  );
}
