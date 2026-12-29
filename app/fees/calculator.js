"use client";
import { useState } from "react";
import data from "./data.json";
import { wa } from "../site";
import "./fees.css";
import "../pages.css";
const mk = (n) => "MK " + n.toLocaleString("en-US");
export default function Calculator() {
  const [bank, setBank] = useState("National Bank");
  const [amount, setAmount] = useState("50000");
  const { min, rows } = data[bank];
  const a = Number(amount);
  const row = a >= min ? rows.find((r) => a <= r[0]) : null;
  return (
    <div className="calc">
      <h2>Check a withdrawal charge</h2>
      <div className="chips" role="group" aria-label="Choose a bank">{Object.keys(data).map((n) => <button key={n} type="button" aria-pressed={n === bank} onClick={() => setBank(n)}>{n}</button>)}</div>
      <label>Amount (MK)<input inputMode="numeric" value={amount} onChange={(e) => setAmount(e.target.value.replace(/\D/g, ""))} /></label>
      <output>{row && row[1] != null ? mk(row[1]) : "Ask us"}</output>
      <small>Confirm the charge at the shop before you transact.</small>
      <a className="btn" href={wa(`Hello, I'd like to withdraw ${mk(a)} (${bank}).`)}>Book this amount</a>
      <details><summary>See the full {bank} table</summary>
        <table><thead><tr><th>Amount (MK)</th><th>Charge</th></tr></thead><tbody>
          {rows.map(([up, fee], i) => (
            <tr key={up}><td>{(i ? rows[i - 1][0] + 1 : min).toLocaleString("en-US")} to {up.toLocaleString("en-US")}</td><td>{fee == null ? "Ask us" : mk(fee)}</td></tr>))}
        </tbody></table></details>
    </div>
  );
}
