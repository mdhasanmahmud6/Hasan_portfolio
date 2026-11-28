"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";
export default function ProjectGrid({ limit }: { limit?: number }) {
 const [items,setItems] = useState<Project[]>([]);
 useEffect(()=>{ fetch("/api/projects").then(r=>r.json()).then(d=>setItems(Array.isArray(d)?d:[])).catch(()=>setItems([])); },[]);
 const shown = (limit ? items.slice(0,limit) : items);
 return <div className="project-grid">{shown.map((p,i)=><Link id={p.id} href={"/work#"+p.id} className={"project-card "+(i%3===1?"tall":"")} key={p.id}><div className="project-media">{p.mediaType==="video" || p.cover?.match(/\.mp4($|\?)/i) ? <video src={p.cover} muted autoPlay loop playsInline /> : p.cover ? <Image src={p.cover} alt={p.title} fill unoptimized sizes="(max-width: 700px) 100vw, 50vw"/> : <div className="media-placeholder">HM<span>PROJECT PREVIEW</span></div>}<span className="view-tag">View project ↗</span></div><div className="project-meta"><h3>{p.title}</h3><span>{p.category} · {p.year}</span></div></Link>)}</div>;
}