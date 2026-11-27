"use client";
import React, { useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRotateRight, faHouse } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const { t } = useLanguage();
  const errorData = t.errorsPage.errors["500"];

  useEffect(() => {
    // Log unexpected errors
    console.error("STAS-RG Global Error Boundary:", error);
  }, [error]);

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
            <button
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.tryAgain}</span>
            </button>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
              <span>{t.errorsPage.returnHome}</span>
            </Link>
          </div>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
}
