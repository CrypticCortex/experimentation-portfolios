"use client";

import { meta } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function HeroCard({ delay = 0 }) {
  // Extract first sentence from bio
  const shortBio = meta.bio.split(".")[0] + ".";

  return (
    <BentoCard className="col-span-1 md:col-span-2 row-span-2" delay={delay}>
      <div className="flex flex-col justify-between h-full">
        <div>
          <h1 className="text-3xl font-bold text-[#1A1A1A]">{meta.alias}</h1>
          <p className="text-[#6B6B6B] mt-1">{meta.name}</p>
          <p className="mt-2 text-[#1A1A1A]">
            {meta.role} at{" "}
            <span className="text-[#C05A3C] font-medium">{meta.company}</span>
          </p>
          <p className="text-[#6B6B6B] mt-3 text-sm leading-relaxed">
            {shortBio}
          </p>
        </div>

        <div className="flex gap-2 mt-6 flex-wrap">
          <a
            href={meta.github}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-sm border border-[#E8E5E0] rounded-full text-[#1A1A1A] hover:border-[#C05A3C] hover:text-[#C05A3C] transition-colors"
          >
            GitHub
          </a>
          <a
            href={meta.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="px-3 py-1.5 text-sm border border-[#E8E5E0] rounded-full text-[#1A1A1A] hover:border-[#C05A3C] hover:text-[#C05A3C] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${meta.email}`}
            className="px-3 py-1.5 text-sm border border-[#E8E5E0] rounded-full text-[#1A1A1A] hover:border-[#C05A3C] hover:text-[#C05A3C] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </BentoCard>
  );
}
