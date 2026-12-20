import { RevealGroup, RevealHeading } from "./Reveal";
import { jobs } from "@/content/site";

export default function Experience() {
  return (
    <section className="band" id="experience">
      <div className="wrap">
        <RevealHeading className="h2">Experience</RevealHeading>
        <RevealGroup className="tl">
          {jobs.map((j) => (
            <article key={j.role + j.years}>
              <time>{j.years}</time>
              <h3>{j.role}<small>{j.org}</small></h3>
              <p>{j.text}</p>
            </article>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
