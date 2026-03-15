"use client";

import { useState, useEffect } from "react";


export default function Weather() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/weather")
      .then((res) => {
        if (!res.ok) throw new Error("bad response");
        return res.json();
      })
      .then((json) => {
        if (json.error) throw new Error(json.error);
        setData(json);
      })
      .catch(() => setError(true));
  }, []);

  return (
    <div>
      <p className="text-center text-[var(--text-comment)] text-xs mb-2">
        ----- BANGALORE -----
      </p>

      {error && (
        <p className="text-[var(--text-comment)] text-xs">offline</p>
      )}

      {!error && !data && (
        <p className="text-[var(--text-comment)] text-xs animate-blink">
          fetching...
        </p>
      )}

      {data && (
        <p className="text-xs font-mono text-[var(--text-primary)]">
          {data.temp}C / {data.condition.toLowerCase()}
        </p>
      )}
    </div>
  );
}
