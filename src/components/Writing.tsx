import { getPosts } from "@/lib/medium";
import { site } from "@/content/site";
import { RevealGroup, RevealHeading } from "./Reveal";

export default async function Writing() {
  const posts = await getPosts();
  return (
    <section className="writing band" id="writing">
      <div className="wrap">
        <div className="writing-head">
          <RevealHeading className="h2">Writing on Medium</RevealHeading>
          <a className="cta ghost" href={site.links.medium} target="_blank" rel="noopener noreferrer">All articles ↗</a>
        </div>
        <RevealGroup className="posts">
          {posts.map((p) => (
            <a key={p.link} href={p.link} target="_blank" rel="noopener noreferrer">
              <span>Medium · {p.meta}</span>
              <h3>{p.title}</h3>
              <span>Read article ↗</span>
            </a>
          ))}
          {/* if Medium can't be reached, offer the profile instead of showing nothing */}
          {posts.length === 0 && (
            <a href={site.links.medium} target="_blank" rel="noopener noreferrer">
              <span>Medium</span>
              <h3>Read my articles on DevOps, VoIP and AI</h3>
              <span>Open Medium ↗</span>
            </a>
          )}
        </RevealGroup>
      </div>
    </section>
  );
}
