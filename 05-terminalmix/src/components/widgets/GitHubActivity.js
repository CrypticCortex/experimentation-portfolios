"use client";

import { useState, useEffect } from "react";


export default function GitHubActivity() {
  const [data, setData] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("/api/github")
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
        ----- GITHUB -----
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
        <div className="text-xs font-mono space-y-1">
          <p>
            <span className="text-[var(--text-secondary)]">repos: </span>
            <span className="text-[var(--text-primary)]">{data.public_repos}</span>
          </p>
          <p>
            <span className="text-[var(--text-secondary)]">recent commits: </span>
            <span className="text-[var(--text-primary)]">{data.recent_commits_count}</span>
          </p>
          <p>
            <span className="text-[var(--text-secondary)]">last push: </span>
            <span className="text-[var(--text-primary)]">{data.last_push_at}</span>
          </p>
        </div>
      )}
    </div>
  );
}
