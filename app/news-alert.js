"use client";
import { useEffect, useRef, useState } from "react";
import { posts } from "./news/posts";
import "./news-alert.css";
export default function NewsAlert() {
  const box = useRef(null);
  const [post, setPost] = useState(null);
  useEffect(() => {
    const today = new Date(Date.now() + 2 * 3600000).toISOString().slice(0, 10); // Malawi date
    const p = posts.find((x) => x.alert && today <= x.until);
    if (!p) return;
    try { if (sessionStorage.getItem("seen-" + p.id)) return; } catch {}
    setPost(p);
  }, []);
  useEffect(() => { if (post && !box.current.open) box.current.showModal(); }, [post]);
  if (!post) return null;
  const close = () => {
    try { sessionStorage.setItem("seen-" + post.id, "1"); } catch {}
    setPost(null);
  };
  return (
    <dialog ref={box} className="alert" onCancel={close}>
      {post.image && <img src={post.image} alt="" />}
      <h2>{post.title}</h2><p>{post.text}</p>
      <button onClick={close}>OK, got it</button>
    </dialog>
  );
}
