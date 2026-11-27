"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBuildingColumns,
  faArrowLeft,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

interface AuthLayoutProps {
  children: React.ReactNode;
  title: string;
  subtitle: string;
  maxWidth?: "sm" | "md" | "lg" | "xl";
  showArtwork?: boolean;
}

export default function AuthLayout({
  children,
  title,
  subtitle,
  maxWidth = "md",
  showArtwork = true,
}: AuthLayoutProps) {
  const { language, t } = useLanguage();
  const isId = language === "id";

  const containerMaxWidth = showArtwork
    ? maxWidth === "xl" || maxWidth === "lg"
      ? "max-w-6xl"
      : "max-w-5xl"
    : {
        sm: "max-w-sm",
        md: "max-w-md",
        lg: "max-w-lg",
        xl: "max-w-xl",
      }[maxWidth];

  return (
    <div className="relative min-h-screen flex items-center justify-center bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] transition-colors px-4 sm:px-6 lg:px-12 py-12 sm:py-16 overflow-x-hidden">
      {/* Subtle ambient lighting strictly using #0AB600, #416442, #166000 */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[450px] sm:w-[650px] h-[450px] sm:h-[650px] bg-gradient-to-tr from-[#0AB600]/10 via-[#416442]/8 to-transparent dark:from-[#0AB600]/8 dark:via-[#166000]/10 dark:to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Main Authentication Section (Seamless / No Card Wrapper) */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className={`${containerMaxWidth} w-full relative z-10`}
      >
        <div className={`w-full ${showArtwork ? "lg:grid lg:grid-cols-12 lg:gap-10 xl:gap-16 items-center" : ""}`}>
          {/* Left Artwork Card (Visible on lg+) */}
          {showArtwork && (
            <div className="hidden lg:block lg:col-span-6 relative h-[560px] xl:h-[620px] w-full rounded-3xl xl:rounded-[32px] overflow-hidden bg-[#000000] border border-black/10 dark:border-white/10 group">
              <Image
                src="/assets/videos/auth_artwork.gif"
                alt="STAS-RG Laboratory Artwork"
                fill
                unoptimized
                className="object-cover object-center scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                sizes="(max-width: 1200px) 50vw, 45vw"
                priority
              />

              {/* Gradient Overlays */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/95 via-[#000000]/30 to-transparent pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0AB600]/25 via-transparent to-[#000000]/80 pointer-events-none" />

              {/* Bottom Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-7 z-10 text-[#FFFFFF] space-y-3">
                <h3 className="text-xl xl:text-2xl font-black text-[#FFFFFF] tracking-tight leading-snug">
                  {t.auth.artwork.title}
                </h3>
                <p className="text-xs text-[#FFFFFF]/80 leading-relaxed font-normal line-clamp-2">
                  {t.auth.artwork.desc}
                </p>
                <div className="pt-3 border-t border-white/15 flex items-center justify-between text-[11px] text-[#FFFFFF]/80">
                  <span className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faBuildingColumns} className="w-3.5 h-3.5 text-[#0AB600]" />
                    <span>{t.auth.artwork.faculty}</span>
                  </span>
                  <span className="font-bold text-[#FFFFFF] tracking-wide">
                    {t.auth.artwork.university}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Right Form Side (Direct on Background Canvas) */}
          <div className={`${showArtwork ? "lg:col-span-6" : "w-full"} max-w-md w-full mx-auto flex flex-col justify-center py-2`}>
            {/* Header Title & Subtitle */}
            <div className="text-center mb-6 sm:mb-7">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#000000] dark:text-[#FFFFFF] tracking-tight">
                {title}
              </h1>
              <p className="text-xs sm:text-sm text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-1.5 leading-relaxed max-w-xs mx-auto">
                {subtitle}
              </p>
            </div>

            {/* Main Auth Form Container */}
            <div className="w-full">
              {children}
            </div>

            {/* Back to Home Button (Positioned Below Form & Account Action) */}
            <div className="text-center pt-4 sm:pt-5">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600] hover:text-white dark:hover:bg-[#0AB600] text-[#000000]/70 dark:text-[#FFFFFF]/70 border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all text-xs font-semibold group cursor-pointer shadow-xs active:scale-[0.98]"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5 group-hover:-translate-x-0.5 transition-transform" />
                <span>{isId ? "Kembali ke Beranda" : "Back to Home"}</span>
              </Link>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

