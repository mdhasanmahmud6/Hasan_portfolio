import Link from "next/link";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectGrid from "@/components/ProjectGrid";

const expertise = [
  { title: "Motion Design", items: "2D Animation · SaaS Explainers · UI Animation · Product Motion · Logo Animation" },
  { title: "Visual Design", items: "Marketing Creatives · Social Media Design · Campaign Visuals · Typography · Brand Communication" },
  { title: "Video & Storytelling", items: "Video Editing · Storyboarding · Visual Direction · Promotional Videos · Sound & Timing" },
];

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
        <section className="story-section">
          <div className="story-heading">
            <span className="eyebrow">02 / THE STORY BEHIND THE WORK</span>
            <h2>From the first frame to the final feeling — I turn complex ideas into <i>clear visual stories.</i></h2>
          </div>
          <div className="story-copy">
            <p className="story-lead">I’m Hasan — a Motion Designer and Video Editor with 5+ years of professional experience, helping brands turn ideas, products and information into visuals people can understand, connect with and remember.</p>
            <p>My process starts with understanding the message: what needs to be communicated, who it is for, and what the audience should feel or do. From there, I shape the concept and visual direction, build the design language, and bring everything to life through motion, editing and sound.</p>
            <p>I work across SaaS product animations, UI interactions, explainer and promotional videos, campaign creatives and static brand visuals. Whether it’s making a complex product feature feel simple or giving a campaign a stronger visual identity, every creative decision has a purpose.</p>
            <p className="story-belief">Good design gets attention. Clear storytelling makes it matter.</p>
            <Link href="/about" className="text-link">More about my journey ↗</Link>
          </div>
          <div className="expertise-heading">
            <span className="eyebrow">03 / SKILLS & EXPERTISE</span>
            <span className="expertise-note">What I bring to every project</span>
          </div>
          <div className="expertise-grid">
            {expertise.map((group, index) => (
              <article className="expertise-card" key={group.title}>
                <span className="eyebrow">0{index + 1}</span>
                <h3>{group.title}</h3>
                <p>{group.items}</p>
              </article>
            ))}
          </div>
          <div className="toolkit-line"><span className="eyebrow">CREATIVE TOOLKIT</span><p>After Effects · Premiere Pro · Illustrator · Photoshop · Google Flow · Veo · Suno · Google AI Studio</p></div>
        </section>
      </main>
      <Footer />
    </>
  );
}
