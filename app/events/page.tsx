"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faSpinner,
  faSearch,
  faUserTie,
  faFlask,
  faLightbulb,
  faRobot,
  faBookOpen,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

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

export default function EventsPage() {
  const { language } = useLanguage();
  const isId = language !== "en";

  const [programs, setPrograms] = useState<ProgramItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const loadPrograms = async () => {
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setPrograms(data.data);
      } else {
        setPrograms([]);
      }
    } catch {
      setPrograms([]);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPrograms();
  }, []);

  const categories = [
    { key: "all", label: isId ? "Semua" : "All" },
    ...Array.from(new Set(programs.map((p) => p.category).filter(Boolean))).map((cat) => ({
      key: cat,
      label: cat,
    })),
  ];

  const filteredPrograms = programs.filter((prog) => {
    const matchesCategory =
      selectedCategory === "all" || prog.category === selectedCategory;
    const matchesSearch =
      prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (prog.category && prog.category.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (prog.speaker && prog.speaker.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });


  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contemporary Asymmetric Rounded Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 sm:p-12 lg:p-16 border border-slate-800 overflow-hidden mb-12"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/15 pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-4">
              <FontAwesomeIcon icon={faLightbulb} className="w-3 h-3" />
              <span>{isId ? "PROGRAM UNGGULAN & OPEN MIND" : "OUR PROGRAMS & INITIATIVES"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {isId ? "Program Laboratorium & Inisiatif Riset Terapan" : "Laboratory Programs & Applied Research"}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {isId
                ? "Daftar inisiatif terpadu, sesi curah ide Open Mind, lokakarya riset terapan, dan kolokium keilmuan yang diselenggarakan oleh Center of Excellence STAS-RG."
                : "Comprehensive list of initiatives, Open Mind brainstorming sessions, applied research workshops, and scientific colloquiums hosted by CoE STAS-RG."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faFlask} className="text-[#0AB600]" />
                <span>{programs.length} {isId ? "Program Inisiatif" : "Programs"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faBookOpen} className="text-[#0AB600]" />
                <span>{isId ? "Dikelola Tim Riset STAS-RG" : "Managed by STAS-RG Team"}</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Filter and Search Bar */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8">
          {/* Search Input */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isId ? "Cari nama program, topik, narasumber..." : "Search programs, topics, speaker..."}
              className="w-full pl-10 pr-4 py-2.5 rounded-full text-xs border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#000000] text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:border-[#0AB600] transition-colors"
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
            />
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-[#0AB600] text-white"
                    : "bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Programs Grid */}
        {isLoading ? (
          <div className="py-12">
            <LoadingTemplate
              title={isId ? "Memuat Data Program Laboratorium..." : "Loading Laboratory Programs..."}
              subtitle={isId ? "Mengambil jadwal pelatihan, workshop, dan agenda riset" : "Fetching workshops, training, and research agendas"}
            />
          </div>
        ) : filteredPrograms.length === 0 ? (
          <div className="my-12">
            <EmptyState
              title={isId ? "Tidak Ada Program Ditemukan" : "No Programs Found"}
              message={
                searchQuery || selectedCategory !== "Semua"
                  ? (isId ? "Tidak ada program yang sesuai dengan kata kunci pencarian atau filter yang dipilih." : "No programs match your search query or selected category.")
                  : (isId ? "Belum ada program laboratorium yang terdaftar di database saat ini." : "No laboratory programs are registered in the database at this time.")
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16 max-w-7xl mx-auto">
            {filteredPrograms.map((prog, idx) => (
              <motion.div
                key={prog.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[32px] md:rounded-tr-[48px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group hover:-translate-y-1"
              >
                <div>
                  {/* Cover Image */}
                  <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                    <img
                      src={prog.image || "/assets/images/event/20250918.png"}
                      alt={prog.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                      {prog.category || "Inisiatif Riset"}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors line-clamp-2">
                      {prog.title}
                    </h2>

                    {prog.speaker && (
                      <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400 mb-3 font-medium">
                        <FontAwesomeIcon icon={faUserTie} className="w-3.5 h-3.5 text-[#0AB600] shrink-0" />
                        <span className="line-clamp-1">{prog.speaker}</span>
                      </div>
                    )}

                    {prog.description?.includes("<") ? (
                      <div
                        className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3 prose prose-xs dark:prose-invert max-w-none [&>p]:mb-0"
                        dangerouslySetInnerHTML={{ __html: prog.description }}
                      />
                    ) : (
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {prog.description}
                      </p>
                    )}
                  </div>
                </div>

                {/* Card Footer Actions */}
                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end bg-slate-50/50 dark:bg-slate-900/30">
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

        {/* Bottom Collaboration CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0AB600] rounded-3xl md:rounded-[44px] md:rounded-tl-[72px] md:rounded-br-[72px] p-8 sm:p-12 border border-[#0AB600] text-center w-full relative overflow-hidden shadow-xl"
        >
          <div className="w-20 h-20 mx-auto mb-4">
            <Image
              src="/assets/images/icon/profile_cs.png"
              alt="STAS Collaboration"
              width={90}
              height={90}
              className="w-full h-full object-contain mx-auto"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {isId ? "Tertarik Mengadakan Program Bersama STAS-RG?" : "Interested in Hosting a Program with STAS-RG?"}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            {isId
              ? "Kami terbuka untuk kolaborasi lokakarya, sesi transfer keilmuan sensorik, forum Open Mind, serta inisiatif riset bersama universitas dan industri mitra."
              : "We are open to co-hosting workshops, sensor tech knowledge transfer sessions, Open Mind forums, and research initiatives with university and industry partners."}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-[#0AB600] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-md"
          >
            <span>{isId ? "Hubungi Tim STAS-RG" : "Contact STAS-RG Team"}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-[#0AB600]" />
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
