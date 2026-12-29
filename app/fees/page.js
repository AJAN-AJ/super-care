import { Head } from "../site";
import Calculator from "./calculator";
import "../upgrade.css";
export const metadata = { title: "Charges | Super Care Solutions" };
export default function Fees() {
  return (<>
    <Head title="Withdrawal charges">Charges are set by each bank and can change.</Head>
    <section className="wrap block"><Calculator /></section>
  </>);
}
