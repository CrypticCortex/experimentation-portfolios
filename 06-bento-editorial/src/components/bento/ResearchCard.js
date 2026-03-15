"use client";

import { papers } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function ResearchCard({ delay = 0 }) {
  const published = papers.filter((p) => p.status === "Published").length;
  const underway = papers.filter((p) => p.status === "Underway").length;

  return (
    <BentoCard className="col-span-1 md:col-span-2" delay={delay}>
      <div className="flex items-center gap-3 mb-4">
        <p className="text-sm uppercase tracking-wide text-[#6B6B6B]">
          Research
        </p>
        <span className="text-xs px-2 py-0.5 bg-[#FAF9F6] border border-[#E8E5E0] rounded-full text-[#6B6B6B]">
          {published} published, {underway} underway
        </span>
      </div>

      <div className="space-y-2">
        {papers.map((paper) => (
          <div
            key={paper.id}
            className="flex items-center gap-2 text-sm"
          >
            <span
              className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                paper.status === "Published" ? "bg-green-500" : "bg-amber-500"
              }`}
            />
            <span className="text-[#1A1A1A] truncate">{paper.title}</span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
