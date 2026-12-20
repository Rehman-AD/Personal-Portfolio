import { site } from "@/content/site";
import FooterName from "./FooterName";

export default function Footer() {
  return (
    <footer className="footer" data-dark>
      <div className="wrap">
        <span>© {site.name}. Built with Next.js and GSAP.</span>
        <span>
          <a href={site.links.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a href={site.links.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={site.links.medium} target="_blank" rel="noopener noreferrer">Medium</a>
          <a href={site.links.x} target="_blank" rel="noopener noreferrer">X</a>
        </span>
      </div>
      <FooterName name={site.name} />
    </footer>
  );
}
