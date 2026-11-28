"use client";

import { useEffect, useState } from "react";
import type { Project } from "@/lib/types";

type MediaType = "image" | "video";
type Draft = Project;

function makeDraft(type: MediaType = "image"): Draft {
  return {
    id: crypto.randomUUID(),
    title: "",
    category: type === "video" ? "Motion Design" : "Graphic Design",
    year: String(new Date().getFullYear()),
    description: "",
    cover: "",
    mediaType: type,
    featured: false,
    heroFeatured: false,
    published: true,
    order: Date.now(),
  };
}

export default function Admin() {
  const [authenticated, setAuthenticated] = useState(false);
  const [password, setPassword] = useState("");
  const [items, setItems] = useState<Project[]>([]);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [mediaType, setMediaType] = useState<MediaType>("image");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [profileImage, setProfileImage] = useState("");
  const [profileBusy, setProfileBusy] = useState(false);

  async function load() {
    const response = await fetch("/api/admin/projects", { cache: "no-store" });
    if (response.ok) {
      const data = await response.json();
      setItems(Array.isArray(data) ? data : []);
      setAuthenticated(true);
      const profileResponse = await fetch("/api/profile-image", { cache: "no-store" });
      if (profileResponse.ok) {
        const profileData = await profileResponse.json();
        setProfileImage(profileData.url || "");
      }
    }
  }

  useEffect(() => {
    load().catch(() => undefined);
  }, []);

  async function login(event: React.FormEvent) {
    event.preventDefault();
    setMessage("");
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (response.ok) {
      await load();
      setPassword("");
    } else {
      setMessage("Incorrect password. Please try again.");
    }
  }

  async function upload(file?: File) {
    if (!file || !draft) return;
    const expectedPrefix = mediaType === "video" ? "video/" : "image/";
    if (!file.type.startsWith(expectedPrefix)) {
      setMessage(`Please choose a ${mediaType} file.`);
      return;
    }

    setBusy(true);
    setMessage("Uploading to Cloudinary…");
    try {
      const signatureResponse = await fetch("/api/upload-signature", { method: "POST" });
      const signatureData = await signatureResponse.json();
      if (!signatureResponse.ok) throw new Error(signatureData.error || "Could not prepare upload.");

      const form = new FormData();
      form.append("file", file);
      form.append("api_key", signatureData.apiKey);
      form.append("timestamp", String(signatureData.timestamp));
      form.append("folder", signatureData.folder);
      form.append("signature", signatureData.signature);

      const uploaded = await new Promise<any>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/${mediaType}/upload`);
        xhr.onload = () => {
          const result = JSON.parse(xhr.responseText || "{}");
          if (xhr.status >= 200 && xhr.status < 300) resolve(result);
          else reject(new Error(result.error?.message || "Upload failed."));
        };
        xhr.onerror = () => reject(new Error("Network error during upload."));
        xhr.send(form);
      });

      const fallbackTitle = file.name.replace(/\.[^/.]+$/, "").replace(/[-_]/g, " ");
      setDraft((current) => current ? {
        ...current,
        title: current.title || fallbackTitle,
        cover: uploaded.secure_url,
        mediaUrl: uploaded.secure_url,
        mediaType,
        category: mediaType === "video" ? "Motion Design" : "Graphic Design",
      } : current);
      setMessage("Upload complete. Add a title if needed, then publish.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  }


  async function uploadProfile(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setMessage("Please choose an image file for your profile picture.");
      return;
    }
    setProfileBusy(true);
    setMessage("Uploading profile picture…");
    try {
      const signatureResponse = await fetch("/api/upload-signature", { method: "POST" });
      const signatureData = await signatureResponse.json();
      if (!signatureResponse.ok) throw new Error(signatureData.error || "Could not prepare upload.");
      const form = new FormData();
      form.append("file", file);
      form.append("api_key", signatureData.apiKey);
      form.append("timestamp", String(signatureData.timestamp));
      form.append("folder", signatureData.folder);
      form.append("signature", signatureData.signature);
      const uploaded = await new Promise<any>((resolve, reject) => {
        const xhr = new XMLHttpRequest();
        xhr.open("POST", `https://api.cloudinary.com/v1_1/${signatureData.cloudName}/image/upload`);
        xhr.onload = () => {
          const result = JSON.parse(xhr.responseText || "{}");
          if (xhr.status >= 200 && xhr.status < 300) resolve(result);
          else reject(new Error(result.error?.message || "Upload failed."));
        };
        xhr.onerror = () => reject(new Error("Network error during upload."));
        xhr.send(form);
      });
      const saveResponse = await fetch("/api/profile-image", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: uploaded.secure_url }),
      });
      const saved = await saveResponse.json();
      if (!saveResponse.ok) throw new Error(saved.error || "Could not save profile picture.");
      setProfileImage(uploaded.secure_url);
      setMessage("Profile picture updated successfully.");
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Profile picture upload failed.");
    } finally {
      setProfileBusy(false);
    }
  }

  async function persist(next: Project[], successMessage: string) {
    setBusy(true);
    try {
      const response = await fetch("/api/projects", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(next),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Could not save changes.");
      setItems(next.sort((a, b) => b.order - a.order));
      setMessage(successMessage);
      return true;
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "Save failed.");
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function save() {
    if (!draft?.cover) {
      setMessage("Upload an image or video first.");
      return;
    }
    const cleanTitle = draft.title.trim() || "Untitled";
    const next = [...items.filter((item) => item.id !== draft.id), {
      ...draft,
      title: cleanTitle,
      category: mediaType === "video" || draft.mediaType === "video" ? "Motion Design" : "Graphic Design",
      published: true,
      order: draft.order || Date.now(),
    }];
    if (await persist(next, "Published to your gallery.")) setDraft(null);
  }

  async function togglePublished(item: Project) {
    const next = items.map((entry) => entry.id === item.id ? { ...entry, published: !entry.published } : entry);
    await persist(next, item.published ? "Moved to drafts." : "Published to gallery.");
  }

  async function remove(item: Project) {
    if (!window.confirm(`Delete “${item.title}” from your gallery?`)) return;
    const next = items.filter((entry) => entry.id !== item.id);
    await persist(next, "Removed from gallery.");
    if (draft?.id === item.id) setDraft(null);
  }

  if (!authenticated) {
    return (
      <main className="admin-shell">
        <form className="admin-login" onSubmit={login}>
          <span className="eyebrow">HASAN / ADMIN</span>
          <h1>Dashboard <i>login.</i></h1>
          <input type="password" placeholder="Admin password" value={password} onChange={(event) => setPassword(event.target.value)} />
          <button className="button" type="submit">Enter dashboard ↗</button>
          <p>{message}</p>
          <a href="/">← Back to portfolio</a>
        </form>
      </main>
    );
  }

  const publishedCount = items.filter((item) => item.published).length;

  return (
    <main className="admin-shell">
      <div className="admin-top">
        <a className="brand" href="/">HASAN<span>®</span></a>
        <button onClick={async () => { await fetch("/api/auth/login", { method: "DELETE" }); window.location.reload(); }}>Log out</button>
      </div>

      <div className="admin-content admin-dashboard">
        <div className="admin-heading-row">
          <div>
            <span className="eyebrow">GALLERY MANAGEMENT</span>
            <h1>Your <i>gallery.</i></h1>
            <p>{publishedCount} published items · {items.length - publishedCount} drafts</p>
          </div>
          <button className="button" onClick={() => { setMediaType("image"); setDraft(makeDraft("image")); setMessage(""); }}>+ Add media</button>
        </div>

        {message && <p className="admin-message">{message}</p>}

        <section className="admin-profile-panel">
          <div>
            <span className="eyebrow">PERSONAL PROFILE</span>
            <h2>Story profile picture</h2>
            <p>This image appears beside your story on the homepage.</p>
          </div>
          <div className="admin-profile-controls">
            <div className="admin-profile-preview">
              {profileImage ? <img src={profileImage} alt="Current profile" /> : <span>YOUR<br />PHOTO</span>}
            </div>
            <label className="button admin-profile-upload">
              {profileBusy ? "Uploading…" : profileImage ? "Change picture" : "Upload picture"}
              <input type="file" accept="image/*" disabled={profileBusy} onChange={(event) => uploadProfile(event.target.files?.[0])} />
            </label>
          </div>
        </section>


        {draft && (
          <section className="admin-upload-panel">
            <div className="admin-upload-head">
              <div>
                <span className="eyebrow">{items.some((item) => item.id === draft.id) ? "EDIT ITEM" : "NEW ITEM"}</span>
                <h2>{items.some((item) => item.id === draft.id) ? "Update media" : "Add to gallery"}</h2>
              </div>
              <button className="plain-button" onClick={() => setDraft(null)}>Close ×</button>
            </div>

            <div className="media-type-switch" role="group" aria-label="Media type">
              <button className={mediaType === "image" ? "selected" : ""} onClick={() => { setMediaType("image"); setDraft((current) => current ? { ...current, mediaType: "image", category: "Graphic Design", cover: "", mediaUrl: undefined, heroFeatured: false } : current); }}>Image</button>
              <button className={mediaType === "video" ? "selected" : ""} onClick={() => { setMediaType("video"); setDraft((current) => current ? { ...current, mediaType: "video", category: "Motion Design", cover: "", mediaUrl: undefined } : current); }}>Video</button>
            </div>

            <label className="admin-field">Title <span>(optional)</span>
              <input value={draft.title} placeholder="Give your work a title" onChange={(event) => setDraft({ ...draft, title: event.target.value })} />
            </label>

            {mediaType === "video" && (
              <label className="admin-hero-toggle">
                <input type="checkbox" checked={Boolean(draft.heroFeatured)} onChange={(event) => setDraft({ ...draft, heroFeatured: event.target.checked })} />
                <span><strong>Show in hero section</strong><small>Selected videos will appear in the featured area on your homepage.</small></span>
              </label>
            )}

            <label className="admin-file-drop">
              <input type="file" accept={mediaType === "video" ? "video/*" : "image/*"} onChange={(event) => upload(event.target.files?.[0])} />
              <span className="upload-icon">{mediaType === "video" ? "▶" : "＋"}</span>
              <strong>{busy ? "Uploading…" : draft.cover ? "Replace uploaded file" : `Choose ${mediaType}`}</strong>
              <small>{mediaType === "video" ? "Select a video file" : "Select an image file"} · stored in Cloudinary</small>
            </label>

            {draft.cover && (
              <div className="admin-upload-preview">
                {draft.mediaType === "video" ? <video src={draft.cover} controls playsInline /> : <img src={draft.cover} alt="Upload preview" />}
              </div>
            )}

            <div className="admin-form-actions">
              <button className="button" disabled={busy || !draft.cover} onClick={save}>{busy ? "Please wait…" : "Publish to gallery ↗"}</button>
              <button className="plain-button" onClick={() => setDraft(null)}>Cancel</button>
            </div>
          </section>
        )}

        <section className="admin-library">
          <div className="admin-library-heading">
            <h2>Published & drafts</h2>
            <span>{items.length} items</span>
          </div>
          {items.length === 0 ? (
            <div className="admin-empty"><strong>Your gallery is empty.</strong><span>Upload your first image or video to get started.</span></div>
          ) : (
            <div className="admin-media-list">
              {[...items].sort((a, b) => b.order - a.order).map((item) => (
                <article className="admin-media-row" key={item.id}>
                  <div className="admin-media-thumb">
                    {item.mediaType === "video" || item.cover?.match(/\.mp4($|\?)/i)
                      ? <video src={item.cover} muted playsInline />
                      : <img src={item.cover} alt={item.title} />}
                    <span>{item.mediaType === "video" ? "VIDEO" : "IMAGE"}</span>
                  </div>
                  <div className="admin-media-info">
                    <strong>{item.title || "Untitled"}</strong>
                    <small>{item.category} · {item.year}{item.heroFeatured ? " · Hero project" : ""}</small>
                    <span className={item.published ? "status-published" : "status-draft"}>{item.published ? "Published" : "Draft"}</span>
                  </div>
                  <div className="admin-media-actions">
                    <button onClick={() => { setDraft(item); setMediaType(item.mediaType || "image"); setMessage(""); }}>Edit</button>
                    <button onClick={() => togglePublished(item)}>{item.published ? "Unpublish" : "Publish"}</button>
                    <button className="delete-action" onClick={() => remove(item)}>Delete</button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
