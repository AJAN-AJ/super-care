"use client";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { phone, booking } from "./site";
import "./nav.css";
const links = [["/","Home"],["/services","Services"],["/about","About"],["/gallery","Gallery"],["/news","News"],["/reviews","Feedback"],["/faq","FAQ"],["/contacts","Contacts"]];
export default function Nav() {
  const [open, setOpen] = useState(false);
  const here = usePathname();
  return (<>
    <header className="top"><div className="wrap bar">
      <Link href="/" className="logo" onClick={() => setOpen(false)}>Super Care</Link>
      <button className={open ? "burger open" : "burger"} aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /><i /><i /></button>
      <nav className={open ? "menu open" : "menu"}>
        {links.map(([href, label]) => <Link key={href} href={href} aria-current={here === href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
      </nav>
    </div></header>
    <div className="dock"><a href={booking}>WhatsApp</a><a href={"tel:" + phone.replaceAll(" ", "")}>Call</a></div>
  </>);
}
