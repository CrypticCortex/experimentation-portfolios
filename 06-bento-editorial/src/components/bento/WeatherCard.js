"use client";

import { useEffect, useState } from "react";
import BentoCard from "./BentoCard";


function Skeleton() {
  return (
    <div className="space-y-3 animate-pulse">
      <div className="h-8 bg-[#FAF9F6] rounded w-1/3" />
      <div className="h-3 bg-[#FAF9F6] rounded w-1/2" />
    </div>
  );
}


export default function WeatherCard({ delay = 0 }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/weather")
      .then((res) => res.json())
      .then((d) => {
        setData(d);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <BentoCard className="col-span-1" delay={delay}>
      <p className="text-xs text-[#6B6B6B] mb-3">Bangalore</p>

      {loading ? (
        <Skeleton />
      ) : data ? (
        <div>
          <p className="text-2xl font-bold text-[#1A1A1A]">
            {data.temperature ?? "--"}
          </p>
          <p className="text-sm text-[#6B6B6B] mt-1">
            {data.condition ?? ""}
          </p>
        </div>
      ) : (
        <p className="text-xs text-[#6B6B6B]">Could not load weather</p>
      )}
    </BentoCard>
  );
}
