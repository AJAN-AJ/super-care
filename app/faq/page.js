import { Head, hours, booking, banks } from "../site";
import "../upgrade.css";
export const metadata = { title: "FAQ and Safety | Super Care Solutions" };
const faqs = [
  ["When are you open?", hours + "."],
  ["Where are you?", "Chirimba (main branch) at Furniture, and Ndirande at the Market, both in Blantyre."],
  ["How do I book a large transaction?", "Send us your branch, bank, amount and time on WhatsApp, then wait for us to confirm."],
  ["Does booking guarantee the money?", "No. Services are subject to availability of funds."],
  ["Which banks and wallets do you serve?", banks.join(", ") + "."],
];
const safety = ["Never share your PIN or one-time code, not even with our staff.","Check the name and amount before you confirm.","Do not trust an SMS alone. Check your balance.","Keep your receipt and count your cash before you leave."];
export default function Faq() {
  return (<>
    <Head title="Questions and safety">Quick answers before you visit.</Head>
    <section className="wrap block">{faqs.map(([q, a]) => (
      <details className="card" key={q} style={{ marginBottom: 12 }}><summary style={{ cursor: "pointer", fontWeight: 600 }}>{q}</summary><p style={{ marginTop: 10 }}>{a}</p></details>))}</section>
    <section className="wrap block"><h2>Stay safe</h2><ul style={{ paddingLeft: 20 }}>{safety.map((s) => <li key={s}>{s}</li>)}</ul>
      <a className="btn" href={booking}>Ask us on WhatsApp</a></section>
  </>);
}
