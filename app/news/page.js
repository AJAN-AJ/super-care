import { Head, booking, hours } from "../site";
import { posts } from "./posts";
import "../upgrade.css";
import "./news.css";
export const metadata = { title: "News | Super Care Solutions" };
const Story = ({ p, lead }) => (
  <article className={lead ? "story lead" : "story"}>
    {p.image && <img src={p.image} alt="" />}
    <div><span className="tag">{p.tag || "Update"}</span><small>{p.date}</small><h2>{p.title}</h2><p>{p.text}</p></div>
  </article>
);
export default function News() {
  const [first, ...rest] = posts;
  return (<>
    <Head title="News and notices">Opening hours, network problems and new services.</Head>
    <section className="wrap block newsgrid">
      <div>{first ? <Story p={first} lead /> : <p>No announcements right now.</p>}
        {rest.map((p) => <Story key={p.id} p={p} />)}</div>
      <aside className="aside"><h3>Plan your visit</h3><p>{hours}</p><p>Making a large transaction? Tell us first.</p><a className="btn" href={booking}>Book on WhatsApp</a></aside>
    </section>
  </>);
}
