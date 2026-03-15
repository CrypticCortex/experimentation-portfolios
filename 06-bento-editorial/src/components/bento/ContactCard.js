"use client";

import { meta } from "@/lib/data";
import BentoCard from "./BentoCard";


export default function ContactCard({ delay = 0 }) {
  const links = [
    { label: "Email", href: `mailto:${meta.email}`, icon: "@" },
    { label: "GitHub", href: meta.github, icon: "//" },
    { label: "LinkedIn", href: meta.linkedin, icon: "in" },
  ];

  return (
    <BentoCard className="col-span-1 md:col-span-2" delay={delay}>
      <div className="flex gap-3 flex-wrap">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            target={link.label === "Email" ? undefined : "_blank"}
            rel={link.label === "Email" ? undefined : "noopener noreferrer"}
            className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#E8E5E0] bg-[#FAF9F6] text-sm text-[#1A1A1A] hover:border-[#C05A3C] hover:text-[#C05A3C] transition-colors flex-1 min-w-[120px] justify-center"
          >
            <span className="font-mono text-xs text-[#6B6B6B]">
              {link.icon}
            </span>
            <span>{link.label}</span>
          </a>
        ))}
      </div>
    </BentoCard>
  );
}
