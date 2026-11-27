"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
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

export default function SingleErrorPage() {
  const params = useParams();
  const { t } = useLanguage();
  const codeParam = (params?.code as string) || "404";

  const errorData =
    t.errorsPage.errors[codeParam as keyof typeof t.errorsPage.errors] ||
    t.errorsPage.errors["404"];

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
      <main className="flex-1 w-full flex items-center justify-center px-4 sm:px-6 lg:px-8 py-28">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-lg w-full text-center flex flex-col items-center"
        >
          {/* Error Illustration Image */}
          <div className="relative w-64 h-52 sm:w-72 sm:h-56 mb-6">
            <Image
              src={errorData.image}
              alt={errorData.title}
              fill
              priority
              className="object-contain"
            />
          </div>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-3 tracking-tight">
            {errorData.title}
          </h1>

          <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm max-w-md mx-auto mb-8 leading-relaxed font-normal">
            {errorData.description}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            {renderActionButtons(errorData.action)}
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
