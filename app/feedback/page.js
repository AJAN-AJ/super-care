import { Head, wa } from "../site";
import "../upgrade.css";
export const metadata = { title: "Feedback | Super Care Solutions" };
// Real comments only, with permission: { name: "...", text: "..." }
const reviews = [];
export default function Feedback() {
  return (<>
    <Head title="Your feedback">Tell us how we served you.</Head>
    <section className="wrap block">
      <a className="btn" href={wa("Hello Super Care, my feedback is: \nMay you publish it on your website (yes or no): ")}>Send feedback on WhatsApp</a>
    </section>
    {reviews.length > 0 && <section className="wrap block"><h2>What customers say</h2><div className="grid">
      {reviews.map((r) => <div className="card" key={r.name + r.text}><p>{r.text}</p><b>{r.name}</b></div>)}</div></section>}
  </>);
}
