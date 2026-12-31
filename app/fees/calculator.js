"use client";
import { useState } from "react";
import data from "./data.json";
import { wa } from "../site";
import "./fees.css";
import "../pages.css";
const mk = (n) => "MK " + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 });
export default function Calculator() {
  const [bank, setBank] = useState("National Bank");
  const [amount, setAmount] = useState("50000");
  const { min, rows, above, vat } = data[bank];
  const a = Number(amount);
  const row = a >= min ? rows.find((r) => a <= r[0]) : null;
  const top = rows[rows.length - 1][0];
  const fee = row ? row[1] : above && a > top ? a * above : null;
  return (
    <div className="calc">
      <h2>Check a withdrawal charge</h2>
      <div className="chips" role="group" aria-label="Choose a bank">{Object.keys(data).map((n) => <button key={n} type="button" aria-pressed={n === bank} onClick={() => setBank(n)}>{n}</button>)}</div>
      <label>Amount (MK)<input inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} /></label>
      <output>{fee != null ? mk(fee) : "Ask us"}</output>
      {vat && fee != null && <small>Plus 17.5% VAT: {mk(fee * (1 + vat))} in total.</small>}
      <small>Confirm the charge at the shop before you transact.</small>
      <a className="btn" href={wa(`Hello, I'd like to withdraw ${mk(a)} (${bank}).`)}>Book this amount</a>
      <details><summary>See the full {bank} table</summary>
        <table><thead><tr><th>Amount (MK)</th><th>Charge</th></tr></thead><tbody>
          {rows.map(([up, fee], i) => (
            <tr key={up}><td>{(i ? rows[i - 1][0] + 1 : min).toLocaleString("en-US")} to {up.toLocaleString("en-US")}</td><td>{fee == null ? "Ask us" : mk(fee)}</td></tr>))}
        {above && <tr><td>Above {top.toLocaleString("en-US")}</td><td>{above * 100}%</td></tr>}
          {vat && <tr><td colSpan="2">Fees are subject to 17.5% VAT.</td></tr>}
        </tbody></table></details>
    </div>
  );
}
