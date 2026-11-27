"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

interface MilestoneItem {
  year: string;
  title: string;
  tag?: string;
  desc?: string;
  description?: string;
}

interface HistoryData {
  tag?: string;
  title?: string;
  description?: string;
  milestones?: MilestoneItem[];
}

export default function HistorySection({ bgClassName }: { bgClassName?: string } = {}) {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [historyData, setHistoryData] = useState<HistoryData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadHistory = async () => {
      try {
        const res = await fetch("/api/site-settings/history");
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setHistoryData(data.data);
        } else {
          setHistoryData(null);
        }
      } catch {
        setHistoryData(null);
      } finally {
        setIsLoading(false);
      }
    };
    loadHistory();
  }, []);

  const tag = (isId && historyData?.tag) || t.history.tag;
  const title = (isId && historyData?.title) || t.history.title;
  const description = (isId && historyData?.description) || t.history.description;
  const milestones: MilestoneItem[] =
    (isId && historyData?.milestones && historyData.milestones.length > 0)
      ? historyData.milestones
      : (t.history.milestones as MilestoneItem[]) || [];

  return (
    <section id="history" className={bgClassName || "w-full py-16 sm:py-20 scroll-mt-24 bg-slate-50 dark:bg-[#050505] transition-colors border-y border-slate-200/80 dark:border-slate-800/80 relative overflow-hidden"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="py-20 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat rekam jejak & perjalanan riset..." : "Loading research journey & milestones..."}
          </div>
        ) : milestones.length === 0 ? (
          <EmptyState
            title={isId ? "Belum Ada Rekam Jejak" : "No Milestones Found"}
            message={isId ? "Belum ada data perjalanan & pencapaian lab yang terdaftar di database saat ini." : "No laboratory journey and milestones registered at this time."}
          />
        ) : (
          /* ==================================================================== */
          /* CONTEMPORARY SAAS VIBRANT HERO CARD WITH FLOATING CONSTELLATION     */
          /* ==================================================================== */
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-[#0AB600] text-white rounded-3xl sm:rounded-[44px] sm:rounded-tr-[100px] p-8 sm:p-12 lg:p-16 relative overflow-hidden border border-[#0AB600]/90"
          >
            {/* Radial Highlight in Center */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_52%,rgba(255,255,255,0.22),transparent_58%)] pointer-events-none" />

            {/* Top Headline & Description */}
            <div className="relative z-10 max-w-3xl mb-8 sm:mb-12">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider mb-4 backdrop-blur-xs">
                <span className="w-1.5 h-1.5 rounded-full bg-white" />
                <span>{tag}</span>
              </div>
              <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-3">
                {title}
              </h2>
              <p className="text-xs sm:text-sm lg:text-base text-white/90 leading-relaxed font-normal max-w-2xl">
                {description}
              </p>
            </div>

            {/* Center Floating Partner & Innovation Node Orbit */}
            <div className="relative z-10 my-10 sm:my-16 py-6 flex items-center justify-center min-h-[220px] sm:min-h-[260px]">
              {/* Outer Orbit Guide Ring */}
              <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/20 pointer-events-none" />
              <div className="absolute w-96 h-96 sm:w-[450px] sm:h-[450px] rounded-full border border-white/10 pointer-events-none hidden sm:block" />

              {/* Center Main Node - STAS-RG Emblem in White */}
              <motion.div
                animate={{ scale: [1, 1.06, 1] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center p-3.5 z-20 select-none border-2 border-white/60"
              >
                <Image
                  src="/assets/images/stasrg-G.png"
                  alt="STAS-RG Emblem"
                  width={64}
                  height={64}
                  className="w-full h-full object-contain brightness-0 invert"
                />
              </motion.div>

              {/* Orbiting Satellite Node 1: PT Pindad (Top Right) */}
              <motion.div
                animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-2 sm:top-4 right-[16%] sm:right-[26%] w-13 h-13 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center p-2.5 z-10 select-none border border-white/40"
              >
                <Image
                  src="/assets/images/partners/collegue_pindad.png"
                  alt="PT Pindad"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Orbiting Satellite Node 2: Bio Farma (Left) */}
              <motion.div
                animate={{ y: [0, 9, 0], x: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute left-[10%] sm:left-[22%] top-1/2 -translate-y-1/2 w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-white flex items-center justify-center p-2.5 z-10 select-none border border-white/40"
              >
                <Image
                  src="/assets/images/partners/collegue_biofarma.png"
                  alt="PT Bio Farma"
                  width={44}
                  height={44}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Orbiting Satellite Node 3: Telkom University (Top Left) */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute top-4 sm:top-6 left-[20%] sm:left-[32%] w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-white/95 flex items-center justify-center p-2 z-10 select-none border border-white/30"
              >
                <Image
                  src="/assets/images/telu_noname.png"
                  alt="Telkom University"
                  width={34}
                  height={34}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Orbiting Satellite Node 4: Bandung Techno Park (Right) */}
              <motion.div
                animate={{ y: [0, -7, 0], x: [0, -3, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                className="absolute right-[8%] sm:right-[18%] top-1/2 -translate-y-1/2 w-13 h-13 sm:w-15 sm:h-15 rounded-full bg-white flex items-center justify-center p-2.5 z-10 select-none border border-white/40"
              >
                <Image
                  src="/assets/images/partners/collegue_btp.png"
                  alt="Bandung Techno Park"
                  width={40}
                  height={40}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Orbiting Satellite Node 5: TransTrack (Bottom Left) */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 4.6, repeat: Infinity, ease: "easeInOut", delay: 1.2 }}
                className="absolute bottom-2 sm:bottom-4 left-[24%] sm:left-[32%] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 flex items-center justify-center p-2 z-10 select-none border border-white/30"
              >
                <Image
                  src="/assets/images/partners/collegue_transtrack.png"
                  alt="TransTrack"
                  width={38}
                  height={38}
                  className="w-full h-full object-contain"
                />
              </motion.div>

              {/* Orbiting Satellite Node 6: ASYCS / Defense (Bottom Right) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 5.2, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
                className="absolute bottom-2 sm:bottom-4 right-[22%] sm:right-[30%] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-white/95 flex items-center justify-center p-2 z-10 select-none border border-white/30"
              >
                <Image
                  src="/assets/images/partners/collegue_asycs.png"
                  alt="ASYCS Defense"
                  width={38}
                  height={38}
                  className="w-full h-full object-contain"
                />
              </motion.div>
            </div>

            {/* Bottom 3-Step Milestone Columns (Clean layout without dividing line) */}
            <div className={`grid grid-cols-1 md:grid-cols-2 ${milestones.length >= 3 ? "lg:grid-cols-3" : "lg:grid-cols-2"} gap-8 lg:gap-10 pt-4 sm:pt-6 relative z-10`}>
              {milestones.map((item, idx) => {
                const itemDesc = item.desc || item.description || "";
                return (
                  <div key={idx} className="flex flex-col justify-between">
                    <div>
                      {/* Step Number Circle */}
                      <div className="flex items-center justify-between mb-3.5">
                        <div className="w-8 h-8 rounded-full bg-white text-[#0AB600] font-black text-xs sm:text-sm flex items-center justify-center select-none">
                          {idx + 1}
                        </div>
                        <span className="text-xs font-mono font-bold text-white bg-white/20 px-3 py-0.5 rounded-full border border-white/30">
                          {item.year}
                        </span>
                      </div>

                      {/* Title & Description */}
                      <h3 className="text-base sm:text-lg font-bold text-white tracking-tight mb-2">
                        {item.title}
                      </h3>
                      {itemDesc?.includes("<") ? (
                        <div
                          className="rich-text-content text-xs sm:text-sm text-white/85 leading-relaxed font-normal"
                          dangerouslySetInnerHTML={{ __html: itemDesc }}
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-normal">
                          {itemDesc}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

          </motion.div>
        )}
      </div>
    </section>
  );
}
