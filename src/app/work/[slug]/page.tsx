import type { Metadata } from "next";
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
            <div><b>Stack</b><span>{p.tags.join(", ")}</span></div>
            {p.links?.live && <div><b>Live</b><a href={p.links.live} target="_blank" rel="noopener noreferrer">Visit site ↗</a></div>}
            {p.links?.repo && <div><b>Code</b><a href={p.links.repo} target="_blank" rel="noopener noreferrer">Repository ↗</a></div>}
          </div>
        </div>
      </header>
      <div className="cs-cover" style={{ ["--c" as string]: p.color }} data-dark />
      <div className="band">
        <div className="wrap cs-body">
          {p.sections.map((s) => (
            <RevealGroup key={s.heading}>
              <section>
                <h2>{s.heading}</h2>
                <p>{s.body}</p>
              </section>
            </RevealGroup>
          ))}
          <div className="cs-next">
            <span className="note">Next case study</span>
            <Link className="cta" href={`/work/${next.slug}`}>{next.title} →</Link>
          </div>
        </div>
      </div>
    </article>
  );
}
