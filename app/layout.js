import Link from "next/link";
import { Inter } from "next/font/google";
import "./globals.css";
import { phone, email, branches } from "./site";
const inter = Inter({ subsets: ["latin"] });
export const metadata = {
  title: "Super Care Solutions | Agency banking in Blantyre",
  description: "Deposit, withdraw and pay school fees in Chirimba and Ndirande.",
};
export default function Layout({ children }) {
  return (
    <html lang="en"><body className={inter.className}>
      <header><div className="wrap nav"><Link href="/" className="brand">Super Care</Link>
        <nav><Link href="/services">Services</Link><Link href="/about">About</Link><Link href="/faq">FAQ</Link><Link href="/contacts">Contacts</Link></nav></div></header>
      <main>{children}</main>
      <footer><div className="wrap"><h2>Super Care Solutions</h2>
        <p>Agency banking close to home. Serving since 2018.</p>
        <h3>Our shops</h3>{branches.map((b) => <p key={b.name}>{b.name}, {b.place}</p>)}
        <h3>Contact us</h3><p><a href={"tel:" + phone.replaceAll(" ", "")}>{phone}</a><br /><a href={"mailto:" + email}>{email}</a></p>
        <p>Never share your PIN with anyone.</p><small>© 2026 Super Care Solutions</small></div></footer>
    </body></html>
  );
}
