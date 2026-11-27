"use client";

import React from "react";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";

export interface LoadingTemplateProps {
  title?: string;
  subtitle?: string;
  size?: "sm" | "md" | "lg" | "xl";
  variant?: "fullscreen" | "card" | "inline" | "minimal";
  className?: string;
}

export function LoadingTemplate({
  title = "Memuat Data Laboratorium...",
  subtitle = "Menghubungkan ke server database CoE STAS-RG",
  size = "md",
  variant = "card",
  className = "",
}: LoadingTemplateProps) {
  const sizeMap = {
    sm: "w-7 h-7",
    md: "w-11 h-11",
    lg: "w-16 h-16",
    xl: "w-20 h-20",
  };

  if (variant === "inline") {
    return (
      <div className={`inline-flex items-center gap-2.5 text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 ${className}`}>
        <MorphingInfinity className={`${sizeMap[size]} text-[#0AB600] shrink-0`} />
        {title && <span>{title}</span>}
      </div>
    );
  }

  if (variant === "minimal") {
    return (
      <div className={`flex items-center justify-center p-6 ${className}`}>
        <MorphingInfinity className={`${sizeMap[size]} text-[#0AB600]`} />
      </div>
    );
  }

  if (variant === "fullscreen") {
    return (
      <div className={`fixed inset-0 z-50 flex items-center justify-center bg-white/80 dark:bg-black/85 backdrop-blur-sm transition-colors ${className}`}>
        <div className="flex flex-col items-center text-center p-6 max-w-sm mx-auto space-y-3.5">
          <MorphingInfinity className="w-14 h-14 text-[#0AB600]" />
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {title}
            </h3>
            {subtitle && (
              <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 leading-relaxed font-normal">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Default clean / cardless presentation (pure loader + text without card borders or box backgrounds)
  return (
    <div className={`flex flex-col items-center justify-center p-8 sm:p-12 text-center my-auto ${className}`}>
      <div className="flex flex-col items-center space-y-3.5 max-w-sm mx-auto">
        <MorphingInfinity className={`${sizeMap[size]} text-[#0AB600]`} />
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
            {title}
          </p>
          {subtitle && (
            <p className="text-[11px] sm:text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 leading-relaxed font-normal">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default LoadingTemplate;

