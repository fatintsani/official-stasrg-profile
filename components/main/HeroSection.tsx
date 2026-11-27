"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faShieldHalved,
  faAward,
  faBuilding,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

interface HeroData {
  tag?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  primaryBtnText?: string;
  primaryBtnLink?: string;
  secondaryBtnText?: string;
  secondaryBtnLink?: string;
}

export default function HeroSection() {
  const { t, language } = useLanguage();
  const [dbHero, setDbHero] = useState<HeroData | null>(null);

  useEffect(() => {
    const loadHero = async () => {
      try {
        const res = await fetch("/api/site-settings/hero");
        const data = await res.json();
        if (res.ok && data.success && data.data?.title) {
          setDbHero(data.data);
        }
      } catch {
        // fallback
      }
    };
    loadHero();
  }, []);

  const isDefaultOrOutdated =
    dbHero?.title?.includes("Sensors") ||
    dbHero?.subtitle?.includes("sensorik cerdas, telemetri militer");

  const tag = (!isDefaultOrOutdated && language === "id" && dbHero?.tag) || t.hero.tag;
  const rawHighlight = (!isDefaultOrOutdated && language === "id" && dbHero?.highlight) || t.hero.headlineHighlight;
  const rawPrefix = (!isDefaultOrOutdated && language === "id" && dbHero?.title) || t.hero.headlinePrefix;
  const rawSuffix = (!isDefaultOrOutdated && language === "id" && dbHero?.title) ? "" : t.hero.headlineSuffix;
  const description = (!isDefaultOrOutdated && language === "id" && dbHero?.subtitle) || t.hero.description;

  const primaryBtnText =
    language === "en"
      ? t.hero.exploreBtn
      : ((!isDefaultOrOutdated && dbHero?.primaryBtnText) || t.hero.exploreBtn || "Eksplorasi Riset");

  const secondaryBtnText =
    language === "en"
      ? t.hero.aboutBtn
      : ((!isDefaultOrOutdated && dbHero?.secondaryBtnText) || t.hero.aboutBtn || "Hubungi Lab");

  return (
    <section className="relative w-full bg-[#FFFFFF] dark:bg-[#000000] transition-colors overflow-hidden">
      
      {/* ==================================================================== */}
      {/* FULL-WIDTH EDGE-TO-EDGE SOLID PRIMARY GREEN HERO CANVAS              */}
      {/* ==================================================================== */}
      <div className="w-full bg-[#0AB600] text-white pt-28 pb-16 sm:pt-32 sm:pb-20 lg:pt-34 lg:pb-24 rounded-bl-[60px] md:rounded-bl-[140px] lg:rounded-bl-[180px] relative overflow-hidden">
        
        {/* Concentric Modern SaaS Glow Rings */}
        <div className="absolute -top-28 -right-28 w-96 h-96 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -top-14 -right-14 w-64 h-64 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -bottom-24 -left-24 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full blur-3xl pointer-events-none" />

        {/* Inner Content Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          



          {/* Hero Content 2-Column Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
                       {/* Left Column: Badge, Headlines & Action Buttons (7 Cols) */}
            <motion.div
              initial={{ opacity: 0, x: -25 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, ease: "easeOut" }}
              className="lg:col-span-7 text-left space-y-4 sm:space-y-5"
            >
              {/* Badge positioned close to headline */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/15 backdrop-blur-xs text-white text-xs font-bold border border-white/20"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="tracking-wide">{tag}</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-black tracking-tight leading-[1.12] text-white"
              >
                {rawPrefix}{" "}
                <span className="relative inline-block whitespace-nowrap">
                  <span className="relative z-10">{rawHighlight}</span>
                  {/* Organic Oval Sketch Highlight Ring in Secondary Dark Forest Green (#166000) */}
                  <svg
                    className="absolute -inset-x-4 -inset-y-2.5 w-[calc(100%+32px)] h-[calc(100%+20px)] text-[#166000] pointer-events-none z-0"
                    viewBox="0 0 240 70"
                    fill="none"
                    preserveAspectRatio="none"
                  >
                    <motion.path
                      d="M 12 35 C 12 16, 80 8, 140 8 C 200 8, 230 18, 230 35 C 230 52, 180 62, 110 62 C 40 62, 10 50, 15 35"
                      stroke="#166000"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.8, delay: 0.4, ease: "easeInOut" }}
                    />
                  </svg>
                </span>{" "}
                {rawSuffix}
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-white/90 text-sm sm:text-base lg:text-lg leading-relaxed max-w-xl font-normal"
              >
                {description}
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href={dbHero?.primaryBtnLink || "/research"}
                    className="btn-pill-dark inline-flex items-center gap-2.5 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-[#000000] hover:bg-[#166000] text-[#FFFFFF] border border-transparent transition-all cursor-pointer"
                  >
                    <span>{primaryBtnText}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                  </Link>
                </motion.div>

                <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }}>
                  <Link
                    href={dbHero?.secondaryBtnLink || "/contact"}
                    className="btn-pill-outline inline-flex items-center gap-2 px-6 sm:px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white/15 hover:bg-white/25 text-[#FFFFFF] border border-white/30 backdrop-blur-xs transition-all cursor-pointer"
                  >
                    <span>{secondaryBtnText}</span>
                  </Link>
                </motion.div>
              </motion.div>
            </motion.div>

            {/* Right Column: 3D STAS-RG Emblem Artwork (5 Cols) with Floating Motion */}
            <div className="lg:col-span-5 flex items-center justify-center pt-6 lg:pt-0">
              <motion.div
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{
                  opacity: 1,
                  scale: 1,
                  y: [0, -10, 0],
                }}
                transition={{
                  opacity: { duration: 0.8, ease: "easeOut" },
                  scale: { duration: 0.8, ease: "easeOut" },
                  y: {
                    repeat: Infinity,
                    duration: 5,
                    ease: "easeInOut",
                  },
                }}
                whileHover={{ scale: 1.05 }}
                className="relative flex items-center justify-center my-auto select-none cursor-pointer"
              >
                {/* Clean, perfectly proportioned image container without bg or shadow */}
                <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-[380px] lg:h-[380px] xl:w-[420px] xl:h-[420px] flex items-center justify-center">
                  <Image
                    src="/assets/images/stasG-3D.png"
                    alt="STAS-RG 3D Emblem"
                    width={450}
                    height={450}
                    priority
                    unoptimized
                    className="w-full h-full object-contain select-none"
                  />
                </div>
              </motion.div>
            </div>

          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 3 FEATURE COLUMNS BELOW HERO (LARGE RADIUS SECTION & REFINED ICONS) */}
      {/* ==================================================================== */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {/* Column 1 - Riset */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.1 }}
            whileHover={{ y: -6 }}
            className="group bg-[#FFFFFF] dark:bg-[#000000] border border-slate-200/90 dark:border-slate-800/90 rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 mb-5 relative flex items-center justify-start select-none">
                <Image
                  src="/assets/images/icon/unggulan/riset.png"
                  alt={t.hero.features?.feat1Title || "Riset Terapan Unggulan"}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#000000] dark:text-[#FFFFFF] tracking-tight mb-2.5">
                {t.hero.features?.feat1Title || "Riset Terapan Unggulan"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {t.hero.features?.feat1Desc || "Pengembangan solusi kecerdasan buatan, IoT industri, dan teknologi pertahanan berstandar nasional dan internasional."}
              </p>
            </div>
          </motion.div>

          {/* Column 2 - Kemitraan */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.2 }}
            whileHover={{ y: -6 }}
            className="group bg-[#FFFFFF] dark:bg-[#000000] border border-slate-200/90 dark:border-slate-800/90 rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 mb-5 relative flex items-center justify-start select-none">
                <Image
                  src="/assets/images/icon/unggulan/kemitraan.png"
                  alt={t.hero.features?.feat2Title || "Kemitraan Industri & BUMN"}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#000000] dark:text-[#FFFFFF] tracking-tight mb-2.5">
                {t.hero.features?.feat2Title || "Kemitraan Industri & BUMN"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {t.hero.features?.feat2Desc || "Kolaborasi strategis hilirisasi prototipe bersama PT Pindad, PT Bio Farma, dan lembaga riset nasional bereputasi."}
              </p>
            </div>
          </motion.div>

          {/* Column 3 - Publikasi */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.5, delay: 0.3 }}
            whileHover={{ y: -6 }}
            className="group bg-[#FFFFFF] dark:bg-[#000000] border border-slate-200/90 dark:border-slate-800/90 rounded-[28px] sm:rounded-[32px] p-7 sm:p-9 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <div className="w-14 h-14 sm:w-16 sm:h-16 mb-5 relative flex items-center justify-start select-none">
                <Image
                  src="/assets/images/icon/unggulan/publikasi.png"
                  alt={t.hero.features?.feat3Title || "Publikasi & Paten Bereputasi"}
                  width={64}
                  height={64}
                  className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-[#000000] dark:text-[#FFFFFF] tracking-tight mb-2.5">
                {t.hero.features?.feat3Title || "Publikasi & Paten Bereputasi"}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                {t.hero.features?.feat3Desc || "Ratusan artikel ilmiah terindeks Scopus Q1/Q2 dan portofolio paten teknologi terapan yang terdaftar resmi."}
              </p>
            </div>
          </motion.div>
        </div>
      </div>

    </section>
  );
}