"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface EmptyStateProps {
  title?: string;
  message?: string;
  image?: string;
  action?: React.ReactNode;
  className?: string;
  compact?: boolean;
  plain?: boolean;
}

export default function EmptyState({
  title,
  message = "Belum ada data yang terdaftar di database.",
  image = "/assets/images/icon/errors/notfound.png",
  action,
  className = "",
  compact = false,
  plain = false,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
      className={`w-full ${
        plain
          ? compact
            ? "py-6 px-4"
            : "py-8 px-6"
          : compact
          ? "py-8 px-5 rounded-3xl bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800"
          : "py-10 sm:py-12 px-6 sm:px-8 rounded-3xl bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800"
      } flex flex-col items-center justify-center text-center ${className}`}
    >
      {/* Illustration Image on top */}
      <div
        className={`relative shrink-0 ${
          compact
            ? "w-28 h-24 mb-3"
            : "w-36 h-28 sm:w-44 sm:h-36 mb-4"
        }`}
      >
        <Image
          src={image}
          alt={title || "Tidak ada data"}
          fill
          priority
          className="object-contain"
        />
      </div>

      {/* Text & Content Centered */}
      <div className="max-w-lg flex flex-col items-center text-center">
        {title && (
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1.5 tracking-tight">
            {title}
          </h3>
        )}

        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
          {message}
        </p>

        {action && <div className="mt-4">{action}</div>}
      </div>
    </motion.div>
  );
}
