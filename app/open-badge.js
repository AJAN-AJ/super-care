"use client";
import { useEffect, useState } from "react";
export default function OpenBadge() {
  const [open, setOpen] = useState(null);
  useEffect(() => {
    const t = new Date(Date.now() + 2 * 3600000); // Malawi time
    const m = t.getUTCHours() * 60 + t.getUTCMinutes();
    const holiday = t.toISOString().slice(0, 10) === "2027-01-01";
    setOpen(!holiday && t.getUTCDay() !== 0 && m >= 450 && m < 1020);
  }, []);
  if (open === null) return null;
  return <span className={open ? "badge on" : "badge"}>{open ? "Open now" : "Closed now"}</span>;
}
