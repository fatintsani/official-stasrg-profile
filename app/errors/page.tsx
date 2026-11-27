"use client";
import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faRotateRight,
  faRightToBracket,
  faEnvelope,
  faMicrochip,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

type ErrorCode = "400" | "401" | "403" | "404" | "419" | "429" | "500" | "503";

const errorCodes: ErrorCode[] = ["400", "401", "403", "404", "419", "429", "500", "503"];

export default function ErrorsPage() {
  const { t } = useLanguage();
  const [selectedCode, setSelectedCode] = useState<ErrorCode>("404");

  const currentError = t.errorsPage.errors[selectedCode];

  const renderActionButtons = (action: string) => {
    switch (action) {
      case "login":
        return (
          <>
            <Link
              href="/login"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <FontAwesomeIcon icon={faRightToBracket} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.loginPortal}</span>
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.returnHome}</span>
            </Link>
          </>
        );
      case "refresh":
        return (
          <>
            <button
              onClick={() => window.location.reload()}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.tryAgain}</span>
            </button>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.contactSupport}</span>
            </Link>
          </>
        );
      case "research":
        return (
          <>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.returnHome}</span>
            </Link>
            <Link
              href="/research"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faMicrochip} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.exploreResearch}</span>
            </Link>
          </>
        );
      default:
        return (
          <>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.returnHome}</span>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.contactSupport}</span>
            </Link>
          </>
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] transition-colors">
      <Header />
      <main className="flex-1 w-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-2xl w-full text-center flex flex-col items-center">
          {/* Status Code Switcher Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {errorCodes.map((code) => {
              const isActive = selectedCode === code;
              return (
                <button
                  key={code}
                  onClick={() => setSelectedCode(code)}
                  className={`px-3.5 py-1.5 text-xs font-bold font-mono transition-all rounded-lg cursor-pointer ${
                    isActive
                      ? "text-[#0AB600] font-extrabold underline underline-offset-4"
                      : "text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  HTTP {code}
                </button>
              );
            })}
          </div>

          {/* Dynamic Animated Error Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCode}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center"
            >
              {/* Error Illustration Image */}
              <div className="relative w-64 h-52 sm:w-80 sm:h-64 mb-6">
                <Image
                  src={currentError.image}
                  alt={currentError.title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
                {currentError.title}
              </h1>

              <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-8 leading-relaxed font-normal">
                {currentError.description}
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                {renderActionButtons(currentError.action)}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
      <Footer />
    </div>
  );
}
