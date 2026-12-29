import { Head } from "../site";
import "../upgrade.css";
export const metadata = { title: "News | Super Care Solutions" };
// Add newest first: { date: "2 January 2027", title: "...", text: "..." },
const posts = [];
export default function News() {
  return (<>
    <Head title="News">Holiday hours, network problems and new services.</Head>
    <section className="wrap block">
      {posts.length === 0 && <p>No announcements right now.</p>}
      {posts.map((p) => <article className="card" key={p.date + p.title} style={{ marginBottom: 12 }}><small>{p.date}</small><h3>{p.title}</h3><p>{p.text}</p></article>)}
    </section>
  </>);
}
