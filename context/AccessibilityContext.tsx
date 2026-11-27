"use client";

import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from "react";
import { useTheme } from "./ThemeContext";
import { useLanguage } from "./LanguageContext";

export type FontFamilyType = "default" | "dyslexic" | "serif" | "sans" | "mono";
export type ContrastType = "normal" | "high" | "inverted" | "grayscale" | "sepia";
export type LineHeightType = "normal" | "relaxed" | "loose";
export type LetterSpacingType = "normal" | "wide" | "wider";
export type TextAlignType = "initial" | "left" | "center" | "justify";

export interface AccessibilitySettings {
  fontSize: number; // 85, 100, 115, 130, 150
  fontFamily: FontFamilyType;
  contrast: ContrastType;
  lineHeight: LineHeightType;
  letterSpacing: LetterSpacingType;
  textAlign: TextAlignType;
  highlightLinks: boolean;
  bigCursor: boolean;
  readingGuide: boolean;
  reduceMotion: boolean;
  textToSpeech: boolean;
  speechRate: number;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  fontSize: 100,
  fontFamily: "default",
  contrast: "normal",
  lineHeight: "normal",
  letterSpacing: "normal",
  textAlign: "initial",
  highlightLinks: false,
  bigCursor: false,
  readingGuide: false,
  reduceMotion: false,
  textToSpeech: false,
  speechRate: 1.0,
};

interface AccessibilityContextType {
  settings: AccessibilitySettings;
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  toggleOpen: () => void;
  updateSetting: <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => void;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
  resetAll: () => void;
  isSpeaking: boolean;
  stopSpeaking: () => void;
  speakText: (text: string) => void;
  mouseY: number;
}

const AccessibilityContext = createContext<AccessibilityContextType | undefined>(undefined);

const STORAGE_KEY = "stas_a11y_settings";

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();

  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [isOpen, setIsOpen] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [mouseY, setMouseY] = useState(0);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Load saved settings
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setSettings((prev) => ({ ...prev, ...parsed }));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save settings on update
  const saveSettings = useCallback((newSettings: AccessibilitySettings) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newSettings));
    } catch {
      // ignore
    }
  }, []);

  const updateSetting = useCallback(
    <K extends keyof AccessibilitySettings>(key: K, value: AccessibilitySettings[K]) => {
      setSettings((prev) => {
        const updated = { ...prev, [key]: value };
        saveSettings(updated);
        return updated;
      });
    },
    [saveSettings]
  );

  const increaseFontSize = useCallback(() => {
    setSettings((prev) => {
      const sizes = [85, 100, 115, 130, 150];
      const currentIndex = sizes.indexOf(prev.fontSize);
      const nextIndex = Math.min(sizes.length - 1, (currentIndex === -1 ? 1 : currentIndex) + 1);
      const updated = { ...prev, fontSize: sizes[nextIndex] };
      saveSettings(updated);
      return updated;
    });
  }, [saveSettings]);

  const decreaseFontSize = useCallback(() => {
    setSettings((prev) => {
      const sizes = [85, 100, 115, 130, 150];
      const currentIndex = sizes.indexOf(prev.fontSize);
      const nextIndex = Math.max(0, (currentIndex === -1 ? 1 : currentIndex) - 1);
      const updated = { ...prev, fontSize: sizes[nextIndex] };
      saveSettings(updated);
      return updated;
    });
  }, [saveSettings]);

  const resetAll = useCallback(() => {
    setSettings(DEFAULT_SETTINGS);
    saveSettings(DEFAULT_SETTINGS);
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, [saveSettings]);

  const toggleOpen = useCallback(() => setIsOpen((prev) => !prev), []);

  // Track mouse Y position for Reading Guide
  useEffect(() => {
    if (!settings.readingGuide) return;
    const handleMouseMove = (e: MouseEvent) => {
      setMouseY(e.clientY);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [settings.readingGuide]);

  // Apply DOM classes and CSS variables
  useEffect(() => {
    const doc = document.documentElement;

    // Font size scaling
    doc.style.setProperty("--a11y-font-scale", `${settings.fontSize / 100}`);

    // Line height
    let lh = "normal";
    if (settings.lineHeight === "relaxed") lh = "1.8";
    if (settings.lineHeight === "loose") lh = "2.2";
    doc.style.setProperty("--a11y-line-height", lh);

    // Letter spacing
    let ls = "normal";
    if (settings.letterSpacing === "wide") ls = "0.05em";
    if (settings.letterSpacing === "wider") ls = "0.12em";
    doc.style.setProperty("--a11y-letter-spacing", ls);

    // Text align
    doc.style.setProperty("--a11y-text-align", settings.textAlign);

    // Attributes for styling
    doc.setAttribute("data-a11y-font", settings.fontFamily);
    doc.setAttribute("data-a11y-contrast", settings.contrast);
    doc.setAttribute("data-a11y-links", String(settings.highlightLinks));
    doc.setAttribute("data-a11y-cursor", String(settings.bigCursor));
    doc.setAttribute("data-a11y-motion", settings.reduceMotion ? "reduced" : "normal");

    // Clean up or sync high contrast with theme
    if (settings.contrast === "high") {
      doc.classList.add("dark");
    }
  }, [settings]);

  // Text-To-Speech implementation
  const stopSpeaking = useCallback(() => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  }, []);

  const speakText = useCallback(
    (text: string) => {
      if (!("speechSynthesis" in window) || !text.trim()) return;

      window.speechSynthesis.cancel();

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = settings.speechRate;
      utterance.lang = language === "en" ? "en-US" : "id-ID";

      utterance.onstart = () => setIsSpeaking(true);
      utterance.onend = () => setIsSpeaking(false);
      utterance.onerror = () => setIsSpeaking(false);

      speechRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    },
    [language, settings.speechRate]
  );

  // Click-to-read listener when Text-to-Speech is active
  useEffect(() => {
    if (!settings.textToSpeech) return;

    const handleClickToSpeak = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;

      // Ignore clicks inside the accessibility widget or buttons
      if (target.closest("#a11y-widget-panel") || target.closest("#a11y-widget-toggle")) {
        return;
      }

      const text = target.innerText || target.textContent || "";
      if (text.trim().length > 1) {
        speakText(text.trim());
      }
    };

    document.addEventListener("click", handleClickToSpeak);
    return () => {
      document.removeEventListener("click", handleClickToSpeak);
    };
  }, [settings.textToSpeech, speakText]);

  return (
    <AccessibilityContext.Provider
      value={{
        settings,
        isOpen,
        setIsOpen,
        toggleOpen,
        updateSetting,
        increaseFontSize,
        decreaseFontSize,
        resetAll,
        isSpeaking,
        stopSpeaking,
        speakText,
        mouseY,
      }}
    >
      {children}

      {/* Reading Guide Line Overlay */}
      {settings.readingGuide && (
        <div
          className="fixed left-0 right-0 pointer-events-none z-[9999] transition-transform duration-75 ease-out"
          style={{
            top: `${mouseY}px`,
            transform: "translateY(-50%)",
          }}
        >
          <div className="w-full h-1 bg-[#0AB600] shadow-[0_0_12px_rgba(10,182,0,0.8)] opacity-90" />
          <div className="w-full h-8 bg-[#0AB600]/10 backdrop-blur-[1px] pointer-events-none" />
        </div>
      )}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error("useAccessibility must be used within an AccessibilityProvider");
  }
  return context;
}
