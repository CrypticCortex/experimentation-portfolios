"use client";

import { achievements } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function AchievementsCard({ delay = 0 }) {
  const wins = achievements.filter((a) => a.tag === "AWARD").length;
  const certs = achievements.filter((a) => a.tag === "CERT").length;
  const events = achievements.filter((a) => a.tag === "EVENT").length;

  return (
    <BentoCard className="col-span-1" delay={delay}>
      <p className="text-sm uppercase tracking-wide text-[#6B6B6B] mb-3">
        Highlights
      </p>

      <div className="flex gap-2 mb-4">
        <span className="text-xs px-2 py-0.5 rounded-full bg-[#C05A3C]/10 text-[#C05A3C] font-medium">
          {wins} wins
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E8E5E0] text-[#6B6B6B]">
          {certs} cert
        </span>
        <span className="text-xs px-2 py-0.5 rounded-full bg-[#FAF9F6] border border-[#E8E5E0] text-[#6B6B6B]">
          {events} events
        </span>
      </div>

      <div className="space-y-2">
        {achievements.map((a, i) => (
          <p key={i} className="text-xs text-[#1A1A1A] leading-relaxed">
            {a.text}
          </p>
        ))}
      </div>
    </BentoCard>
  );
}
