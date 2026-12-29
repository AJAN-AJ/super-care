import { Head, wa } from "../site";
import "../upgrade.css";
export const metadata = { title: "Feedback | Super Care Solutions" };
// Real customers only, with their permission: { name: "...", text: "..." },
const reviews = [];
export default function Reviews() {
  return (<>
    <Head title="Your feedback">Tell us how we served you.</Head>
    <section className="wrap block">
      <div className="grid">{reviews.map((r) => <blockquote className="card" key={r.name + r.text}><p>{r.text}</p><b>{r.name}</b></blockquote>)}</div>
      <p>Good or bad, we want to hear it.</p>
      <a className="btn" href={wa("Hello Super Care, my feedback is: \nYou may publish it with my name (yes or no): ")}>Send feedback on WhatsApp</a>
    </section>
  </>);
}
