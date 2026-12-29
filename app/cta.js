"use client";
import { usePathname } from "next/navigation";
import { booking } from "./site";
import "./pages.css";
export default function Cta() {
  if (usePathname() === "/") return null;
  return (<section className="wrap"><div className="cta-band"><div><h2>Visit us or book ahead</h2><p>Chirimba and Ndirande, Monday to Saturday.</p></div>
    <a className="btn" href={booking}>Book on WhatsApp</a></div></section>);
}
