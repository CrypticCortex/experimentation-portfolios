"use client";

import { skillCategories } from "@/lib/data";
import BentoCard from "./BentoCard";


const techTags = [
  "Python", "FastAPI", "PostgreSQL", "Flutter",
  "Next.js", "React", "LangChain", "LangGraph",
  "OpenAI", "AWS",
];


export default function SkillsCard({ delay = 0 }) {
  return (
    <BentoCard className="col-span-1" delay={delay}>
      <p className="text-sm uppercase tracking-wide text-[#6B6B6B] mb-4">
        Skills
      </p>

      <div className="flex flex-wrap gap-1.5">
        {skillCategories.map((cat) => (
          <span
            key={cat.key}
            className="text-xs px-2 py-1 bg-[#FAF9F6] border border-[#E8E5E0] rounded-md text-[#1A1A1A] font-medium"
          >
            {cat.key}
          </span>
        ))}
        {techTags.map((tag) => (
          <span
            key={tag}
            className="text-xs px-2 py-1 bg-[#FAF9F6] border border-[#E8E5E0] rounded-md text-[#6B6B6B]"
          >
            {tag}
          </span>
        ))}
      </div>
    </BentoCard>
  );
}
