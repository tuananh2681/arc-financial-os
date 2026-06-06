"use client";

import { useOSStore } from '@/store';
import { motion } from 'framer-motion';

export function FIIDBadge() {
  const score = useOSStore((state) => state.fiIdScore);
  const getLabel = useOSStore((state) => state.getScoreLabel);

  return (
    <div className="flex items-center gap-3 bg-black/40 px-3 py-1.5 rounded-full border border-arc-primary/30">
      <div className="flex flex-col">
        <span className="text-[10px] text-gray-400 uppercase tracking-wider font-semibold">FI-ID Score</span>
        <span className="text-sm font-bold text-arc-light">{score} / 100</span>
      </div>
      <div className="h-6 w-[1px] bg-white/10"></div>
      <span className="text-xs font-medium text-arc-primary bg-arc-primary/10 px-2 py-0.5 rounded-md">
        {getLabel()}
      </span>
    </div>
  );
}
