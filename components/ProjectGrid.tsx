"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";

export default function ProjectGrid({ limit }: { limit?: number }) {
  const [items, setItems] = useState<Project[]>([]);
  useEffect(() => {
    fetch("/api/projects").then((response) => response.json()).then((data) => setItems(Array.isArray(data) ? data : [])).catch(() => setItems([]));
  }, []);
  const shown = limit ? items.slice(0, limit) : items;

  return (
    <div className="project-grid">
      {shown.map((project, index) => (
        <Link id={project.id} href={"/gallery#" + project.id} className={"project-card " + (index % 3 === 1 ? "tall" : "")} key={project.id}>
          <div className="project-media">
            {project.mediaType === "video" || project.cover?.match(/\.mp4($|\?)/i)
              ? <video src={project.cover} muted autoPlay loop playsInline />
              : project.cover
                ? <Image src={project.cover} alt={project.title} fill unoptimized sizes="(max-width: 700px) 100vw, 50vw" />
                : <div className="media-placeholder">HM<span>PROJECT PREVIEW</span></div>}
            <span className="view-tag">View in gallery ↗</span>
          </div>
          <div className="project-meta">
            <h3>{project.title}</h3>
            <span>{project.mediaType === "video" ? "Motion Design" : "Graphic Design"} · {project.year}</span>
          </div>
        </Link>
      ))}
    </div>
  );
}
