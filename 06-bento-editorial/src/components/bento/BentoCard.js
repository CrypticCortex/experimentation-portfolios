"use client";

import { motion } from "framer-motion";


export default function BentoCard({ children, className = "", delay = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: "easeOut" }}
      className={`
        bg-white rounded-xl border border-[#E8E5E0] p-6 overflow-hidden
        shadow-[0_1px_3px_rgba(0,0,0,0.04)]
        hover:shadow-[0_4px_12px_rgba(0,0,0,0.08)] hover:scale-[1.01]
        transition-all duration-200
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
