import Link from "next/link";
import { banks, booking, hours, wa, Branches } from "./site";
export default function Home() {
  return (<>
    <section className="hero big"><div className="wrap">
      <h1>All your banks, one shop near you</h1>
      <p>Withdraw, deposit and pay school fees in Chirimba and Ndirande. {hours}.</p>
      <a className="btn" href={booking}>Book on WhatsApp</a>
    </div></section>
    <div className="marquee" aria-label={"We serve " + banks.join(", ")}><div aria-hidden="true">
      {[...banks, ...banks].map((b, i) => <span key={i}>{b}</span>)}</div></div>
    <section className="wrap block"><h2>Planning a large transaction?</h2>
      <ol><li>Send us your bank, amount and time on WhatsApp.</li><li>Wait for us to confirm.</li><li>Visit the shop and transact.</li></ol>
      <p>Services are subject to availability of funds.</p></section>
    <section className="wrap block"><h2>Withdrawal charges</h2>
      <p>Our online fee calculator is coming soon. For now, ask us.</p>
      <a href={wa("Hello, what is the withdrawal charge for (bank and amount)?")}>Ask about a charge</a>
      <p><Link href="/services">See all services</Link></p></section>
    <section className="wrap block"><h2>Visit us</h2><Branches /></section>
  </>);
}
