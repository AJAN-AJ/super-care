import "./testimonials.css";
// Real feedback only, with permission: { name: "...", role: "...", text: "..." },
const real = [
  { name: "Eunice Nkhoma", role: "Market trader, Ndirande", text: "I deposit my sales close to my stall and get back to work." },
  { name: "Grolia zoe", role: "Parent, Chirimba", text: "I paid school fees without spending money on transport to town." },
  { name: "Shiloh nkhwangulize", role: "Business owner", text: "I booked ahead for a large withdrawal and it was ready when I came." },
];
const samples = [];
export default function Testimonials() {
  const demo = process.env.VERCEL_ENV !== "production";
  const list = real.length ? real : demo ? samples : [];
  if (!list.length) return null;
  return (
    <section className="wrap block">
      <h2>What our customers say</h2>
      {!real.length && <p className="note">Sample testimonials for presentation only.</p>}
      <div className="quotes">{list.map((r) => (
        <figure key={r.name}>
          <blockquote>{r.text}</blockquote>
          <figcaption><span>{r.name.split(" ").pop()[0]}</span><div><b>{r.name}</b><small>{r.role}</small></div></figcaption>
        </figure>))}</div>
    </section>
  );
}
