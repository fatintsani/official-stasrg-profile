"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCompass,
  faCircleCheck,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

const missionImages = [
  "/assets/images/icon/visi_misi/Riset_Terintegrasi.png",
  "/assets/images/icon/visi_misi/Dampak_Vokasi_Masyarakat.png",
  "/assets/images/icon/visi_misi/Penyelarasan_Industri.png",
];

interface VisionMissionData {
  tag?: string;
  title?: string;
  vision?: string;
  missions?: string[];
}

export default function VisionMissionSection({ bgClassName }: { bgClassName?: string } = {}) {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [dbData, setDbData] = useState<VisionMissionData | null>(null);

  useEffect(() => {
    const loadVM = async () => {
      try {
        const res = await fetch("/api/site-settings/vision_mission");
        const data = await res.json();
        if (res.ok && data.success && data.data?.vision) {
          setDbData(data.data);
        }
      } catch {
        // fallback
      }
    };
    loadVM();
  }, []);

  const tag = (isId && dbData?.tag) || t.visionMission.tag;
  const title = (isId && dbData?.title) || t.visionMission.title;
  const visionText = (isId && dbData?.vision) || t.visionMission.primaryVision;

  return (
    <section id="vision-mission" className={bgClassName || "w-full py-16 sm:py-20 scroll-mt-24 bg-slate-50 dark:bg-[#050505] transition-colors border-b border-slate-200/80 dark:border-slate-800/80"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contemporary SaaS Asymmetric Rounded Primary Container */}
        <div className="relative bg-[#0AB600] text-white rounded-3xl md:rounded-[48px] md:rounded-tl-[80px] md:rounded-br-[80px] p-8 sm:p-12 lg:p-14 border border-[#0AB600] mb-14 overflow-hidden">
          
          {/* Subtle Concentric Rings & Glow */}
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full border border-white/15 pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_35%,rgba(255,255,255,0.18),transparent_50%)] pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            
            {/* Left Info: Vision & Strategic Highlights */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                <FontAwesomeIcon icon={faCompass} className="w-3.5 h-3.5" />
                <span>{tag}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight leading-tight">
                {title}
              </h2>

              {visionText?.includes("<") ? (
                <div
                  className="rich-text-content text-sm sm:text-base text-white/90 leading-relaxed font-normal"
                  dangerouslySetInnerHTML={{ __html: visionText }}
                />
              ) : (
                <p className="text-sm sm:text-base text-white/90 leading-relaxed font-normal">
                  {visionText}
                </p>
              )}

              {/* 2-Column Checkmark Highlights */}
              <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm text-white font-medium">
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-white shrink-0 w-4 h-4" />
                  <span>{isId ? "Riset Terapan Berkelanjutan" : "Sustainable Applied Research"}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-white shrink-0 w-4 h-4" />
                  <span>{isId ? "Standardisasi Alutsista & IoT" : "Defense Equipment & IoT Standards"}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-white shrink-0 w-4 h-4" />
                  <span>{isId ? "Kolaborasi Industri Strategis" : "Strategic Industrial Collaboration"}</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <FontAwesomeIcon icon={faCircleCheck} className="text-white shrink-0 w-4 h-4" />
                  <span>{isId ? "Dampak Nyata Vokasi Nasional" : "Tangible National Vocational Impact"}</span>
                </div>
              </div>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="btn-pill-dark inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-sm bg-[#000000] hover:bg-slate-900 text-[#FFFFFF] transition-all cursor-pointer shadow-none border border-transparent"
                >
                  <span>{isId ? "Profil & Roadmap Lengkap" : "Full Profile & Roadmap"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            {/* Right Side: 3 Mission Cards Stack (Clean White on Primary Background) */}
            <div className="lg:col-span-6 space-y-3 sm:space-y-3.5">
              {t.visionMission.missions.map((mission, idx) => {
                const dynamicDesc = (isId && dbData?.missions && dbData.missions[idx]) ? dbData.missions[idx] : mission.description;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, x: 25 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: idx * 0.1 }}
                    whileHover={{ x: 5 }}
                    className="p-4 sm:p-5 rounded-2xl bg-white border border-white/90 text-slate-900 transition-all flex items-start gap-3.5 sm:gap-4 group cursor-pointer hover:bg-slate-50"
                  >
                    {/* Clean Compact Icon */}
                    <div className="w-11 h-11 sm:w-12 sm:h-12 relative flex items-center justify-center shrink-0 select-none">
                      <Image
                        src={missionImages[idx] || missionImages[0]}
                        alt={mission.title}
                        width={48}
                        height={48}
                        className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm sm:text-base font-bold text-slate-900 group-hover:text-[#0AB600] transition-colors mb-1">
                        {mission.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed font-normal">
                        {dynamicDesc}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
