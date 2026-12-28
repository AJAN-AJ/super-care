import { Head, booking } from "../site";
import "../upgrade.css";
const services = [
  ["↑","Withdraw cash","Take cash from your bank or mobile wallet."],
  ["↓","Deposit","Put money into your account or wallet."],
  ["✓","School fees","Pay fees without travelling to town."],
  ["≡","Bill payments","Ask us which bills we can take."],
  ["→","Mukuru","Money transfer services at our shops."],
];
export const metadata = { title: "Services | Super Care Solutions" };
export default function Services() {
  return (<>
    <Head title="Our services">Everyday banking and mobile money, close to home.</Head>
    <section className="wrap block"><div className="grid">
      {services.map(([i, t, d]) => <div className="card" key={t}><span className="icon">{i}</span><h3>{t}</h3><p>{d}</p></div>)}</div>
      <p>Services are subject to availability of funds.</p><a className="btn" href={booking}>Book on WhatsApp</a></section>
  </>);
}
