'use client';

import { motion, useReducedMotion } from "framer-motion";

type Props = {
  value: number;
  max?: number;
  color?: string;
  height?: number;
};

export default function ProgressBar({ value, max = 100, color = "#6a3cf0", height = 8 }: Props) {
  const reduce = useReducedMotion();
  const percentage = Math.min(Math.round((value / max) * 100), 100);
  return (
    <div className="w-full overflow-hidden rounded-full" style={{ height, backgroundColor: `${color}1f` }}>
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={reduce ? false : { width: 0 }}
        animate={{ width: `${percentage}%` }}
        transition={{ duration: reduce ? 0 : 0.8, ease: "easeOut" }}
      />
    </div>
  );
}
