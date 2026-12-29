import fs from "node:fs";
import path from "node:path";
import { Head } from "../site";
import "../upgrade.css";
export const metadata = { title: "Gallery | Super Care Solutions" };
export default function Gallery() {
  const dir = path.join(process.cwd(), "public", "gallery");
  const photos = fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => /\.(webp|jpe?g|png)$/i.test(f)) : [];
  return (<>
    <Head title="Gallery">Our shops and our people.</Head>
    <section className="wrap block">
      {photos.length === 0 && <p>Photos are coming soon.</p>}
      <div className="team">{photos.map((f) => <img key={f} src={"/gallery/" + encodeURIComponent(f)} alt="Super Care Solutions" loading="lazy" />)}</div>
    </section>
  </>);
}
