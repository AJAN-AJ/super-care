"use client";
import { useState } from "react";
import Link from "next/link";
import "./nav.css";
const links = ["Services","Gallery","News","Feedback","About","FAQ","Contacts"];
export default function Nav() {
  const [open, setOpen] = useState(false);
  return (<>
    <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? "✕" : "☰"}</button>
    <nav className={open ? "menu open" : "menu"}>
      {links.map((l) => <Link key={l} href={"/" + l.toLowerCase()} onClick={() => setOpen(false)}>{l}</Link>)}
    </nav>
  </>);
}
