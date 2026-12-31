import Link from "next/link";
import { banks, booking, hours, Branches } from "./site";
import "./upgrade.css";
import "./bento.css";
import Testimonials from "./testimonials";
import Calculator from "./fees/calculator";
const steps = [["Message us","Send your bank, amount and time on WhatsApp."],["We confirm","Wait for our reply before you travel."],["Get served","Visit the shop and transact."]];
export default function Home() {
  return (<>
    <section className="hero"><div className="wrap split">
      <div><div className="bars" aria-hidden="true"><i /><i /><i /></div>
        <h1>All your banks. <em>One shop.</em> Near you.</h1>
        <p>Withdraw, deposit and pay school fees in Chirimba and Ndirande. {hours}.</p>
        <div className="btns"><a className="btn" href={booking}>Book on WhatsApp</a><Link className="btn alt" href="/services">Our services</Link></div></div>
      <div className="shot"><img src="/gallery/shop-front.webp" alt="Super Care shop in Chirimba" />
        <span className="chip a">{banks.length} banks and wallets</span><span className="chip b">Serving since 2018</span></div>
    </div></section>
    <div className="marquee" aria-label={"We serve " + banks.join(", ")}><div aria-hidden="true">
      {[...banks, ...banks].map((b, i) => <span key={i}>{b}</span>)}</div></div>
    <section className="wrap block split"><div>
      <h2>Want to know the charge? <span className="point">Check it here</span></h2>
      <p>Pick your bank, type the amount and see what you will pay.</p>
      <img className="side" src="/img/couple.webp" alt="A couple checking something on a laptop" loading="lazy" /></div><Calculator /></section>
    <section className="wrap block"><h2>What we do</h2><div className="bento">
      <Link href="/services" className="card big"><h3>Withdraw and deposit</h3><p>Your bank or mobile wallet, close to home.</p></Link>
      <Link href="/services" className="card mini"><span className="icon g">✓</span><h3>School fees</h3><p>Pay without going to town.</p><em>→</em></Link>
      <Link href="/services" className="card mini"><span className="icon o">≡</span><h3>Bills</h3><p>Settle bills in one stop.</p><em>→</em></Link>
      <Link href="/services" className="card mini wide"><span className="icon r">→</span><h3>Money transfers and more</h3><p>Mukuru, airtime, SIM cards and TV.</p><em>→</em></Link></div></section>
    <section className="wrap block"><h2>How booking works</h2><div className="steps">
      {steps.map(([t, d], i) => <div className="card" key={t}><b>{i + 1}</b><h3>{t}</h3><p>{d}</p></div>)}</div>
      <p>Services are subject to availability of funds.</p></section>
    <section className="wrap block band"><img src="/img/friends.webp" alt="Friends looking at a phone" loading="lazy" />
      <div><h2>Planning a large amount?</h2><p>Tell us first, so we can prepare.</p><a className="btn" href={booking}>Book ahead</a></div></section>
    <Testimonials />
    <section className="wrap block"><h2>Visit us</h2><Branches /></section>
  </>);
}
