"use client";

import { useEffect, useState } from "react";
import BentoCard from "./BentoCard";


function Skeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-4 bg-[#FAF9F6] rounded w-2/3" />
      <div className="h-3 bg-[#FAF9F6] rounded w-1/2" />
      <div className="h-3 bg-[#FAF9F6] rounded w-3/4" />
    </div>
  );
}


export default function GitHubCard({ delay = 0 }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <BentoCard className="col-span-1" delay={delay}>
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-[#1A1A1A]">GitHub</p>
        <a
          href="https://github.com/CrypticCortex"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-[#6B6B6B] hover:text-[#C05A3C] transition-colors"
        >
          -&gt;
        </a>
      </div>

      {loading ? (
        <Skeleton />
      ) : data ? (
        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span className="text-[#6B6B6B]">Repos</span>
            <span className="text-[#1A1A1A] font-medium">
              {data.repos ?? "--"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B6B6B]">Recent commits</span>
            <span className="text-[#1A1A1A] font-medium">
              {data.recentCommits ?? "--"}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-[#6B6B6B]">Last push</span>
            <span className="text-[#1A1A1A] font-medium">
              {data.lastPush ?? "--"}
            </span>
          </div>
        </div>
      ) : (
        <p className="text-xs text-[#6B6B6B]">Could not load data</p>
      )}
    </BentoCard>
  );
}
