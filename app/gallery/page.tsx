"use client";

import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { useEffect, useMemo, useState } from "react";
import type { Project } from "@/lib/types";

type Filter = "all" | "video" | "image";

export default function Gallery() {
  const [items, setItems] = useState<Project[]>([]);
  const [filter, setFilter] = useState<Filter>("all");

  useEffect(() => {
    fetch("/api/projects", { cache: "no-store" })
      .then((response) => response.json())
      .then((data) => setItems(Array.isArray(data) ? data : []))
      .catch(() => setItems([]));
  }, []);

  const visibleItems = useMemo(
    () => items.filter((item) => filter === "all" || (item.mediaType || "image") === filter),
    [items, filter]
  );

  return (
    <>
      <Nav />
      <main className="wrap page-main">
        <div className="page-intro gallery-intro">
          <span className="eyebrow">02 / SELECTED VISUALS</span>
          <h1>My <i>gallery.</i></h1>
          <p>A collection of motion work, graphic design and visual experiments.</p>
        </div>

        <div className="gallery-toolbar">
          <div className="gallery-filters" role="group" aria-label="Filter gallery">
            {(["all", "video", "image"] as Filter[]).map((value) => (
              <button key={value} className={filter === value ? "active" : ""} onClick={() => setFilter(value)}>
                {value === "all" ? "All work" : value === "video" ? "Video" : "Image"}
              </button>
            ))}
          </div>
          <span>{visibleItems.length.toString().padStart(2, "0")} ITEMS</span>
        </div>

        {visibleItems.length === 0 ? (
          <div className="gallery-empty">New work is coming soon.</div>
        ) : (
          <div className="gallery-grid gallery-masonry">
            {visibleItems.map((item) => (
              <article className="gallery-item" id={item.id} key={item.id}>
                <div className="gallery-media">
                  {item.mediaType === "video" || item.cover?.match(/\.mp4($|\?)/i)
                    ? <video src={item.cover} controls playsInline preload="metadata" />
                    : <img src={item.cover} alt={item.title || "Gallery artwork"} loading="lazy" />}
                </div>
                <div className="gallery-caption">
                  <strong>{item.title || "Untitled"}</strong>
                  <span>{item.mediaType === "video" ? "Motion Design" : "Graphic Design"}</span>
                </div>
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
