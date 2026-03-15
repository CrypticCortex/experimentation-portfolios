"use client";

import { projects } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function ProjectsCard({ delay = 0 }) {
  return (
    <BentoCard className="col-span-1 md:col-span-2 row-span-2" delay={delay}>
      <p className="text-sm uppercase tracking-wide text-[#6B6B6B] mb-4">
        Projects
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {projects.map((project) => (
          <div
            key={project.title}
            className={`
              bg-[#FAF9F6] rounded-lg p-3
              ${project.featured ? "border-l-2 border-l-[#C05A3C]" : ""}
            `}
          >
            <p className="font-semibold text-sm text-[#1A1A1A]">
              {project.title}
            </p>
            <p className="text-xs text-[#6B6B6B] mt-1 line-clamp-2">
              {project.desc}
            </p>
            <div className="flex flex-wrap gap-1 mt-2">
              {project.tech.map((t) => (
                <span
                  key={t}
                  className="text-[10px] px-1.5 py-0.5 bg-white border border-[#E8E5E0] rounded text-[#6B6B6B]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoCard>
  );
}
