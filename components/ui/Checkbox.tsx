"use client";

import React, { useId } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck } from "@fortawesome/free-solid-svg-icons";

export interface CheckboxProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label?: React.ReactNode;
  description?: React.ReactNode;
  badge?: string;
  size?: "sm" | "md" | "lg";
  containerClassName?: string;
  labelClassName?: string;
}

export default function Checkbox({
  checked,
  defaultChecked,
  onChange,
  disabled = false,
  label,
  description,
  badge,
  size = "md",
  className = "",
  containerClassName = "",
  labelClassName = "",
  id: customId,
  ...props
}: CheckboxProps) {
  const generatedId = useId();
  const inputId = customId || generatedId;

  const sizeStyles = {
    sm: {
      box: "w-3.5 h-3.5 rounded-md",
      icon: "w-2.5 h-2.5",
      text: "text-xs",
      gap: "gap-2",
    },
    md: {
      box: "w-4.5 h-4.5 rounded-lg",
      icon: "w-3 h-3",
      text: "text-xs sm:text-sm",
      gap: "gap-2.5",
    },
    lg: {
      box: "w-5.5 h-5.5 rounded-xl",
      icon: "w-3.5 h-3.5",
      text: "text-sm sm:text-base",
      gap: "gap-3",
    },
  };

  const currentSize = sizeStyles[size] || sizeStyles.md;

  return (
    <label
      htmlFor={inputId}
      className={`group flex items-start ${currentSize.gap} cursor-pointer select-none transition-all ${
        disabled ? "opacity-50 cursor-not-allowed" : ""
      } ${containerClassName}`}
    >
      <div className="relative flex items-center justify-center shrink-0 mt-0.5">
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          defaultChecked={defaultChecked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />

        {/* Custom Styled Box */}
        <div
          className={`${currentSize.box} flex items-center justify-center transition-all duration-200 border bg-white dark:bg-[#161616] border-neutral-300 dark:border-white/15 peer-hover:border-[#0AB600] peer-checked:bg-[#0AB600] peer-checked:border-[#0AB600] peer-checked:shadow-[0_0_12px_rgba(10,182,0,0.35)] peer-focus-visible:ring-2 peer-focus-visible:ring-[#0AB600] peer-focus-visible:ring-offset-2 dark:peer-focus-visible:ring-offset-black ${className}`}
        >
          {/* Animated Checkmark */}
          <motion.div
            initial={false}
            animate={{
              scale: checked ? 1 : 0,
              opacity: checked ? 1 : 0,
            }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            className="flex items-center justify-center text-white"
          >
            <FontAwesomeIcon icon={faCheck} className={currentSize.icon} />
          </motion.div>
        </div>
      </div>

      {(label || description) && (
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 flex-wrap">
            {label && (
              <span
                className={`font-semibold text-neutral-800 dark:text-neutral-200 group-hover:text-black dark:group-hover:text-white transition-colors ${currentSize.text} ${labelClassName}`}
              >
                {label}
              </span>
            )}
            {badge && (
              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#0AB600]/15 text-[#0AB600] border border-[#0AB600]/25">
                {badge}
              </span>
            )}
          </div>
          {description && (
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
              {description}
            </p>
          )}
        </div>
      )}
    </label>
  );
}
