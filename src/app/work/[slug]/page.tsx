import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/content/projects";
import { RevealGroup, RevealHeading } from "@/components/Reveal";

type Params = PageProps<"/work/[slug]">["params"];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const p = getProject(slug);
  return p ? { title: p.title, description: p.summary } : {};
}

// The page frame renders straight away (instant navigation); the project itself streams in.
export default function CaseStudyPage({ params }: PageProps<"/work/[slug]">) {
  return (
    <Suspense fallback={<header className="cs-hero" data-dark style={{ minHeight: "60svh" }} />}>
      <CaseStudy params={params} />
    </Suspense>
  );
}

async function CaseStudy({ params }: { params: Params }) {
  const { slug } = await params;
  const p = getProject(slug);
  if (!p) notFound();
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  return (
    <article>
      <header className="cs-hero" data-dark>
        <div className="wrap">
          <Link className="back" href="/#work">← All work</Link>
          <RevealHeading as="h1">{p.title}</RevealHeading>
          <p>{p.summary}</p>
          <div className="cs-meta">
            <div><b>Role</b><span>{p.role}</span></div>
            <div><b>Year</b><span>{p.year}</span></div>
            {p.platform && <div><b>Type</b><span>{p.platform}</span></div>}
            <div><b>Stack</b><span>{p.tags.join(", ")}</span></div>
            {p.links?.live && <div><b>Live</b><a href={p.links.live} target="_blank" rel="noopener noreferrer">Visit site ↗</a></div>}
            {p.links?.repo && <div><b>Code</b><a href={p.links.repo} target="_blank" rel="noopener noreferrer">Repository ↗</a></div>}
            {p.links?.article && <div><b>Article</b><a href={p.links.article} target="_blank" rel="noopener noreferrer">Read on Medium ↗</a></div>}
          </div>
        </div>
      </header>
      <div className="cs-cover" style={{ ["--c" as string]: p.color }} data-dark>
        {p.cover && <Image className={p.cover.fit ?? "cover"} src={p.cover.src} alt={p.cover.alt} fill priority sizes="100vw" />}
      </div>
      <div className="band">
        <div className="wrap cs-body">
          {p.highlights && (
            <RevealGroup>
              <section>
                <h2>Highlights</h2>
                <ul className="cs-list">{p.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
              </section>
            </RevealGroup>
          )}
          {p.results && p.results.length > 0 && (
            <RevealGroup>
              <section>
                <h2>Results</h2>
                <div className="cs-results">
                  {p.results.map((r) => (
                    <div key={r.label}><b>{r.value}</b><span>{r.label}</span></div>
                  ))}
                </div>
              </section>
            </RevealGroup>
          )}
          {p.sections.map((s) => (
            <RevealGroup key={s.heading}>
              <section>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            </RevealGroup>
          ))}
          {p.stack && (
            <RevealGroup>
              <section>
                <h2>Tech stack</h2>
                <div className="cs-stack">
                  {p.stack.map((g) => (
                    <div key={g.group}><b>{g.group}</b><div className="tags">{g.items.map((i) => <span key={i}>{i}</span>)}</div></div>
                  ))}
                </div>
              </section>
            </RevealGroup>
          )}
          {p.gallery && p.gallery.length > 0 && (
            <RevealGroup className="cs-gallery">
              {p.gallery.map((g) => (
                <figure key={g.src}>
                  <Image src={g.src} alt={g.alt} width={1600} height={1000} sizes="(max-width: 760px) 100vw, 1240px" />
                  {g.caption && <figcaption>{g.caption}</figcaption>}
                </figure>
              ))}
            </RevealGroup>
          )}
          <div className="cs-next">
            <span className="note">Next case study</span>
            <Link className="cta" href={`/work/${next.slug}`}>{next.title} →</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
