import Link from "next/link";

export default function NotFound() {
  return (
    <section className="cs-hero" data-dark style={{ minHeight: "80svh" }}>
      <div className="wrap">
        <h1>Off the trail.</h1>
        <p>This page doesn&apos;t exist. Let&apos;s get you back to the start.</p>
        <p style={{ marginTop: 32 }}><Link className="cta" href="/" style={{ background: "#fff", color: "#0b0e13" }}>Back home</Link></p>
      </div>
    </section>
  );
}
