"use client";

import React, { useState, useRef, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronDown, faCheck } from "@fortawesome/free-solid-svg-icons";

export interface CustomSelectOption {
  value: string | number;
  label: React.ReactNode;
  icon?: any;
  badge?: string;
  disabled?: boolean;
}

export type CustomSelectOptionItem =
  | string
  | number
  | CustomSelectOption
  | { value: string | number; label: React.ReactNode; icon?: any; badge?: string; disabled?: boolean };

export interface CustomSelectProps {
  value: string | number;
  onChange: (value: any) => void;
  options: CustomSelectOptionItem[];
  placeholder?: string;
  label?: string;
  required?: boolean;
  icon?: any;
  className?: string;
  buttonClassName?: string;
  dropdownClassName?: string;
  variant?: "default" | "pill" | "compact" | "outline" | "subtle";
  disabled?: boolean;
  align?: "left" | "right";
  id?: string;
  name?: string;
  title?: string;
}

export default function CustomSelect({
  value,
  onChange,
  options,
  placeholder = "Pilih...",
  label,
  required = false,
  icon,
  className = "",
  buttonClassName = "",
  dropdownClassName = "",
  variant = "default",
  disabled = false,
  align = "left",
  id,
  name,
  title,
}: CustomSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Normalize options to handle string[], number[], or object arrays
  const normalizedOptions: CustomSelectOption[] = useMemo(() => {
    return options.map((opt) => {
      if (typeof opt === "string" || typeof opt === "number") {
        return { value: opt, label: String(opt) };
      }
      return opt as CustomSelectOption;
    });
  }, [options]);

  // Close when clicked outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  // Handle keyboard navigation (Escape to close)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  const selectedOption = normalizedOptions.find((opt) => String(opt.value) === String(value));

  const getVariantStyles = () => {
    switch (variant) {
      case "pill":
        return "rounded-full px-4 py-2 border border-black/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-[#0AB600] dark:hover:border-[#0AB600]";
      case "compact":
        return "rounded-xl px-2.5 py-1.5 border border-black/10 dark:border-white/10 bg-white dark:bg-[#000000] text-xs font-bold text-slate-800 dark:text-slate-100 hover:border-[#0AB600]";
      case "subtle":
        return "rounded-2xl px-3 py-1.5 bg-black/5 dark:bg-white/5 border border-transparent hover:border-black/10 dark:hover:border-white/10 text-xs font-bold text-slate-700 dark:text-slate-200";
      case "outline":
        return "rounded-2xl px-3.5 py-2 border border-slate-300 dark:border-slate-700 bg-transparent text-xs font-semibold text-slate-800 dark:text-slate-100 hover:border-[#0AB600]";
      default:
        return "rounded-2xl px-3.5 py-2.5 border border-black/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 hover:border-[#0AB600] dark:hover:border-[#0AB600]";
    }
  };

  return (
    <div
      ref={containerRef}
      className={`relative inline-block text-left select-none ${className}`}
      id={id}
    >
      {/* Optional Form Label */}
      {label && (
        <label className="block text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 mb-1">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {/* Hidden input for standard forms */}
      {name && <input type="hidden" name={name} value={value} />}

      {/* Trigger Button */}
      <button
        type="button"
        disabled={disabled}
        onClick={() => !disabled && setIsOpen((prev) => !prev)}
        title={title}
        className={`group flex items-center justify-between gap-2.5 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#0AB600]/30 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${getVariantStyles()} ${buttonClassName}`}
      >
        <div className="flex items-center gap-2 min-w-0 flex-1 text-left">
          {icon && (
            <span className="text-[#0AB600] shrink-0">
              {typeof icon === "object" && "icon" in icon ? (
                <FontAwesomeIcon icon={icon} className="w-3 h-3" />
              ) : (
                icon
              )}
            </span>
          )}
          <span className="truncate">
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </div>

        <FontAwesomeIcon
          icon={faChevronDown}
          className={`w-2.5 h-2.5 text-slate-400 group-hover:text-[#0AB600] transition-transform duration-200 shrink-0 ${
            isOpen ? "rotate-180 text-[#0AB600]" : ""
          }`}
        />
      </button>

      {/* Dropdown Menu Popover */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className={`absolute z-50 mt-1.5 min-w-[180px] w-max max-w-[320px] max-h-64 overflow-y-auto bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-slate-800 rounded-2xl p-1.5 shadow-xl shadow-black/10 dark:shadow-black/60 focus:outline-none ${
              align === "right" ? "right-0" : "left-0"
            } ${dropdownClassName}`}
            style={{
              scrollbarWidth: "none",
            }}
          >
            <div className="space-y-0.5">
              {normalizedOptions.map((opt) => {
                const isSelected = String(opt.value) === String(value);
                const isDisabled = opt.disabled;

                return (
                  <button
                    key={String(opt.value)}
                    type="button"
                    disabled={isDisabled}
                    onClick={() => {
                      if (!isDisabled) {
                        onChange(opt.value);
                        setIsOpen(false);
                      }
                    }}
                    className={`w-full text-left px-3 py-2 rounded-xl text-xs flex items-center justify-between gap-2.5 transition-all duration-150 cursor-pointer ${
                      isSelected
                        ? "bg-[#0AB600] text-white font-bold shadow-xs"
                        : isDisabled
                        ? "opacity-40 cursor-not-allowed text-slate-400"
                        : "text-slate-700 dark:text-slate-200 hover:bg-[#0AB600]/10 hover:text-[#0AB600] dark:hover:bg-[#0AB600]/20 dark:hover:text-[#0AB600] font-medium"
                    }`}
                  >
                    <div className="flex items-center gap-2 min-w-0 flex-1">
                      {opt.icon && (
                        <span
                          className={`shrink-0 ${
                            isSelected ? "text-white" : "text-[#0AB600]"
                          }`}
                        >
                          <FontAwesomeIcon icon={opt.icon} className="w-3 h-3" />
                        </span>
                      )}
                      <span className="truncate">{opt.label}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {opt.badge && (
                        <span
                          className={`px-1.5 py-0.5 text-[10px] rounded-md font-bold uppercase ${
                            isSelected
                              ? "bg-white/20 text-white"
                              : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                          }`}
                        >
                          {opt.badge}
                        </span>
                      )}
                      {isSelected && (
                        <FontAwesomeIcon
                          icon={faCheck}
                          className="w-3 h-3 text-white shrink-0 ml-1"
                        />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
