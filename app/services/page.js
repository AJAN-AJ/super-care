import Link from "next/link";
import { Head, banks, wa } from "../site";
import "../upgrade.css";
import "../pages.css";
const groups = [
  ["Banking", "Your bank account, close to home.", "/img/card.webp", [["↑","Withdraw cash"],["↓","Deposit"],["✓","School fees"]]],
  ["Mobile money and transfers", "Airtel Money, TNM Mpamba and Mukuru.", "/img/friends.webp", [["→","Send and receive"],["↕","Cash in and cash out"],["✈","Mukuru transfers"]]],
  ["Everyday services", "Small errands in one stop.", "/img/couple.webp", [["≡","Bill payments"],["☎","Airtime"],["▣","SIM cards"],["▶","TV subscriptions"]]],
];
export const metadata = { title: "Services | Super Care Solutions" };
export default function Services() {
  return (<>
    <Head title="Our services">Everyday banking and mobile money, close to home.</Head>
    {groups.map(([title, text, img, items], n) => (
      <section className={n % 2 ? "wrap block row flip" : "wrap block row"} key={title}>
        <img src={img} alt="" loading="lazy" />
        <div><span className="eyebrow">0{n + 1}</span><h2>{title}</h2><p>{text}</p>
          <ul className="list">{items.map(([i, s]) => <li key={s}><a href={wa(`Hello, I'd like to ask about: ${s}`)}><b>{i}</b>{s}<em>→</em></a></li>)}</ul></div>
      </section>))}
    <section className="wrap block"><p>We serve {banks.join(", ")}. Services are subject to availability of funds. <Link href="/fees">See withdrawal charges</Link></p></section>
  </>);
}
