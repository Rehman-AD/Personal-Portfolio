"use client";

import Image from "next/image";
import { startTransition, useEffect, useRef, useState } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { useSmooth } from "./SmoothScroll";
import { RevealHeading } from "./Reveal";
import { site } from "@/content/site";

const topics = [
  { id: "project", label: "New project" },
  { id: "role", label: "Job opportunity" },
  { id: "collab", label: "Collaboration" },
  { id: "hi", label: "Just saying hi" },
];

const timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: site.timeZone });

function LocalTime() {
  const [now, setNow] = useState<string | null>(null);
  useEffect(() => {
    const tick = () => startTransition(() => setNow(timeFmt.format(Date.now())));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);
  return <b>{now ?? "--:--"}</b>;
}

export default function Contact() {
  const ref = useRef<HTMLElement>(null);
  const { ready, reduced } = useSmooth();
  const [copied, setCopied] = useState<"" | "ok" | "fail">("");
  const [status, setStatus] = useState<{ kind: "" | "ok" | "err"; text: string }>({ kind: "", text: "" });
  const [sending, setSending] = useState(false);

  useGSAP(
    () => {
      if (!ready || reduced) return;
      // Portrait rises into the centre of the glow as the section arrives; reverses on scroll up.
      const st = { trigger: ".c-photo", start: "top bottom", end: "center center", scrub: 0.8 };
      gsap.fromTo(".cut", { yPercent: 22, scale: 0.86 }, { yPercent: 0, scale: 1, ease: "none", scrollTrigger: st });
      gsap.fromTo(".glow", { scale: 0.5, opacity: 0.2 }, { scale: 1, opacity: 1, ease: "none", scrollTrigger: { ...st } });
      gsap.fromTo(".ring", { scale: 0.7, rotate: -40, opacity: 0 }, { scale: 1, rotate: 0, opacity: 1, ease: "none", scrollTrigger: { ...st } });
      gsap.from(".c-text > *:not(h2), .c-form", {
        y: 40, opacity: 0, duration: 0.9, stagger: 0.08,
        scrollTrigger: { trigger: ref.current, start: "top 70%", toggleActions: "play none none reverse" },
      });
    },
    { scope: ref, dependencies: [ready] },
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied(""), 2000);
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setSending(true);
    setStatus({ kind: "", text: "" });
    try {
      const res = await fetch("/api/contact", { method: "POST", body: new FormData(form) });
      const data = (await res.json()) as { message?: string };
      if (res.ok) {
        setStatus({ kind: "ok", text: "Thanks, your message is on its way. I'll reply soon." });
        form.reset();
      } else {
        setStatus({ kind: "err", text: data.message ?? `Couldn't send right now. Email me at ${site.email}.` });
      }
    } catch {
      setStatus({ kind: "err", text: `Couldn't send right now. Email me at ${site.email}.` });
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="contact band" id="contact" ref={ref} data-dark="night">
      <div className="wrap">
        <div className="c-text">
          <span className="pill"><span className="dot" />Open to freelance and full-time roles</span>
          <RevealHeading>Let&apos;s build something good together.</RevealHeading>
          <p>Have a project, a role or just a question? Pick a topic, write a few lines, and I&apos;ll reply within {site.replyTime}.</p>
          <button className={`mail${copied === "ok" ? " ok" : ""}`} type="button" onClick={copy} aria-label={`Copy email address ${site.email}`}>
            <span>{site.email}</span>
            <small>{copied === "ok" ? "Copied" : copied === "fail" ? "Select to copy" : "Copy"}</small>
          </button>
          <div className="meta">
            <div><LocalTime /><span>My local time, Pakistan</span></div>
            <div><b>{site.replyTime}</b><span>Usual reply time</span></div>
          </div>
          <div className="socials">
            <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zM9.5 9.75h3.8v1.5h.06c.53-1 1.83-1.8 3.77-1.8 4.03 0 4.37 2.6 4.37 5.6v5.7h-4v-5c0-1.2 0-2.75-1.7-2.75s-2.3 1.3-2.3 2.65v5.1h-4z" /></svg>
              <b>LinkedIn</b><span>Connect</span>
            </a>
            <a href={site.links.github} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.4c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z" /></svg>
              <b>GitHub</b><span>Code</span>
            </a>
            <a href={site.links.medium} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="6.8" cy="12" rx="6.3" ry="6.4" /><ellipse cx="17" cy="12" rx="3.2" ry="6" /><ellipse cx="22.1" cy="12" rx="1.2" ry="5.4" /></svg>
              <b>Medium</b><span>Writing</span>
            </a>
            <a href={site.links.x} target="_blank" rel="noopener noreferrer">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.75 3h3.07l-6.7 7.66L22 21h-6.17l-4.83-6.32L5.47 21H2.4l7.17-8.2L2 3h6.33l4.37 5.78L17.75 3zm-1.08 16.2h1.7L7.4 4.73H5.58l11.09 14.47z" /></svg>
              <b>X</b><span>Updates</span>
            </a>
          </div>
        </div>

        <div className="c-photo">
          <div className="glow" />
          <div className="ring" />
          <div className="cut">
            <Image src="/images/rehman-shalwar-kameez.webp" alt={`${site.name} in a black shalwar kameez`} fill sizes="(max-width: 720px) 90vw, 30vw" />
          </div>
        </div>

        <form className="c-form" onSubmit={submit}>
          <h3>Send a message</h3>
          <fieldset className="chips">
            <legend>What&apos;s it about?</legend>
            {topics.map((t, i) => (
              <span key={t.id} style={{ display: "contents" }}>
                <input type="radio" name="topic" id={`topic-${t.id}`} value={t.label} defaultChecked={i === 0} />
                <label htmlFor={`topic-${t.id}`}>{t.label}</label>
              </span>
            ))}
          </fieldset>
          <label className="f">Your name<input id="c-name" name="name" required maxLength={100} autoComplete="name" placeholder="Ayesha Khan" /></label>
          <label className="f">Email<input id="c-email" name="email" type="email" required maxLength={200} autoComplete="email" placeholder="you@company.com" /></label>
          <label className="f">Message<textarea id="c-msg" name="message" required maxLength={5000} placeholder="A few lines about what you have in mind" /></label>
          {/* spam trap: real people never fill this in */}
          <input className="hp" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <button className="send" type="submit" disabled={sending}>{sending ? "Sending…" : "Send message"} <span>→</span></button>
          <p className={`status${status.kind === "err" ? " err" : ""}`} role="status">{status.text}</p>
        </form>
      </div>
    </section>
  );
}
