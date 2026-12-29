import { Head, branches, phone, email, hours, wa } from "../site";
import OpenBadge from "../open-badge";
import "../upgrade.css";
import "../pages.css";
export const metadata = { title: "Contacts | Super Care Solutions" };
export default function Contacts() {
  const tel = "tel:" + phone.replaceAll(" ", "");
  return (<>
    <Head title="Talk to us">Call, message or walk in.</Head>
    <section className="wrap block quick">
      <a href={wa("Hello Super Care")}><b>WhatsApp</b>Fastest way to book</a>
      <a href={tel}><b>Call</b>{phone}</a>
      <a href={"mailto:" + email}><b>Email</b>{email}</a></section>
    <section className="wrap block"><h2>Our shops</h2><div className="shops">
      {branches.map((b) => (<article key={b.name}>
        {b.photo && <img src={`/gallery/${b.photo}.webp`} alt={b.name} loading="lazy" />}
        <div><OpenBadge /><h3>{b.name}</h3><p>{b.place}<br />{hours}</p>
          <a className="btn" href={b.map} target="_blank" rel="noopener">Get directions</a></div></article>))}
    </div></section>
  </>);
}
