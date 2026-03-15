"use client";

import { experiences } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function ExperienceCard({ delay = 0 }) {
  return (
    <BentoCard className="col-span-1 md:col-span-2" delay={delay}>
      <p className="text-sm uppercase tracking-wide text-[#6B6B6B] mb-4">
        Experience
      </p>

      <div className="space-y-3">
        {experiences.map((exp) => (
          <div
            key={exp.hash}
            className="flex items-center justify-between text-sm"
          >
            <div className="flex items-center gap-2">
              {exp.head && (
                <span className="w-2 h-2 rounded-full bg-green-500 shrink-0" />
              )}
              <span className="text-[#1A1A1A]">
                {exp.role}{" "}
                <span className="text-[#6B6B6B]">@ {exp.company}</span>
              </span>
            </div>
            <span className="text-[#6B6B6B] text-xs whitespace-nowrap ml-4">
              {exp.period}
            </span>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
