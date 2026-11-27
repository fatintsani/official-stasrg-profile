"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUniversalAccess,
  faXmark,
  faFont,
  faPalette,
  faEye,
  faVolumeHigh,
  faRotateRight,
  faMinus,
  faPlus,
  faSun,
  faMoon,
  faCircleHalfStroke,
  faSliders,
  faTextHeight,
  faStop,
  faVolumeXmark,
  faCheck,
  faMousePointer,
  faLinesLeaning,
  faLink,
  faBan,
  faAlignLeft,
  faAlignCenter,
  faAlignJustify,
} from "@fortawesome/free-solid-svg-icons";
import { useAccessibility, FontFamilyType, ContrastType, LineHeightType, LetterSpacingType, TextAlignType } from "@/context/AccessibilityContext";
import { useTheme } from "@/context/ThemeContext";
import { useLanguage } from "@/context/LanguageContext";

export default function AccessibilityWidget() {
  const {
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
  } = useAccessibility();

  const { theme, setTheme } = useTheme();
  const { language, setLanguage } = useLanguage();
  const isId = language !== "en";

  const [activeTab, setActiveTab] = useState<"text" | "color" | "tools" | "audio">("text");

  // Check if any non-default setting is currently active
  const isAnyModified =
    settings.fontSize !== 100 ||
    settings.fontFamily !== "default" ||
    settings.contrast !== "normal" ||
    settings.lineHeight !== "normal" ||
    settings.letterSpacing !== "normal" ||
    settings.textAlign !== "initial" ||
    settings.highlightLinks ||
    settings.bigCursor ||
    settings.readingGuide ||
    settings.reduceMotion ||
    settings.textToSpeech;

  return (
    <>
      {/* Floating Accessibility Trigger Button */}
      <div className="fixed bottom-6 left-6 z-40 flex items-center gap-2">
        <motion.button
          id="a11y-widget-toggle"
          type="button"
          onClick={toggleOpen}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          className={`w-13 h-13 rounded-full flex items-center justify-center transition-all shadow-xl cursor-pointer select-none relative ${
            isOpen || isAnyModified
              ? "bg-[#0AB600] text-white ring-4 ring-[#0AB600]/30 shadow-[#0AB600]/40"
              : "bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-[#0AB600] dark:hover:bg-[#0AB600] dark:hover:text-white"
          }`}
          title={isId ? "Pusat Aksesibilitas Web" : "Web Accessibility Center"}
          aria-label="Toggle Accessibility Panel"
        >
          <FontAwesomeIcon icon={faUniversalAccess} className="w-6 h-6" />

          {/* Active indicator dot */}
          {isAnyModified && !isOpen && (
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#0AB600] border-2 border-white dark:border-black flex items-center justify-center">
              <span className="w-1.5 h-1.5 rounded-full bg-white animate-ping" />
            </span>
          )}
        </motion.button>

        {/* Live Audio Narration Floating Pill */}
        <AnimatePresence>
          {isSpeaking && (
            <motion.div
              initial={{ opacity: 0, x: -10, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -10, scale: 0.9 }}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900 text-white text-xs font-bold shadow-lg border border-slate-700"
            >
              <span className="w-2 h-2 rounded-full bg-[#0AB600] animate-pulse" />
              <span>{isId ? "Membaca Teks..." : "Speaking..."}</span>
              <button
                type="button"
                onClick={stopSpeaking}
                className="ml-1 p-1 hover:text-red-400 cursor-pointer"
                title={isId ? "Hentikan Suara" : "Stop Speech"}
              >
                <FontAwesomeIcon icon={faStop} className="w-3 h-3" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Accessibility Modal Drawer Panel */}
      <AnimatePresence>
        {isOpen && (
          <div
            id="a11y-widget-backdrop"
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-start p-3 sm:p-6 bg-black/50 backdrop-blur-xs"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <motion.div
              id="a11y-widget-panel"
              initial={{ opacity: 0, y: 30, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-md bg-white dark:bg-[#0A0A0A] border border-slate-200 dark:border-slate-800 rounded-3xl sm:rounded-[32px] shadow-2xl overflow-hidden flex flex-col max-h-[85vh]"
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/70 dark:bg-slate-900/40">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/15 text-[#0AB600] flex items-center justify-center font-bold">
                    <FontAwesomeIcon icon={faUniversalAccess} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white tracking-tight">
                      {isId ? "Pusat Aksesibilitas" : "Accessibility Hub"}
                    </h3>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                      {isId ? "Sesuaikan tampilan & kenyamanan baca" : "Customize visual & reading experience"}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-8 h-8 rounded-full bg-slate-200/70 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 flex items-center justify-center transition-colors cursor-pointer"
                  title={isId ? "Tutup" : "Close"}
                >
                  <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
                </button>
              </div>

              {/* Navigation Tabs */}
              <div className="grid grid-cols-4 p-1.5 bg-slate-100 dark:bg-slate-900/80 border-b border-slate-200/80 dark:border-slate-800 text-xs font-bold">
                <button
                  type="button"
                  onClick={() => setActiveTab("text")}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    activeTab === "text"
                      ? "bg-white dark:bg-black text-[#0AB600] shadow-xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  }`}
                >
                  <FontAwesomeIcon icon={faFont} className="w-3.5 h-3.5" />
                  <span className="text-[10px]">{isId ? "Teks" : "Text"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("color")}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    activeTab === "color"
                      ? "bg-white dark:bg-black text-[#0AB600] shadow-xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  }`}
                >
                  <FontAwesomeIcon icon={faPalette} className="w-3.5 h-3.5" />
                  <span className="text-[10px]">{isId ? "Warna" : "Color"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("tools")}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    activeTab === "tools"
                      ? "bg-white dark:bg-black text-[#0AB600] shadow-xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  }`}
                >
                  <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                  <span className="text-[10px]">{isId ? "Bantuan" : "Tools"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setActiveTab("audio")}
                  className={`py-2 rounded-xl flex flex-col items-center gap-1 transition-all cursor-pointer ${
                    activeTab === "audio"
                      ? "bg-white dark:bg-black text-[#0AB600] shadow-xs"
                      : "text-slate-500 hover:text-slate-800 dark:hover:text-white"
                  }`}
                >
                  <FontAwesomeIcon icon={faVolumeHigh} className="w-3.5 h-3.5" />
                  <span className="text-[10px]">{isId ? "Suara" : "Speech"}</span>
                </button>
              </div>

              {/* Tab Content Body */}
              <div className="p-5 overflow-y-auto space-y-5 flex-1 no-scrollbar text-xs">
                {/* 1. TEXT & TYPOGRAPHY TAB */}
                {activeTab === "text" && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* Font Size Stepper */}
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-slate-800 dark:text-slate-200">
                          {isId ? "Ukuran Huruf / Font Size" : "Font Size Scaling"}
                        </span>
                        <span className="font-mono font-bold text-[#0AB600] bg-[#0AB600]/10 px-2 py-0.5 rounded-md">
                          {settings.fontSize}%
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={decreaseFontSize}
                          disabled={settings.fontSize <= 85}
                          className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faMinus} className="w-3 h-3" />
                          <span>{isId ? "Perkecil" : "Smaller"}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => updateSetting("fontSize", 100)}
                          className="px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white font-semibold cursor-pointer"
                        >
                          100%
                        </button>
                        <button
                          type="button"
                          onClick={increaseFontSize}
                          disabled={settings.fontSize >= 150}
                          className="flex-1 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 font-bold flex items-center justify-center gap-1.5 disabled:opacity-40 cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                          <span>{isId ? "Perbesar" : "Larger"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Font Family Switcher */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Jenis Huruf (Font Family)" : "Font Family Selection"}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { id: "default" as FontFamilyType, label: "Default (Jakarta)", font: "font-sans" },
                          { id: "dyslexic" as FontFamilyType, label: "Dyslexic Friendly", font: "font-dyslexic" },
                          { id: "sans" as FontFamilyType, label: "Clean Sans", font: "font-sans" },
                          { id: "serif" as FontFamilyType, label: "Editorial Serif", font: "font-serif" },
                          { id: "mono" as FontFamilyType, label: "Code Monospace", font: "font-mono" },
                        ].map((f) => (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => updateSetting("fontFamily", f.id)}
                            className={`p-2.5 rounded-xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                              settings.fontFamily === f.id
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                                : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <span className="truncate">{f.label}</span>
                            {settings.fontFamily === f.id && (
                              <FontAwesomeIcon icon={faCheck} className="w-3 h-3 text-[#0AB600]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Line Spacing */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Jarak Spasi Baris" : "Line Height / Spacing"}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "normal" as LineHeightType, label: isId ? "Normal" : "Normal" },
                          { id: "relaxed" as LineHeightType, label: isId ? "Sedang" : "Relaxed" },
                          { id: "loose" as LineHeightType, label: isId ? "Luas" : "Loose" },
                        ].map((lh) => (
                          <button
                            key={lh.id}
                            type="button"
                            onClick={() => updateSetting("lineHeight", lh.id)}
                            className={`py-2 rounded-xl border text-center font-semibold transition-all cursor-pointer ${
                              settings.lineHeight === lh.id
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                                : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {lh.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Letter Spacing */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Jarak Antar Huruf (Tracking)" : "Letter Spacing"}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { id: "normal" as LetterSpacingType, label: isId ? "Standar" : "Normal" },
                          { id: "wide" as LetterSpacingType, label: isId ? "Lebar" : "Wide" },
                          { id: "wider" as LetterSpacingType, label: isId ? "Sangat Lebar" : "Wider" },
                        ].map((ls) => (
                          <button
                            key={ls.id}
                            type="button"
                            onClick={() => updateSetting("letterSpacing", ls.id)}
                            className={`py-2 rounded-xl border text-center font-semibold transition-all cursor-pointer ${
                              settings.letterSpacing === ls.id
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                                : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {ls.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Text Alignment */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Perataan Paragraf" : "Text Alignment"}
                      </span>
                      <div className="grid grid-cols-4 gap-2">
                        {[
                          { id: "initial" as TextAlignType, label: isId ? "Default" : "Default", icon: faSliders },
                          { id: "left" as TextAlignType, label: isId ? "Kiri" : "Left", icon: faAlignLeft },
                          { id: "center" as TextAlignType, label: isId ? "Tengah" : "Center", icon: faAlignCenter },
                          { id: "justify" as TextAlignType, label: isId ? "Rata" : "Justify", icon: faAlignJustify },
                        ].map((ta) => (
                          <button
                            key={ta.id}
                            type="button"
                            onClick={() => updateSetting("textAlign", ta.id)}
                            className={`py-2 rounded-xl border flex flex-col items-center gap-1 font-semibold transition-all cursor-pointer ${
                              settings.textAlign === ta.id
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                                : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <FontAwesomeIcon icon={ta.icon} className="w-3 h-3" />
                            <span className="text-[10px]">{ta.label}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. COLOR & CONTRAST TAB */}
                {activeTab === "color" && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* Theme Mode Quick Select */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Mode Tampilan / Tema Dasar" : "Base Theme Mode"}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setTheme("light");
                            updateSetting("contrast", "normal");
                          }}
                          className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                            theme === "light" && settings.contrast === "normal"
                              ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                              : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <FontAwesomeIcon icon={faSun} className="w-4 h-4 text-amber-500" />
                          <span>{isId ? "Mode Terang" : "Light Mode"}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setTheme("dark");
                            updateSetting("contrast", "normal");
                          }}
                          className={`p-3 rounded-2xl border flex items-center gap-3 transition-all cursor-pointer ${
                            theme === "dark" && settings.contrast === "normal"
                              ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                              : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <FontAwesomeIcon icon={faMoon} className="w-4 h-4 text-indigo-400" />
                          <span>{isId ? "Mode Gelap" : "Dark Mode"}</span>
                        </button>
                      </div>
                    </div>

                    {/* Special Accessibility Contrast Modes */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Preset Kontras Khusus" : "Special Contrast Profiles"}
                      </span>
                      <div className="space-y-2">
                        {[
                          {
                            id: "normal" as ContrastType,
                            title: isId ? "Kontras Standar" : "Standard Contrast",
                            desc: isId ? "Tampilan palet resmi STAS-RG" : "Official STAS-RG branding",
                          },
                          {
                            id: "high" as ContrastType,
                            title: isId ? "Kontras Tinggi (High Contrast)" : "High Contrast Mode",
                            desc: isId ? "Latar hitam pekat & teks kuning cerah" : "Deep black & vibrant yellow text",
                          },
                          {
                            id: "inverted" as ContrastType,
                            title: isId ? "Warna Terbalik (Inverted)" : "Inverted Colors",
                            desc: isId ? "Pembalikan spektrum warna total" : "Inverted color spectrum",
                          },
                          {
                            id: "grayscale" as ContrastType,
                            title: isId ? "Monokrom (Hitam Putih)" : "Grayscale / Monochrome",
                            desc: isId ? "Menghilangkan semua saturasi warna" : "Desaturates all screen colors",
                          },
                          {
                            id: "sepia" as ContrastType,
                            title: isId ? "Sepia (Pelindung Mata)" : "Sepia Eye Comfort",
                            desc: isId ? "Nuansa hangat ramah penglihatan malam" : "Warm tone for night reading",
                          },
                        ].map((c) => (
                          <button
                            key={c.id}
                            type="button"
                            onClick={() => updateSetting("contrast", c.id)}
                            className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                              settings.contrast === c.id
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-slate-900 dark:text-white ring-1 ring-[#0AB600]"
                                : "border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            <div>
                              <div className="font-bold text-xs">{c.title}</div>
                              <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">{c.desc}</div>
                            </div>
                            {settings.contrast === c.id && (
                              <FontAwesomeIcon icon={faCheck} className="w-4 h-4 text-[#0AB600]" />
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* 3. VISUAL TOOLS TAB */}
                {activeTab === "tools" && (
                  <div className="space-y-3 animate-fadeIn">
                    {[
                      {
                        key: "bigCursor" as const,
                        icon: faMousePointer,
                        title: isId ? "Kursor Mouse Besar" : "Large Mouse Cursor",
                        desc: isId ? "Memperbesar pointer agar mudah dilacak" : "Enlarges the cursor for easier tracking",
                        value: settings.bigCursor,
                      },
                      {
                        key: "readingGuide" as const,
                        icon: faLinesLeaning,
                        title: isId ? "Garis Pandu Baca (Ruler)" : "Reading Guide / Ruler",
                        desc: isId ? "Garis fokus horizontal yang mengikuti kursor" : "Horizontal guide line following mouse",
                        value: settings.readingGuide,
                      },
                      {
                        key: "highlightLinks" as const,
                        icon: faLink,
                        title: isId ? "Sorot Seluruh Tautan (Links)" : "Highlight All Links",
                        desc: isId ? "Garis bawah tebal & sorot kuning pada link" : "Underline and highlight clickable links",
                        value: settings.highlightLinks,
                      },
                      {
                        key: "reduceMotion" as const,
                        icon: faBan,
                        title: isId ? "Hentikan Animasi (Reduce Motion)" : "Pause Animations",
                        desc: isId ? "Mematikan efek gerak dan transisi dinamis" : "Disable transitions & moving effects",
                        value: settings.reduceMotion,
                      },
                    ].map((tool) => (
                      <div
                        key={tool.key}
                        className="p-3.5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/40 flex items-center justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                          <div className="w-8 h-8 rounded-xl bg-slate-200/70 dark:bg-slate-800 text-[#0AB600] flex items-center justify-center shrink-0 mt-0.5">
                            <FontAwesomeIcon icon={tool.icon} className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <div className="font-bold text-slate-800 dark:text-slate-200 text-xs">
                              {tool.title}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {tool.desc}
                            </div>
                          </div>
                        </div>

                        {/* Switch Toggle */}
                        <button
                          type="button"
                          onClick={() => updateSetting(tool.key, !tool.value)}
                          className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer shrink-0 ${
                            tool.value ? "bg-[#0AB600]" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <motion.div
                            animate={{ x: tool.value ? 22 : 2 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5"
                          />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                {/* 4. AUDIO & LANGUAGE TAB */}
                {activeTab === "audio" && (
                  <div className="space-y-4 animate-fadeIn">
                    {/* Text-to-Speech Toggle */}
                    <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2.5">
                          <FontAwesomeIcon icon={faVolumeHigh} className="w-4 h-4 text-[#0AB600]" />
                          <div>
                            <div className="font-bold text-slate-900 dark:text-white text-xs">
                              {isId ? "Pembaca Teks (Screen Reader)" : "Click-to-Speak Reader"}
                            </div>
                            <div className="text-[10px] text-slate-500 dark:text-slate-400">
                              {isId ? "Klik teks mana pun untuk didengarkan" : "Click any text on the page to hear it"}
                            </div>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => updateSetting("textToSpeech", !settings.textToSpeech)}
                          className={`w-11 h-6 rounded-full transition-colors relative cursor-pointer ${
                            settings.textToSpeech ? "bg-[#0AB600]" : "bg-slate-300 dark:bg-slate-700"
                          }`}
                        >
                          <motion.div
                            animate={{ x: settings.textToSpeech ? 22 : 2 }}
                            transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            className="w-5 h-5 rounded-full bg-white shadow-md absolute top-0.5"
                          />
                        </button>
                      </div>

                      {/* Test Speech Button */}
                      <div className="pt-2 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
                        <button
                          type="button"
                          onClick={() =>
                            speakText(
                              isId
                                ? "Selamat datang di Center of Excellence Sustainable Technology and Applied Sciences Research Group Universitas Telkom."
                                : "Welcome to the Center of Excellence Sustainable Technology and Applied Sciences Research Group at Telkom University."
                            )
                          }
                          className="px-3 py-1.5 rounded-xl bg-[#0AB600] text-white text-[11px] font-bold hover:bg-[#166000] transition-colors cursor-pointer"
                        >
                          {isId ? "Uji Suara Pembaca" : "Test Sample Voice"}
                        </button>

                        {isSpeaking && (
                          <button
                            type="button"
                            onClick={stopSpeaking}
                            className="px-3 py-1.5 rounded-xl bg-red-600 text-white text-[11px] font-bold hover:bg-red-700 transition-colors cursor-pointer"
                          >
                            {isId ? "Berhenti" : "Stop"}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Speech Speed */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Kecepatan Suara Pembaca" : "Speech Reading Speed"}
                      </span>
                      <div className="grid grid-cols-3 gap-2">
                        {[
                          { val: 0.8, label: isId ? "0.8x (Lambat)" : "0.8x (Slow)" },
                          { val: 1.0, label: isId ? "1.0x (Normal)" : "1.0x (Normal)" },
                          { val: 1.25, label: isId ? "1.25x (Cepat)" : "1.25x (Fast)" },
                        ].map((spd) => (
                          <button
                            key={spd.val}
                            type="button"
                            onClick={() => updateSetting("speechRate", spd.val)}
                            className={`py-2 rounded-xl border text-center font-semibold transition-all cursor-pointer ${
                              settings.speechRate === spd.val
                                ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                                : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                            }`}
                          >
                            {spd.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quick Language Switcher */}
                    <div>
                      <span className="font-bold text-slate-800 dark:text-slate-200 block mb-2">
                        {isId ? "Pilihan Bahasa Utama" : "Primary Language"}
                      </span>
                      <div className="grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setLanguage("id")}
                          className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            language === "id"
                              ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                              : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>🇮🇩</span>
                            <span>Bahasa Indonesia</span>
                          </span>
                          {language === "id" && <FontAwesomeIcon icon={faCheck} className="w-3 h-3 text-[#0AB600]" />}
                        </button>

                        <button
                          type="button"
                          onClick={() => setLanguage("en")}
                          className={`p-3 rounded-2xl border text-left flex items-center justify-between transition-all cursor-pointer ${
                            language === "en"
                              ? "border-[#0AB600] bg-[#0AB600]/10 text-[#0AB600] font-bold"
                              : "border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300"
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span>🇬🇧</span>
                            <span>English</span>
                          </span>
                          {language === "en" && <FontAwesomeIcon icon={faCheck} className="w-3 h-3 text-[#0AB600]" />}
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer Actions: Reset & Close */}
              <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={resetAll}
                  disabled={!isAnyModified}
                  className="px-3.5 py-2.5 rounded-2xl text-xs font-bold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors flex items-center gap-1.5 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer"
                >
                  <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                  <span>{isId ? "Setel Ulang (Reset)" : "Reset Defaults"}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="px-5 py-2.5 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all shadow-xs cursor-pointer"
                >
                  <span>{isId ? "Terapkan & Tutup" : "Apply & Close"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
