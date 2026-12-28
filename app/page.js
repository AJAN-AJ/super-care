import Link from "next/link";
import { banks, booking, hours, wa, Branches } from "./site";
import "./upgrade.css";
const quick = [["↑","Withdraw"],["↓","Deposit"],["✓","School fees"],["≡","Pay bills"]];
export default function Home() {
  return (<>
    <section className="hero big"><div className="wrap split">
      <div><h1>All your banks. <em>One shop.</em> Near you.</h1>
        <p>Withdraw, deposit and pay school fees in Chirimba and Ndirande. {hours}.</p>
        <a className="btn" href={booking}>Book on WhatsApp</a></div>
      <div className="glass"><p>Planning a large transaction?</p><b>Tell us first, so we can prepare.</b></div>
    </div></section>
    <div className="marquee" aria-label={"We serve " + banks.join(", ")}><div aria-hidden="true">
      {[...banks, ...banks].map((b, i) => <span key={i}>{b}</span>)}</div></div>
    <section className="wrap block"><h2>What you can do</h2><div className="grid">
      {quick.map(([i, t]) => <Link href="/services" className="card" key={t}><span className="icon">{i}</span><h3>{t}</h3></Link>)}</div></section>
    <section className="wrap block"><h2>How booking works</h2>
      <ol><li>Send us your bank, amount and time on WhatsApp.</li><li>Wait for us to confirm.</li><li>Visit the shop and transact.</li></ol>
      <p>Services are subject to availability of funds.</p></section>
    <section className="wrap block"><h2>Withdrawal charges</h2><p>Our online fee calculator is coming soon.</p>
      <a href={wa("Hello, what is the withdrawal charge for (bank and amount)?")}>Ask about a charge</a></section>
    <section className="wrap block"><h2>Visit us</h2><Branches /></section>
  </>);
}
