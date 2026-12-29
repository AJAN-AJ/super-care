import "./theme.css";
import "./extra.css";
export const phone = "+265 888 350 010";
export const email = "sucaso18@gmail.com";
export const hours = "Monday to Saturday, 7:30 AM to 5:00 PM";
export const wa = (text) => "https://wa.me/265888350010?text=" + encodeURIComponent(text);
export const booking = wa("Hello, I'd like to book a transaction.\nBranch: \nBank or wallet: \nType: \nAmount: \nTime: ");
export const banks = ["National Bank","Standard Bank","FDH Bank","NBS Bank","FINCA","First Capital","Centenary","Ecobank","MyBucks","Airtel Money","TNM Mpamba","Mukuru"];
export const branches = [
  { name: "Chirimba (main branch)", place: "Furniture, Blantyre", map: "https://maps.app.goo.gl/7hpZagMdrkAErzMh8", photo: "shop-front" },
  { name: "Ndirande", place: "Market, Blantyre", map: "https://maps.app.goo.gl/m646MZXVvdNEPruu6" },
];
const heads = { "Our services": "/img/card", "Talk to us": "/gallery/direction-signs", "Gallery": "/gallery/shop-road", "Your feedback": "/img/celebrate" };
export const Head = ({ title, children }) => (
  <section className="hero photo-hero" style={{ "--bg": `url(${heads[title] || "/gallery/shop-front"}.webp)` }}>
    <div className="wrap"><h1>{title}</h1><p>{children}</p></div></section>
);
export const Branches = () => (
  <div className="grid">{branches.map((b) => (
    <div className="card" key={b.name}>
      {b.photo && <img className="cover" src={`/gallery/${b.photo}.webp`} alt={b.name} loading="lazy" />}
      <h3>{b.name}</h3><p>{b.place}</p><a href={b.map} target="_blank" rel="noopener">Get directions →</a></div>
  ))}</div>
);
