"use client";

import React, { useState, useRef, useEffect, useCallback, useId } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";

export type TooltipPosition = "top" | "bottom" | "left" | "right";
export type TooltipAlign = "start" | "center" | "end";
export type TooltipVariant = "default" | "brand" | "glass" | "minimal" | "success" | "warning" | "danger" | "info";

export interface TooltipProps {
  children: React.ReactNode;
  /** Simple text content or main body of the tooltip */
  content?: React.ReactNode;
  /** Optional title for rich tooltips */
  title?: string;
  /** Optional badge text displayed next to the title (e.g., 'TRL-8', 'NEW', '⌘K') */
  badge?: string;
  /** Optional icon displayed in the header */
  icon?: React.ReactNode;
  /** Optional keyboard shortcut or helper tag at the bottom */
  shortcut?: string;
  /** Full custom ReactNode content (overrides content, title, badge) */
  customContent?: React.ReactNode;
  /** Position relative to the trigger element */
  position?: TooltipPosition;
  /** Alignment along the axis */
  align?: TooltipAlign;
  /** Visual style variant */
  variant?: TooltipVariant;
  /** Delay in milliseconds before showing the tooltip */
  delay?: number;
  /** Delay in milliseconds before hiding the tooltip */
  closeDelay?: number;
  /** Distance in pixels between trigger and tooltip */
  offset?: number;
  /** Whether the tooltip should have an arrow indicator */
  arrow?: boolean;
  /** Whether hovering over the tooltip keeps it open (useful for links/buttons inside) */
  interactive?: boolean;
  /** Disabled state */
  disabled?: boolean;
  /** Maximum width of the tooltip box */
  maxWidth?: number | string;
  /** Extra CSS classes for the tooltip container */
  className?: string;
  /** Extra CSS classes for the wrapper */
  wrapperClassName?: string;
  /** Trigger mode */
  trigger?: "hover" | "click" | "focus" | "both";
  /** Controlled open state */
  open?: boolean;
  /** Callback when open state changes */
  onOpenChange?: (open: boolean) => void;
}

