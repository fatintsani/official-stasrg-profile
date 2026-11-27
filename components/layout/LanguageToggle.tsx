"use client";
import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";

export default function LanguageToggle({ isLightOnHero = false }: { isLightOnHero?: boolean }) {
  const { language, toggleLanguage } = useLanguage();

  return (
    <button
      onClick={toggleLanguage}
      className="p-1.5 bg-transparent hover:opacity-80 transition-all focus:outline-none flex items-center justify-center cursor-pointer"
      title={language === "id" ? "Bahasa Indonesia (Click for English)" : "English (Klik untuk Bahasa Indonesia)"}
      aria-label="Toggle Language"
    >
      <AnimatePresence mode="wait">
        {language === "id" ? (
          <motion.div
            key="flag-id"
            initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className={`w-5 h-5 rounded-full overflow-hidden border ${
              isLightOnHero ? "border-white/50" : "border-slate-300 dark:border-slate-600"
            } flex items-center justify-center flex-shrink-0`}
          >
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <rect width="36" height="18" fill="#E70011" />
              <rect y="18" width="36" height="18" fill="#FFFFFF" />
            </svg>
          </motion.div>
        ) : (
          <motion.div
            key="flag-en"
            initial={{ opacity: 0, rotate: -30, scale: 0.8 }}
            animate={{ opacity: 1, rotate: 0, scale: 1 }}
            exit={{ opacity: 0, rotate: 30, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className={`w-5 h-5 rounded-full overflow-hidden border ${
              isLightOnHero ? "border-white/50" : "border-slate-300 dark:border-slate-600"
            } flex items-center justify-center flex-shrink-0`}
          >
            <svg viewBox="0 0 36 36" className="w-full h-full">
              <rect width="36" height="36" fill="#012169" />
              <path d="M0,0 L36,36 M36,0 L0,36" stroke="#FFFFFF" strokeWidth="6" />
              <path d="M0,0 L36,36 M36,0 L0,36" stroke="#C8102E" strokeWidth="3.5" />
              <path d="M18,0 v36 M0,18 h36" stroke="#FFFFFF" strokeWidth="10" />
              <path d="M18,0 v36 M0,18 h36" stroke="#C8102E" strokeWidth="6" />
            </svg>
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
