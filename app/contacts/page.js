import { Head, Branches, phone, email, hours, wa } from "../site";
import "../upgrade.css";
export const metadata = { title: "Contacts | Super Care Solutions" };
export default function Contacts() {
  return (<>
    <Head title="Talk to us">{hours}</Head>
    <section className="wrap block actions">
      <a className="btn" href={wa("Hello Super Care")}>Chat on WhatsApp</a>
      <a className="btn alt" href={"tel:" + phone.replaceAll(" ", "")}>Call {phone}</a>
      <a className="btn alt" href={"mailto:" + email}>Email us</a></section>
    <section className="wrap block"><h2>Our shops</h2><Branches /></section>
  </>);
}
