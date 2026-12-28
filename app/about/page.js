import fs from "node:fs";
import path from "node:path";
import { Head } from "../site";
import "../upgrade.css";
export const metadata = { title: "About | Super Care Solutions" };
// Photos show only once the file exists in public/photos
const has = (f) => fs.existsSync(path.join(process.cwd(), "public", "photos", f));
export default function About() {
  const team = ["team1.webp", "team2.webp", "team3.webp"].filter(has);
  return (<>
    <Head title="Serving Blantyre since 2018">All your banks, close to home.</Head>
    <section className="wrap block"><h2>Who we are</h2>
      {has("shop.webp") && <img className="photo" src="/photos/shop.webp" alt="Our shop" />}
      <p>Super Care Solutions is a registered agency banking business with shops in Chirimba and Ndirande. We help you deposit, withdraw and make payments such as school fees, without the trip to town.</p></section>
    <section className="wrap block"><h2>Meet our founder</h2>
      {has("founder.webp") && <img className="photo" src="/photos/founder.webp" alt="Suzgo Alpha Nkhoma" />}
      <h3>Suzgo Alpha Nkhoma (SAN)</h3><p>Founder and Managing Director</p>
      <p>SAN brings over 20 years of experience from Malawi Telecommunications Limited in information technology, operations and digital transformation. He holds a BSc (Hons) in Business Information Technology with distinction.</p>
      <p>He is also a leader in draughts and esports, including as President of the African Draughts Federation.</p></section>
    <section className="wrap block"><h2>What we stand for</h2><div className="grid">
      <div className="card"><h3>Service</h3><p>We put you first.</p></div>
      <div className="card"><h3>Integrity</h3><p>We take care with your money.</p></div>
      <div className="card"><h3>Community</h3><p>We are close to where you live.</p></div></div></section>
    {team.length > 0 && <section className="wrap block"><h2>Our team</h2><div className="team">
      {team.map((f) => <img key={f} src={"/photos/" + f} alt="Super Care team member" />)}</div></section>}
  </>);
}
