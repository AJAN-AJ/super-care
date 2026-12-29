import fs from "node:fs";
import path from "node:path";
import { Head } from "../site";
import "../upgrade.css";
import "./team.css";
export const metadata = { title: "About | Super Care Solutions" };
// Finds public/photos/<name> with any of these extensions
const photo = (name) => {
  const ext = ["webp", "jpg", "jpeg", "png"].find((e) => fs.existsSync(path.join(process.cwd(), "public", "photos", name + "." + e)));
  return ext ? `/photos/${name}.${ext}` : null;
};
// Fill in names, and check each person's role and branch
const team = [
  { file: "team1", name: "", role: "Teller", branch: "Chirimba" },
  { file: "team2", name: "", role: "Teller", branch: "Chirimba" },
  { file: "team3", name: "", role: "Teller", branch: "Ndirande" },
];
const Photo = ({ file, alt, role }) => (
  <div className="frame"><span className="role">{role}</span>
    {photo(file) ? <img src={photo(file)} alt={alt} loading="lazy" /> : <span className="initial">SCS</span>}</div>
);
export default function About() {
  return (<>
    <Head title="Serving Blantyre since 2018">All your banks, close to home.</Head>
    <section className="wrap block"><h2>Who we are</h2>
      <p>Super Care Solutions is a registered agency banking business with shops in Chirimba and Ndirande. We help you deposit, withdraw and make payments such as school fees, without the trip to town.</p></section>
    <section className="wrap block band"><img src="/img/building.webp" alt="" loading="lazy" /><div>
      <h2>Our mission</h2><p>To bring safe and reliable banking close to where people live and work.</p>
      <h2>Our vision</h2><p>To be the most trusted neighbourhood agent in Blantyre for every bank and mobile wallet.</p></div></section>
    <section className="wrap block"><h2>Meet our founder</h2><div className="founder">
      <Photo file="founder" alt="Suzgo Alpha Nkhoma" role="Founder" />
      <div><h3>Suzgo Alpha Nkhoma (SAN)</h3><p>Founder and Managing Director</p>
        <ul className="facts">
          <li>Over 20 years of experience at Malawi Telecommunications Limited</li>
          <li>BSc (Hons) in Business Information Technology, with distinction</li>
          <li>Founded Super Care Solutions to serve people close to home</li>
          <li>President of the African Draughts Federation</li>
        </ul></div></div></section>
    <section className="wrap block"><h2>Our team</h2><div className="crew">
      {team.map((m) => (
        <article className="member" key={m.file}><Photo file={m.file} alt={m.name || "Super Care team member"} role={m.role} />
          <div className="text"><h3>{m.name || "Our " + m.role.toLowerCase()}</h3><p>{m.branch} branch</p></div></article>))}
    </div></section>
    <section className="wrap block"><h2>What we stand for</h2><div className="grid">
      <div className="card"><h3>Service</h3><p>We put you first.</p></div>
      <div className="card"><h3>Integrity</h3><p>We take care with your money.</p></div>
      <div className="card"><h3>Community</h3><p>We are close to where you live.</p></div></div></section>
  </>);
}
