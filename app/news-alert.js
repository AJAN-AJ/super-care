"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { posts } from "./news/posts";
import "./news-alert.css";
export default function NewsAlert() {
  const box = useRef(null);
  const [post, setPost] = useState(null);
  useEffect(() => {
    const today = new Date(Date.now() + 2 * 3600000).toISOString().slice(0, 10);
    const p = posts.find((x) => x.alert && today <= x.until);
    if (!p) return;
    try { if (localStorage.getItem("seen-" + p.id)) return; } catch {}
    setPost(p);
  }, []);
  useEffect(() => { if (post && !box.current.open) box.current.showModal(); }, [post]);
  if (!post) return null;
  const close = () => {
    try { localStorage.setItem("seen-" + post.id, "1"); } catch {}
    setPost(null);
  };
  return (
    <dialog ref={box} className="alert" onCancel={close}>
      {post.image && <img src={post.image} alt="" />}
      <h2>{post.title}</h2><p>{post.text}</p>
      <button onClick={close}>OK, got it</button>
      <p style={{ textAlign: "center", marginTop: 10 }}><Link href="/news" onClick={close}>See all news</Link></p>
    </dialog>
  );
}
