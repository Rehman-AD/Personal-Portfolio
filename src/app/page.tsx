import { Suspense } from "react";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import About from "@/components/About";
import Gallery from "@/components/Gallery";
import Work from "@/components/Work";
import Experience from "@/components/Experience";
import Writing from "@/components/Writing";
import Contact from "@/components/Contact";

// Sections are listed in page order; their scroll animations are created in this same order.
export default function Home() {
  return (
    <>
      <Hero />
      <Marquee />
      <About />
      <Gallery />
      <Work />
      <Experience />
      <Suspense fallback={<section className="writing band" id="writing" style={{ minHeight: 420 }} />}>
        <Writing />
      </Suspense>
      <Contact />
    </>
  );
}
