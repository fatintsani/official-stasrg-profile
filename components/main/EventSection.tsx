"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faFlask,
  faUserTie,
  faLightbulb,
  faCompass,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

interface ProgramItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  speaker?: string | null;
  image?: string | null;
  documentationUrl?: string | null;
  status: string;
}

export default function EventSection() {
  const { language } = useLanguage();
  const isId = language !== "en";
  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;
    const loadPrograms = async () => {
      try {
        const res = await fetch("/api/events");
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setPrograms(data.data.slice(0, 3));
        } else if (isMounted) {
          setPrograms([]);
        }
      } catch {
        if (isMounted) setPrograms([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    loadPrograms();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="programs" className="w-full py-16 sm:py-20 scroll-mt-24 bg-white dark:bg-[#000000] transition-colors border-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{isId ? "PROGRAM UNGGULAN & OPEN MIND" : "OUR PROGRAMS & INITIATIVES"}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-3">
            {isId ? "Inisiatif Riset & Program Laboratorium" : "Research Initiatives & Lab Programs"}
          </h2>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
            {isId
              ? "Forum kolaboratif Open Mind, lokakarya riset terapan, kolokium keilmuan, dan pertukaran gagasan riset multidisiplin di STAS-RG."
              : "Open Mind collaborative forums, applied research workshops, scientific colloquiums, and multidisciplinary research exchange at STAS-RG."}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat program laboratorium..." : "Loading lab programs..."}
          </div>
        ) : programs.length === 0 ? (
          <div className="mb-12">
            <EmptyState
              title={isId ? "Belum Ada Program Aktif" : "No Active Programs"}
              message={isId ? "Belum ada program laboratorium yang terdaftar saat ini." : "No laboratory programs are registered at this time."}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto mb-14">
            {programs.map((prog, idx) => (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-slate-50/80 dark:bg-slate-900/40 rounded-3xl md:rounded-[36px] md:rounded-tr-[56px] md:rounded-bl-[56px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group shadow-xs"
              >
                <div>
                  {/* Program Cover Image */}
                  <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                    <img
                      src={prog.image || "/assets/images/event/20250918.png"}
                      alt={prog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700 shadow-xs">
                      {prog.category || (isId ? "Inisiatif Riset" : "Research Initiative")}
                    </div>
                  </div>

                  <div className="p-6 sm:p-7">
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors line-clamp-2">
                      {prog.title}
                    </h3>

                    {prog.speaker && (
                      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mb-3 font-medium">
                        <FontAwesomeIcon icon={faUserTie} className="w-3.5 h-3.5 text-[#0AB600] shrink-0" />
                        <span className="line-clamp-1">{prog.speaker}</span>
                      </div>
                    )}

                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {prog.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end bg-slate-50/50 dark:bg-slate-900/30">
                  <Link
                    href={`/programs/${prog.id}`}
                    className="btn-card-primary"
                  >
                    <span>{isId ? "Lihat Detail Program" : "Find Out More"}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-block">
            <Link
              href="/programs"
              className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-[#0AB600] hover:bg-[#166000] text-white transition-all shadow-xs"
            >
              <span>{isId ? "Eksplorasi Seluruh Program & Open Mind" : "Explore All Programs & Open Mind"}</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
