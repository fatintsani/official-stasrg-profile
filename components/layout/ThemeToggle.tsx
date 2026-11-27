"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faSun, faMoon } from "@fortawesome/free-solid-svg-icons";
import { useTheme } from "@/context/ThemeContext";
import { motion, AnimatePresence } from "framer-motion";

export default function ThemeToggle({ isLightOnHero = false }: { isLightOnHero?: boolean }) {
  const { theme, toggleTheme, mounted } = useTheme();
  const isDark = theme === "dark";

  return (
    <button
      onClick={toggleTheme}
      className={`p-1.5 bg-transparent hover:opacity-80 transition-all focus:outline-none flex items-center justify-center cursor-pointer ${
        isLightOnHero ? "text-white" : "text-[#000000] dark:text-slate-200"
      }`}
      title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
      aria-label="Toggle Light/Dark Theme"
    >
      <AnimatePresence mode="wait" initial={false}>
        {mounted && (
          <motion.div
            key={isDark ? "dark" : "light"}
            initial={{ scale: 0.6, rotate: isDark ? -90 : 90, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            exit={{ scale: 0.6, rotate: isDark ? 90 : -90, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="flex items-center justify-center"
          >
            {isDark ? (
              <FontAwesomeIcon icon={faSun} className="w-4 h-4 text-amber-300 hover:scale-110 transition-transform" />
            ) : (
              <FontAwesomeIcon icon={faMoon} className={`w-4 h-4 ${isLightOnHero ? "text-white" : "text-[#000000] hover:text-[#0AB600]"} hover:scale-110 transition-all`} />
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </button>
  );
}
