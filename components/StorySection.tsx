"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const expertise = [
  { title: "Motion Design", items: "2D Animation · SaaS Explainers · UI Animation · Product Motion · Logo Animation" },
  { title: "Visual Design", items: "Marketing Creatives · Social Media Design · Campaign Visuals · Typography · Brand Communication" },
  { title: "Video & Storytelling", items: "Video Editing · Storyboarding · Visual Direction · Promotional Videos · Sound & Timing" },
];

export default function StorySection() {
  const [profileImage, setProfileImage] = useState("");

  useEffect(() => {
    fetch("/api/profile-image", { cache: "no-store" })
      .then((response) => response.ok ? response.json() : null)
      .then((data) => { if (data?.url) setProfileImage(data.url); })
      .catch(() => undefined);
  }, []);

  return (
    <section className="story-section">
      <div className="story-heading">
        <span className="eyebrow">02 / THE STORY BEHIND THE WORK</span>
        <h2>From the first frame to the final feeling — I turn complex ideas into <i>clear visual stories.</i></h2>
      </div>
      <div className="story-layout">
        <div className="story-profile">
          {profileImage ? (
            <img src={profileImage} alt="Md Hasan Mahmud — Motion Designer and Video Editor" />
          ) : (
            <div className="story-profile-placeholder"><span>HASAN</span><small>PROFILE PHOTO</small></div>
          )}
          <span className="story-profile-caption">MD HASAN MAHMUD · MOTION DESIGNER</span>
        </div>
        <div className="story-copy">
          <p className="story-lead">I’m Hasan — a Motion Designer and Video Editor with 5+ years of professional experience, helping brands turn ideas, products and information into visuals people can understand, connect with and remember.</p>
          <p>My process starts with understanding the message: what needs to be communicated, who it is for, and what the audience should feel or do. From there, I shape the concept and visual direction, build the design language, and bring everything to life through motion, editing and sound.</p>
          <p>I work across SaaS product animations, UI interactions, explainer and promotional videos, campaign creatives and static brand visuals. Whether it’s making a complex product feature feel simple or giving a campaign a stronger visual identity, every creative decision has a purpose.</p>
          <p className="story-belief">Good design gets attention. Clear storytelling makes it matter.</p>
          <Link href="/about" className="text-link">More about my journey ↗</Link>
        </div>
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
  );
}
