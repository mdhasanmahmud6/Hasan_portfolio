import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="wrap">
        <section className="hero">
          <div className="hero-top">
            <span className="eyebrow">INDEPENDENT MOTION DESIGNER · BANGLADESH</span>
            <span className="availability"><b /> AVAILABLE FOR SELECT PROJECTS</span>
          </div>
          <h1>Making ideas<br /> <i>move people.</i></h1>
          <div className="hero-bottom">
            <p>I’m Md Hasan Mahmud — a motion designer and visual storyteller creating purposeful motion, product films and digital experiences for modern brands.</p>
            <Link className="round-link" href="/gallery">Explore the gallery <span>↘</span></Link>
          </div>
          <div className="hero-art">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-core">HM<span>®</span></div>
            <span className="art-note note-a">MOTION / 01</span>
            <span className="art-note note-b">DESIGN THAT MOVES</span>
          </div>
        </section>
        <section className="section">
          <div className="section-heading">
            <div><span className="eyebrow">01 / SELECTED VISUALS</span><h2>Selected <i>gallery.</i></h2></div>
            <Link href="/gallery" className="text-link">View all ↗</Link>
          </div>
          <ProjectGrid limit={6} />
        </section>
        <section className="intro-strip">
          <span className="eyebrow">WHAT I DO</span>
          <p>From the first frame to the final feeling — I turn complex ideas into <i>clear visual stories.</i></p>
          <Link href="/about" className="text-link">More about me ↗</Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
