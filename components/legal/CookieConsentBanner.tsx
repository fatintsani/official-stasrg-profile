"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faSliders,
  faCheck,
  faXmark,
  faLock,
  faSlidersH,
  faChartLine,
  faBullhorn,
  faCircleCheck,
  faCookieBite,
  faChevronRight,
  faRotateLeft,
  faExternalLinkAlt,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

export interface CookiePreferences {
  essential: boolean; // Always true
  preferences: boolean;
  analytics: boolean;
  marketing: boolean;
  timestamp: string;
}

const DEFAULT_PREFERENCES: CookiePreferences = {
  essential: true,
  preferences: true,
  analytics: true,
  marketing: false,
  timestamp: "",
};

export default function CookieConsentBanner() {
  const { language } = useLanguage();
  const isId = language !== "en";

  const [isVisible, setIsVisible] = useState(false);
  const [isManageModalOpen, setIsManageModalOpen] = useState(false);
  const [preferences, setPreferences] = useState<CookiePreferences>(DEFAULT_PREFERENCES);
  const [mounted, setMounted] = useState(false);

  // Check saved consent on mount
  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("stas_cookie_consent");
      if (saved) {
        const parsed = JSON.parse(saved);
        setPreferences({
          ...DEFAULT_PREFERENCES,
          ...parsed,
          essential: true,
        });
        setIsVisible(false);
      } else {
        // First time visitor: show banner with short smooth delay
        const timer = setTimeout(() => {
          setIsVisible(true);
        }, 1200);
        return () => clearTimeout(timer);
      }
    } catch {
      setIsVisible(true);
    }
  }, []);

  // Listen for global custom event to re-open settings from footer / settings button
  useEffect(() => {
    const handleOpenSettings = () => {
      setIsManageModalOpen(true);
      setIsVisible(true);
    };

    window.addEventListener("open-cookie-settings", handleOpenSettings);
    return () => window.removeEventListener("open-cookie-settings", handleOpenSettings);
  }, []);

  // Save consent
  const saveConsent = (prefs: CookiePreferences) => {
    const updated = {
      ...prefs,
      essential: true,
      timestamp: new Date().toISOString(),
    };
    setPreferences(updated);
    try {
      localStorage.setItem("stas_cookie_consent", JSON.stringify(updated));
    } catch {
      // storage error fallback
    }
    setIsVisible(false);
    setIsManageModalOpen(false);
  };

  // Accept All
  const handleAcceptAll = () => {
    saveConsent({
      essential: true,
      preferences: true,
      analytics: true,
      marketing: true,
      timestamp: new Date().toISOString(),
    });
  };

  // Reject Non-Essential
  const handleRejectNonEssential = () => {
    saveConsent({
      essential: true,
      preferences: false,
      analytics: false,
      marketing: false,
      timestamp: new Date().toISOString(),
    });
  };

  // Save custom preferences
  const handleSaveCustom = () => {
    saveConsent(preferences);
  };

  // Toggle individual category
  const toggleCategory = (key: keyof Omit<CookiePreferences, "essential" | "timestamp">) => {
    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!mounted) return null;

  return (
    <>
      {/* 1. FLOATING BOTTOM BANNER */}
      <AnimatePresence>
        {isVisible && !isManageModalOpen && (
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 40, scale: 0.96 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-auto sm:right-6 sm:max-w-xl z-50 pointer-events-auto"
          >
            <div className="bg-white/95 dark:bg-[#070D18]/95 backdrop-blur-xl rounded-3xl p-5 sm:p-6 border border-slate-200 dark:border-slate-800 shadow-2xl shadow-black/20 text-slate-900 dark:text-white">
              
              {/* Top Header */}
              <div className="flex items-start gap-3.5 mb-3.5">
                <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 dark:bg-[#0AB600]/20 text-[#0AB600] flex items-center justify-center shrink-0 border border-[#0AB600]/30 shadow-xs">
                  <FontAwesomeIcon icon={faCookieBite} className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] font-extrabold uppercase tracking-wider text-[#0AB600]">
                      {isId ? "Pelindungan Data Pribadi" : "Privacy & Cookie Policy"}
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsVisible(false)}
                      className="text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 text-xs p-1"
                      aria-label="Dismiss"
                    >
                      <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <h3 className="text-sm sm:text-base font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {isId ? "Kami Menghargai Privasi Anda" : "We Value Your Privacy"}
                  </h3>
                </div>
              </div>

              {/* Description Body */}
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {isId
                  ? "Portal CoE STAS-RG menggunakan cookie esensial dan teknologi terkait untuk memastikan keamanan sesi, menyimpan preferensi tampilan (tema & bahasa), serta mengukur performa riset sesuai standar UU PDP No. 27/2022."
                  : "The CoE STAS-RG portal uses essential cookies and secure local storage to maintain session authentication, preserve UI preferences (theme & language), and benchmark research performance under PDP Law No. 27/2022."}
                {" "}
                <Link
                  href="/privacy"
                  className="font-bold text-[#0AB600] hover:underline inline-flex items-center gap-1"
                >
                  <span>{isId ? "Kebijakan Privasi" : "Privacy Policy"}</span>
                </Link>
                {" & "}
                <Link
                  href="/terms"
                  className="font-bold text-[#0AB600] hover:underline inline-flex items-center gap-1"
                >
                  <span>{isId ? "Ketentuan" : "Terms"}</span>
                </Link>
                .
              </p>

              {/* Action Buttons Grid */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1 border-t border-slate-100 dark:border-slate-800/80">
                {/* Manage Preferences */}
                <button
                  type="button"
                  onClick={() => setIsManageModalOpen(true)}
                  className="px-3.5 py-2.5 rounded-xl bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-bold transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer order-3 sm:order-1"
                >
                  <FontAwesomeIcon icon={faSliders} className="w-3 h-3 text-[#0AB600]" />
                  <span>{isId ? "Kelola" : "Customize"}</span>
                </button>

                {/* Reject Non-Essential */}
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 text-slate-600 dark:text-slate-400 text-xs font-semibold transition-colors inline-flex items-center justify-center cursor-pointer order-2"
                >
                  <span>{isId ? "Hanya Esensial" : "Essential Only"}</span>
                </button>

                {/* Accept All */}
                <button
                  type="button"
                  onClick={handleAcceptAll}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all shadow-md shadow-[#0AB600]/25 inline-flex items-center justify-center gap-1.5 cursor-pointer order-1 sm:order-3"
                >
                  <FontAwesomeIcon icon={faCheck} className="w-3 h-3" />
                  <span>{isId ? "Terima Semua" : "Accept All"}</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. DETAILED PREFERENCES MODAL */}
      <AnimatePresence>
        {isManageModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsManageModalOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-md"
            />

            {/* Modal Dialog */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="relative w-full max-w-2xl bg-white dark:bg-[#070D18] rounded-3xl md:rounded-[36px] border border-slate-200 dark:border-slate-800 shadow-2xl z-10 overflow-hidden flex flex-col max-h-[90vh]"
            >
              {/* Modal Header */}
              <div className="p-6 sm:p-7 border-b border-slate-100 dark:border-slate-800 flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-[#0AB600] text-white flex items-center justify-center shadow-md shadow-[#0AB600]/25">
                    <FontAwesomeIcon icon={faShieldHalved} className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0AB600] block">
                      {isId ? "Pusat Preferensi Privasi" : "Privacy Preference Center"}
                    </span>
                    <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                      {isId ? "Kelola Preferensi Cookie & Data" : "Manage Cookie & Data Preferences"}
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setIsManageModalOpen(false)}
                  className="w-9 h-9 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-500 hover:text-slate-900 dark:hover:text-white flex items-center justify-center transition-colors"
                  aria-label="Close"
                >
                  <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Scrollable Body */}
              <div className="p-6 sm:p-7 space-y-4 overflow-y-auto flex-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {isId
                    ? "Ketika Anda mengunjungi portal CoE STAS-RG, situs dapat menyimpan atau mengambil informasi pada peramban Anda dalam bentuk cookie. Anda dapat memilih untuk mengaktifkan atau menonaktifkan kategori cookie tertentu di bawah ini."
                    : "When you visit the CoE STAS-RG portal, information may be stored on or retrieved from your browser in the form of cookies. You can choose to enable or disable specific cookie categories below."}
                </p>

                {/* Category 1: Strictly Necessary (Locked) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2.5">
                      <FontAwesomeIcon icon={faLock} className="w-3.5 h-3.5 text-[#0AB600]" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {isId ? "Cookie Esensial (Wajib)" : "Strictly Necessary Cookies"}
                      </h4>
                    </div>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600] text-[10px] font-bold uppercase tracking-wider border border-[#0AB600]/20">
                      {isId ? "Selalu Aktif" : "Always Active"}
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {isId
                      ? "Diperlukan agar portal dapat berfungsi dengan aman. Mencakup token autentikasi sesi periset, pencegahan pemalsuan permintaan lintas situs (CSRF), dan status verifikasi akun."
                      : "Required for core portal security and operation. Includes session authentication tokens, CSRF protection, and account verification states."}
                  </p>
                </div>

                {/* Category 2: Functional & Preferences (Toggleable) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2.5">
                      <FontAwesomeIcon icon={faSlidersH} className="w-3.5 h-3.5 text-[#0AB600]" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {isId ? "Preferensi & Personalisasi" : "Preferences & Functionality"}
                      </h4>
                    </div>
                    
                    {/* Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences.preferences}
                      onClick={() => toggleCategory("preferences")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        preferences.preferences ? "bg-[#0AB600]" : "bg-slate-300 dark:bg-slate-700"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          preferences.preferences ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {isId
                      ? "Menyimpan pengaturan pilihan bahasa (ID/EN), mode tema tampilan (Light/Dark mode), dan konfigurasi widget aksesibilitas agar tidak perlu diatur ulang saat membuka halaman baru."
                      : "Preserves UI language (ID/EN), theme styling (Light/Dark mode), and accessibility tool preferences across sessions."}
                  </p>
                </div>

                {/* Category 3: Analytics & Performance (Toggleable) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2.5">
                      <FontAwesomeIcon icon={faChartLine} className="w-3.5 h-3.5 text-[#0AB600]" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {isId ? "Analitik & Kinerja Riset" : "Analytics & Performance"}
                      </h4>
                    </div>
                    
                    {/* Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences.analytics}
                      onClick={() => toggleCategory("analytics")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        preferences.analytics ? "bg-[#0AB600]" : "bg-slate-300 dark:bg-slate-700"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          preferences.analytics ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {isId
                      ? "Membantu kami memahami statistik kunjungan publikasi, unduhan laporan riset, dan stabilitas performa portal untuk evaluasi Tridharma perguruan tinggi secara teragregasi."
                      : "Helps benchmark publication reads, prototype downloads, and server performance telemetry aggregated for academic evaluation."}
                  </p>
                </div>

                {/* Category 4: Research Notices & Updates (Toggleable) */}
                <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-2.5">
                      <FontAwesomeIcon icon={faBullhorn} className="w-3.5 h-3.5 text-[#0AB600]" />
                      <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white">
                        {isId ? "Pemberitahuan Event & Riset Terapan" : "Research & Event Announcements"}
                      </h4>
                    </div>
                    
                    {/* Toggle Switch */}
                    <button
                      type="button"
                      role="switch"
                      aria-checked={preferences.marketing}
                      onClick={() => toggleCategory("marketing")}
                      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                        preferences.marketing ? "bg-[#0AB600]" : "bg-slate-300 dark:bg-slate-700"
                      }`}
                    >
                      <span
                        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                          preferences.marketing ? "translate-x-5" : "translate-x-0"
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                    {isId
                      ? "Memungkinkan pemberitahuan berkala mengenai jadwal Open Mind, lokakarya hardware, pameran alutsista bersama PT Pindad, dan hibah penelitian baru."
                      : "Enables tailored notifications regarding Open Mind sessions, hardware workshops, defense exhibitions, and research fellowship openings."}
                  </p>
                </div>
              </div>

              {/* Modal Footer Actions */}
              <div className="p-5 sm:p-6 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleRejectNonEssential}
                  className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {isId ? "Tolak Non-Esensial" : "Reject Non-Essential"}
                </button>

                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleAcceptAll}
                    className="px-4 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 hover:bg-slate-300 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    {isId ? "Terima Semua" : "Accept All"}
                  </button>

                  <button
                    type="button"
                    onClick={handleSaveCustom}
                    className="px-5 py-2.5 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all shadow-md shadow-[#0AB600]/25 cursor-pointer inline-flex items-center gap-1.5"
                  >
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
                    <span>{isId ? "Simpan Preferensi" : "Save Preferences"}</span>
                  </button>
                </div>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
