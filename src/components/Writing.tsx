import { getPosts } from "@/lib/medium";
import { RevealGroup, RevealHeading } from "./Reveal";

export default async function Writing() {
  const posts = await getPosts();
  return (
    <section className="writing band" id="writing">
      <div className="wrap">
        <RevealHeading className="h2">Writing on Medium</RevealHeading>
        <RevealGroup className="posts">
          {posts.map((p) => (
            <a key={p.link + p.title} href={p.link} target="_blank" rel="noopener noreferrer">
              <span>Medium · {p.meta}</span>
              <h3>{p.title}</h3>
              <span>Read article ↗</span>
            </a>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
