"use client";

import Link from "next/link";
import BentoCard from "./BentoCard";


export default function TerminalmixCard({ delay = 0 }) {
  return (
    <BentoCard className="col-span-1 !bg-[#0A0A0A] !border-[#1A1A1A]" delay={delay}>
      <div className="flex flex-col justify-between h-full">
        <div>
          <p className="font-mono text-sm font-bold text-[#E0E0E0]">
            terminalmix
          </p>
          <p className="font-mono text-xs text-green-500 mt-3">
            kalyan@portfolio:~$
          </p>
        </div>

        <Link
          href="/terminalmix"
          className="mt-4 text-sm text-[#E0E0E0] hover:text-white transition-colors"
        >
          My brutalist portfolio -&gt;
        </Link>
      </div>
    </BentoCard>
  );
}
