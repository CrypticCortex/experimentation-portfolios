"use client";

import { useState, useEffect } from "react";


function getIST() {
  const fmt = (opts) =>
    new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      ...opts,
    });

  const now = new Date();

  const time = fmt({
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(now);

  const date = fmt({
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  })
    .formatToParts(now)
    .reduce((acc, part) => {
      if (part.type === "year") acc.y = part.value;
      if (part.type === "month") acc.m = part.value;
      if (part.type === "day") acc.d = part.value;
      return acc;
    }, {});

  return {
    time,
    date: date.y + "-" + date.m + "-" + date.d,
  };
}


export default function Clock() {
  const [ist, setIst] = useState(null);

  useEffect(() => {
    setIst(getIST());
    const id = setInterval(() => setIst(getIST()), 1000);
    return () => clearInterval(id);
  }, []);

  if (!ist) return null;

  return (
    <div>
      <p className="text-center text-[var(--text-comment)] text-xs mb-2">
        ----- IST CLOCK -----
      </p>
      <p className="text-center text-[var(--text-primary)] text-2xl font-mono tracking-widest">
        {ist.time}
      </p>
      <p className="text-center text-[var(--text-secondary)] text-xs mt-1">
        Bangalore, IN
      </p>
      <p className="text-center text-[var(--text-comment)] text-xs mt-1">
        {ist.date}
      </p>
    </div>
  );
}
