import { Head } from "../site";
import { posts } from "./posts";
import "../upgrade.css";
export const metadata = { title: "News | Super Care Solutions" };
export default function News() {
  return (<>
    <Head title="News">Holiday hours, network problems and new services.</Head>
    <section className="wrap block">
      {posts.length === 0 && <p>No announcements right now.</p>}
      {posts.map((p) => (
        <article className="card" key={p.id} style={{ marginBottom: 12 }}>
          {p.image && <img src={p.image} alt="" style={{ width: "100%", borderRadius: 12 }} />}
          <small>{p.date}</small><h3>{p.title}</h3><p>{p.text}</p>
        </article>))}
    </section>
  </>);
}
