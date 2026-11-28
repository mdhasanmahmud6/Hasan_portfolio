"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";

export default function HeroShowcase() {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    fetch("/api/projects")
      .then((response) => response.json())
      .then((data) => {
        const selected = Array.isArray(data)
          ? data.filter((item: Project) => item.published && item.mediaType === "video" && item.heroFeatured && item.cover)
          : [];
        setProjects(selected.slice(0, 3));
      })
      .catch(() => setProjects([]));
  }, []);

  return (
    <div className={projects.length ? "hero-showcase has-projects" : "hero-showcase"}>
      <div className="hero-showcase-top">
        <span className="eyebrow">FEATURED MOTION / SELECTED WORK</span>
        <span>{projects.length ? `${projects.length} FEATURED ${projects.length === 1 ? "PROJECT" : "PROJECTS"}` : "YOUR FEATURED PROJECTS"}</span>
      </div>
      {projects.length ? (
        <div className={projects.length === 1 ? "hero-video-grid single" : "hero-video-grid"}>
          {projects.map((project, index) => (
            <a className="hero-video-card" href={"/gallery#" + project.id} key={project.id}>
              <video src={project.cover} autoPlay muted loop playsInline preload="metadata" />
              <div className="hero-video-caption">
                <span>0{index + 1} / FEATURED</span>
                <strong>{project.title || "Motion Project"}</strong>
                <span>VIEW PROJECT ↗</span>
              </div>
            </a>
          ))}
        </div>
      ) : (
        <div className="hero-project-placeholder">
          <span className="hero-placeholder-mark">HM<span>®</span></span>
          <div><strong>Your next featured project goes here.</strong><p>Choose a video and enable “Show in hero section” from the admin dashboard.</p></div>
        </div>
      )}
    </div>
  );
}
