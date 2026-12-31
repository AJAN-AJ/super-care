import { Head, wa } from "../site";
import Testimonials from "../testimonials";
import "../upgrade.css";
export const metadata = { title: "Feedback | Super Care Solutions" };
export default function Reviews() {
  return (<>
    <Head title="Your feedback">Tell us how we served you.</Head>
    <Testimonials />
    <section className="wrap block"><p>Good or bad, we want to hear it.</p>
      <a className="btn" href={wa("Hello Super Care, my feedback is: \nYou may publish it with my name (yes or no): ")}>Send feedback on WhatsApp</a></section>
  </>);
}
