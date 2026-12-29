import fs from "node:fs";
import path from "node:path";
import { Head } from "../site";
import "../upgrade.css";
import "../pages.css";
export const metadata = { title: "Gallery | Super Care Solutions" };
const captions = { "shop-front": "Our main shop", "shop-road": "Find us from the road", "direction-signs": "Follow the signs", entrance: "Come on in", "agent-sign": "Authorised agent", ndirande: "Our Ndirande shop" };
export default function Gallery() {
  const dir = path.join(process.cwd(), "public", "gallery");
  const files = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)) : [];
  const groups = [["Chirimba", files.filter((f) => !f.startsWith("ndirande"))], ["Ndirande", files.filter((f) => f.startsWith("ndirande"))]];
  return (<>
    <Head title="Gallery">Our shops and our people.</Head>
    {groups.filter(([, list]) => list.length).map(([name, list]) => (
      <section className="wrap block" key={name}><h2>{name}</h2><div className="masonry">
        {list.map((f) => { const c = captions[f.replace(/\.\w+$/, "")] || name; return (
          <figure key={f}><img src={"/gallery/" + encodeURIComponent(f)} alt={c} loading="lazy" /><figcaption>{c}</figcaption></figure>); })}
      </div></section>))}
  </>);
}