export default function Tooltip({
  children,
  content,
  title,
  badge,
  icon,
  shortcut,
  customContent,
  position = "top",
  align = "center",
  variant = "default",
  delay = 150,
  closeDelay = 100,
  offset = 8,
  arrow = true,
  interactive = false,
  disabled = false,
  maxWidth = 320,
  className = "",
  wrapperClassName = "",
  trigger = "both",
  open: controlledOpen,
  onOpenChange,
}: TooltipProps) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(false);
  const isControlled = controlledOpen !== undefined;
  const isOpen = isControlled ? controlledOpen : uncontrolledOpen;

  const [coords, setCoords] = useState<{ x: number; y: number; actualPosition: TooltipPosition }>({
    x: 0,
    y: 0,
    actualPosition: position,
  });

  const triggerRef = useRef<HTMLDivElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const enterTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const exitTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [mounted, setMounted] = useState(false);
  const tooltipId = useId();

  useEffect(() => {
    setMounted(true);
    return () => {
      if (enterTimeoutRef.current) clearTimeout(enterTimeoutRef.current);
      if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    };
  }, []);

  const updateOpenState = useCallback(
    (nextState: boolean) => {
      if (!isControlled) {
        setUncontrolledOpen(nextState);
      }
      onOpenChange?.(nextState);
    },
    [isControlled, onOpenChange]
  );

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current) return;
    const triggerRect = triggerRef.current.getBoundingClientRect();
    const tooltipElement = tooltipRef.current;
    const tooltipWidth = tooltipElement ? tooltipElement.offsetWidth : 200;
    const tooltipHeight = tooltipElement ? tooltipElement.offsetHeight : 60;

    let targetX = 0;
    let targetY = 0;
    let computedPosition = position;

    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Auto flip logic if clipping outside viewport
    if (position === "top" && triggerRect.top - tooltipHeight - offset < 10) {
      computedPosition = "bottom";
    } else if (position === "bottom" && triggerRect.bottom + tooltipHeight + offset > viewportHeight - 10) {
      computedPosition = "top";
    } else if (position === "left" && triggerRect.left - tooltipWidth - offset < 10) {
      computedPosition = "right";
    } else if (position === "right" && triggerRect.right + tooltipWidth + offset > viewportWidth - 10) {
      computedPosition = "left";
    }

    if (computedPosition === "top" || computedPosition === "bottom") {
      targetY =
        computedPosition === "top"
          ? triggerRect.top - tooltipHeight - offset
          : triggerRect.bottom + offset;

      if (align === "start") {
        targetX = triggerRect.left;
      } else if (align === "end") {
        targetX = triggerRect.right - tooltipWidth;
      } else {
        targetX = triggerRect.left + (triggerRect.width - tooltipWidth) / 2;
      }
    } else {
      targetX =
        computedPosition === "left"
          ? triggerRect.left - tooltipWidth - offset
          : triggerRect.right + offset;

      if (align === "start") {
        targetY = triggerRect.top;
      } else if (align === "end") {
        targetY = triggerRect.bottom - tooltipHeight;
      } else {
        targetY = triggerRect.top + (triggerRect.height - tooltipHeight) / 2;
      }
    }

    // Boundary constraints to keep within screen viewport
    const padding = 12;
    targetX = Math.max(padding, Math.min(targetX, viewportWidth - tooltipWidth - padding));
    targetY = Math.max(padding, Math.min(targetY, viewportHeight - tooltipHeight - padding));

    setCoords({
      x: targetX,
      y: targetY,
      actualPosition: computedPosition,
    });
  }, [position, align, offset]);

  const showTooltip = useCallback(() => {
    if (disabled || (!content && !title && !customContent)) return;
    if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
    enterTimeoutRef.current = setTimeout(() => {
      calculatePosition();
      updateOpenState(true);
    }, delay);
  }, [disabled, content, title, customContent, delay, calculatePosition, updateOpenState]);

  const hideTooltip = useCallback(() => {
    if (enterTimeoutRef.current) clearTimeout(enterTimeoutRef.current);
    exitTimeoutRef.current = setTimeout(() => {
      updateOpenState(false);
    }, closeDelay);
  }, [closeDelay, updateOpenState]);

  // Recalculate on scroll, resize, or open change
  useEffect(() => {
    if (isOpen) {
      calculatePosition();
      const handleScrollOrResize = () => calculatePosition();
      window.addEventListener("scroll", handleScrollOrResize, true);
      window.addEventListener("resize", handleScrollOrResize);
      return () => {
        window.removeEventListener("scroll", handleScrollOrResize, true);
        window.removeEventListener("resize", handleScrollOrResize);
      };
    }
  }, [isOpen, calculatePosition]);

  // Style themes with explicit high-contrast text and title tokens
  const variantStyles: Record<
    TooltipVariant,
    { container: string; arrow: string; badge: string; title: string; content: string }
  > = {
    default: {
      container:
        "bg-slate-950/95 dark:bg-black/95 text-slate-100 border border-slate-800 dark:border-slate-800/80 shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-md",
      arrow: "bg-slate-950 dark:bg-black border-slate-800",
      badge: "bg-[#0AB600]/20 text-[#0AB600] border border-[#0AB600]/30",
      title: "text-white font-bold",
      content: "text-slate-200",
    },
    brand: {
      container:
        "bg-gradient-to-br from-slate-950 via-slate-900 to-[#166000]/40 text-white border border-[#0AB600]/40 shadow-[0_12px_36px_rgba(10,182,0,0.2)] backdrop-blur-md",
      arrow: "bg-slate-950 border-[#0AB600]/40",
      badge: "bg-[#0AB600] text-white shadow-xs",
      title: "text-white font-bold",
      content: "text-slate-200",
    },
    glass: {
      container:
        "bg-slate-900/95 text-white border border-slate-700/80 shadow-[0_16px_40px_rgba(0,0,0,0.4)] backdrop-blur-xl",
      arrow: "bg-slate-900 border-slate-700",
      badge: "bg-[#0AB600]/20 text-[#0AB600] border border-[#0AB600]/30",
      title: "text-white font-bold",
      content: "text-slate-200",
    },
    minimal: {
      container:
        "bg-slate-900 dark:bg-white text-white dark:text-slate-900 py-1.5 px-3 rounded-xl border border-slate-800 dark:border-slate-200 shadow-lg text-xs font-semibold",
      arrow: "bg-slate-900 dark:bg-white border-slate-800 dark:border-slate-200",
      badge: "bg-[#0AB600] text-white",
      title: "text-white dark:text-slate-900 font-bold",
      content: "text-slate-200 dark:text-slate-700",
    },
    success: {
      container:
        "bg-emerald-950/95 text-emerald-100 border border-emerald-500/40 shadow-[0_12px_36px_rgba(10,182,0,0.2)] backdrop-blur-md",
      arrow: "bg-emerald-950 border-emerald-500/40",
      badge: "bg-emerald-500 text-white",
      title: "text-white font-bold",
      content: "text-emerald-100",
    },
    warning: {
      container:
        "bg-amber-950/95 text-amber-100 border border-amber-500/40 shadow-[0_12px_36px_rgba(245,158,11,0.2)] backdrop-blur-md",
      arrow: "bg-amber-950 border-amber-500/40",
      badge: "bg-amber-500 text-black font-bold",
      title: "text-white font-bold",
      content: "text-amber-100",
    },
    danger: {
      container:
        "bg-rose-950/95 text-rose-100 border border-rose-500/40 shadow-[0_12px_36px_rgba(244,63,94,0.2)] backdrop-blur-md",
      arrow: "bg-rose-950 border-rose-500/40",
      badge: "bg-rose-500 text-white",
      title: "text-white font-bold",
      content: "text-rose-100",
    },
    info: {
      container:
        "bg-blue-950/95 text-blue-100 border border-blue-500/40 shadow-[0_12px_36px_rgba(59,130,246,0.2)] backdrop-blur-md",
      arrow: "bg-blue-950 border-blue-500/40",
      badge: "bg-blue-500 text-white",
      title: "text-white font-bold",
      content: "text-blue-100",
    },
  };

  const selectedTheme = variantStyles[variant];

  // Motion animation configs based on position
  const getMotionProps = (pos: TooltipPosition) => {
    const distance = 6;
    const initial: { opacity: number; scale: number; x?: number; y?: number } = { opacity: 0, scale: 0.94 };
    const animate: { opacity: number; scale: number; x: number; y: number } = { opacity: 1, scale: 1, x: 0, y: 0 };
    const exit: { opacity: number; scale: number; x?: number; y?: number } = { opacity: 0, scale: 0.94 };

    if (pos === "top") {
      initial.y = distance;
      exit.y = distance;
    } else if (pos === "bottom") {
      initial.y = -distance;
      exit.y = -distance;
    } else if (pos === "left") {
      initial.x = distance;
      exit.x = distance;
    } else if (pos === "right") {
      initial.x = -distance;
      exit.x = -distance;
    }

    return { initial, animate, exit };
  };

  const motionProps = getMotionProps(coords.actualPosition);

  // Arrow positioning styles
  const getArrowClasses = (pos: TooltipPosition) => {
    switch (pos) {
      case "top":
        return "bottom-[-5px] left-1/2 -translate-x-1/2 border-r border-b";
      case "bottom":
        return "top-[-5px] left-1/2 -translate-x-1/2 border-l border-t";
      case "left":
        return "right-[-5px] top-1/2 -translate-y-1/2 border-t border-r";
      case "right":
        return "left-[-5px] top-1/2 -translate-y-1/2 border-b border-l";
    }
  };

  // Event handlers for trigger element
  const triggerHandlers: React.HTMLAttributes<HTMLDivElement> = {};
  if (trigger === "hover" || trigger === "both") {
    triggerHandlers.onMouseEnter = showTooltip;
    triggerHandlers.onMouseLeave = hideTooltip;
  }
  if (trigger === "focus" || trigger === "both") {
    triggerHandlers.onFocus = showTooltip;
    triggerHandlers.onBlur = hideTooltip;
  }
  if (trigger === "click") {
    triggerHandlers.onClick = (e) => {
      e.stopPropagation();
      if (isOpen) hideTooltip();
      else showTooltip();
    };
  }

  // Tooltip content render
  const renderTooltipContent = () => {
    if (customContent) return customContent;

    const isRich = Boolean(title || badge || icon || shortcut);

    if (!isRich && variant === "minimal") {
      return <div className="text-xs leading-snug">{content}</div>;
    }

    return (
      <div className="space-y-1.5 text-left">
        {(title || badge || icon) && (
          <div className="flex items-center justify-between gap-2.5">
            <div className="flex items-center gap-1.5 min-w-0">
              {icon && <span className="text-[#0AB600] shrink-0 text-xs">{icon}</span>}
              {title && (
                <h5 className={`text-xs tracking-tight truncate ${selectedTheme.title}`}>
                  {title}
                </h5>
              )}
            </div>
            {badge && (
              <span
                className={`px-1.5 py-0.5 rounded text-[9px] font-extrabold uppercase tracking-wider shrink-0 ${selectedTheme.badge}`}
              >
                {badge}
              </span>
            )}
          </div>
        )}

        {content && (
          <div className={`text-xs leading-relaxed font-normal ${selectedTheme.content}`}>
            {content}
          </div>
        )}

        {shortcut && (
          <div className="pt-1.5 mt-1.5 border-t border-white/10 flex items-center justify-between text-[10px] text-slate-400">
            <span>Shortcut</span>
            <kbd className="px-1.5 py-0.5 rounded bg-white/10 font-mono text-[9px] text-[#0AB600] border border-white/10">
              {shortcut}
            </kbd>
          </div>
        )}
      </div>
    );
  };

  return (
    <>
      <div
        ref={triggerRef}
        className={`inline-block ${wrapperClassName}`}
        aria-describedby={isOpen ? tooltipId : undefined}
        {...triggerHandlers}
      >
        {children}
      </div>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {isOpen && (
              <motion.div
                id={tooltipId}
                role="tooltip"
                ref={tooltipRef}
                initial={motionProps.initial}
                animate={motionProps.animate}
                exit={motionProps.exit}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                style={{
                  position: "fixed",
                  left: `${coords.x}px`,
                  top: `${coords.y}px`,
                  maxWidth: typeof maxWidth === "number" ? `${maxWidth}px` : maxWidth,
                  zIndex: 99999,
                  pointerEvents: interactive ? "auto" : "none",
                }}
                onMouseEnter={interactive ? () => {
                  if (exitTimeoutRef.current) clearTimeout(exitTimeoutRef.current);
                } : undefined}
                onMouseLeave={interactive ? hideTooltip : undefined}
                className={`rounded-2xl p-3.5 ${selectedTheme.container} ${className}`}
              >
                {arrow && (
                  <div
                    className={`absolute w-2.5 h-2.5 rotate-45 pointer-events-none ${
                      selectedTheme.arrow
                    } ${getArrowClasses(coords.actualPosition)}`}
                  />
                )}
                <div className="relative z-10">{renderTooltipContent()}</div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
