"use client";

import React from "react";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";

export default function MorphingInfinityDemo() {
  return (
    <div className="flex min-h-64 items-center justify-center p-8 bg-white dark:bg-black rounded-3xl border border-black/10 dark:border-white/10">
      <div className="flex flex-col items-center gap-3">
        <MorphingInfinity className="w-16 h-16 text-[#0AB600]" />
        <p className="text-xs font-bold text-black dark:text-white tracking-tight">
          Memuat Data Sistem CoE STAS-RG...
        </p>
      </div>
    </div>
  );
}

export { MorphingInfinityDemo };
