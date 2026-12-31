"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { phone, booking } from "./site";
import "./nav.css";
import NewsAlert from "./news-alert";
const links = [["/","Home"],["/services","Services"],["/about","About"],["/gallery","Gallery"],["/news","News"],["/reviews","Feedback"],["/faq","FAQ"],["/contacts","Contacts"]];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const here = usePathname();
  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - last) < 8) return;
      setHidden(y > last && y > 80);
      last = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);
  const items = links.map(([href, label]) => (
    <Link key={href} href={href} aria-current={here === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>
  ));
  return (<>
    <header className={hidden ? "top away" : "top"}><div className="wrap bar">
      <Link href="/" className="logo" style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <img src="/logo.png" alt="" width={40} height={40} />Super Care Solutions
      </Link>
      <nav className="desk">{items}</nav>
      <a className="cta" href={booking}>WhatsApp</a>
      <button className="burger" aria-label="Open menu" aria-expanded={open} onClick={() => setOpen(true)}><i /><i /><i /></button>
    </div></header>
    <div className={open ? "shade open" : "shade"} onClick={() => setOpen(false)} />
    <nav className={open ? "drawer open" : "drawer"}>
      <button aria-label="Close menu" onClick={() => setOpen(false)}>✕</button>
      {items}
    </nav>
    <NewsAlert />
    <div className="dock"><a href={booking}>WhatsApp</a><a href={"tel:" + phone.replaceAll(" ", "")}>Call</a></div>
  </>);
}
