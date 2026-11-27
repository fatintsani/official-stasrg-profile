"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCircleCheck,
  faCircleExclamation,
  faCircleInfo,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

export interface ToastProps {
  type: "success" | "error" | "info" | "warning";
  message: string;
  onClose?: () => void;
}

export default function ToastNotification({ type, message, onClose }: ToastProps) {
  if (!message) return null;

  const config = {
    success: {
      bg: "bg-[#FFFFFF] dark:bg-emerald-950/80 border-emerald-300 dark:border-emerald-800 text-emerald-900 dark:text-emerald-200",
      icon: faCircleCheck,
      iconColor: "text-[#0AB600]",
    },
    error: {
      bg: "bg-red-50 dark:bg-red-950/80 border-red-200 dark:border-red-900 text-red-900 dark:text-red-200",
      icon: faCircleExclamation,
      iconColor: "text-red-600 dark:text-red-400",
    },
    warning: {
      bg: "bg-amber-50 dark:bg-amber-950/80 border-amber-200 dark:border-amber-900 text-amber-900 dark:text-amber-200",
      icon: faCircleExclamation,
      iconColor: "text-amber-600 dark:text-amber-400",
    },
    info: {
      bg: "bg-blue-50 dark:bg-blue-950/80 border-blue-200 dark:border-blue-900 text-blue-900 dark:text-blue-200",
      icon: faCircleInfo,
      iconColor: "text-blue-600 dark:text-blue-400",
    },
  }[type];

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -10, scale: 0.98 }}
        className={`w-full p-3.5 rounded-xl border flex items-start justify-between gap-3 text-xs leading-relaxed transition-colors ${config.bg}`}
      >
        <div className="flex items-start gap-2.5">
          <FontAwesomeIcon icon={config.icon} className={`w-4 h-4 mt-0.5 flex-shrink-0 ${config.iconColor}`} />
          <span>{message}</span>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 p-0.5"
          >
            <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}
