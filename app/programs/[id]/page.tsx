"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faFlask,
  faUserTie,
  faRobot,
  faShareNodes,
  faCheck,
  faExternalLinkAlt,
  faBookOpen,
  faShieldHalved,
  faHandshake,
  faBuilding,
  faFileLines,
  faAward,
  faGraduationCap,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface ProgramDetail {
  id: string;
  slug?: string | null;
  title: string;
  category: string;
  description: string;
  speaker?: string | null;
  image?: string | null;
  documentationUrl?: string | null;
  location?: string | null;
  status: string;
  createdAt: string;
  updatedAt: string;
}

export default function ProgramDetailPage() {
  const { id } = useParams() as { id: string };
  const { language } = useLanguage();
  const isId = language !== "en";

  const [program, setProgram] = useState<ProgramDetail | null>(null);
  const [relatedPrograms, setRelatedPrograms] = useState<ProgramDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchProgram = async () => {
      try {
        const res = await fetch(`/api/events/${id}`);
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setProgram(data.data);

          // Fetch related programs
          const allRes = await fetch(`/api/events`);
          const allData = await allRes.json();
          if (allData.success && allData.data) {
            setRelatedPrograms(
              allData.data
                .filter((p: ProgramDetail) => p.id !== id)
                .slice(0, 3)
            );
          }
        } else if (isMounted) {
          setProgram(null);
        }
      } catch (err) {
        console.error("Fetch Program Detail Error:", err);
        if (isMounted) setProgram(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (id) {
      fetchProgram();
    }

    return () => {
      isMounted = false;
    };
  }, [id]);

  const handleShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleAskNara = () => {
    if (typeof window !== "undefined" && program) {
      window.dispatchEvent(
        new CustomEvent("open-nara-chat", {
          detail: {
            prompt: isId
              ? `Halo NARA, tolong berikan penjelasan lebih dalam mengenai program inovasi laboratorium "${program.title}"!`
              : `Hello NARA, please provide in-depth details about the laboratory innovation program "${program.title}"!`,
            mode: "general",
          },
        })
      );
    }
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center pt-32 pb-24 bg-white dark:bg-[#000000]">
        <LoadingTemplate
          title={isId ? "Memuat Detail Program..." : "Loading Program Details..."}
          subtitle={isId ? "Mengambil data program inisiatif laboratorium" : "Fetching laboratory initiative details"}
        />
      </div>
    );
  }

  if (!program) {
    return (
      <div className="w-full pt-32 pb-24 max-w-5xl mx-auto px-4 sm:px-6">
        <EmptyState
          title={isId ? "Program Tidak Ditemukan" : "Program Not Found"}
          message={
            isId
              ? "Program laboratorium yang Anda tuju tidak ditemukan atau telah diperbarui."
              : "The requested laboratory program could not be found or has been updated."
          }
        />
        <div className="text-center mt-6">
          <Link
            href="/programs"
            className="btn-soft-primary px-6 py-3 text-xs"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
            <span>{isId ? "Kembali ke Katalog Program" : "Back to Program Catalog"}</span>
          </Link>
        </div>
      </div>
    );
  }

  const programImage = program.image || "/assets/images/event/20250918.png";

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] text-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumb & Actions */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400 overflow-x-auto whitespace-nowrap">
            <Link href="/" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Beranda" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/programs" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Program Inisiatif" : "Programs & Initiatives"}
            </Link>
            <span>/</span>
            <span className="text-[#0AB600] font-bold truncate max-w-xs sm:max-w-md">
              {program.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="btn-card-outline"
            >
              <FontAwesomeIcon icon={copiedLink ? faCheck : faShareNodes} className="w-3 h-3 text-[#0AB600]" />
              <span>{copiedLink ? (isId ? "Tersalin!" : "Copied!") : (isId ? "Bagikan" : "Share")}</span>
            </button>
            <Link
              href="/programs"
              className="btn-card-outline"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
              <span>{isId ? "Kembali" : "Back"}</span>
            </Link>
          </div>
        </div>

        {/* Hero Banner Section (Research Detail Style) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] bg-slate-900 text-white p-8 sm:p-12 lg:p-14 border border-slate-800 overflow-hidden mb-12"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/15 pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0AB600]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            
            {/* Left: Program Metadata */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-extrabold uppercase tracking-wider">
                  <FontAwesomeIcon icon={faFlask} className="w-3 h-3" />
                  <span>{program.category || (isId ? "Program Unggulan" : "Flagship Program")}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-bold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
                  <span>
                    {program.status === "OPEN" || program.status === "ACTIVE"
                      ? (isId ? "Program Aktif" : "Active Program")
                      : (isId ? "Inisiatif Lab" : "Lab Initiative")}
                  </span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {program.title}
              </h1>

              {/* Speaker / Organizer Badges */}
              <div className="pt-3 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#0AB600]/20 border border-[#0AB600]/40 flex items-center justify-center text-[#0AB600]">
                    <FontAwesomeIcon icon={faBuilding} className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Penyelenggara" : "Organized By"}</p>
                    <p className="font-bold text-white">CoE STAS-RG Telkom University</p>
                  </div>
                </div>

                {program.speaker && (
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-[#0AB600]/20 border border-[#0AB600]/40 flex items-center justify-center text-[#0AB600]">
                      <FontAwesomeIcon icon={faUserTie} className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Inisiator / Pengampu" : "Lead / Coordinator"}</p>
                      <p className="font-bold text-white">{program.speaker}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                <Link
                  href="/contact"
                  className="btn-soft-primary-2xl px-5 py-3 text-xs sm:text-sm"
                >
                  <FontAwesomeIcon icon={faHandshake} className="w-4 h-4" />
                  <span>{isId ? "Hubungi Kami" : "Contact Us"}</span>
                </Link>
              </div>
            </div>

            {/* Right: Showcase Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md aspect-4/3 rounded-3xl overflow-hidden bg-slate-800/80 border border-slate-700/80 p-3 flex items-center justify-center group">
                <img
                  src={programImage}
                  alt={program.title}
                  className="w-full h-full object-cover rounded-2xl group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-5 right-5 px-3 py-1 rounded-full bg-slate-900/90 text-white text-[10px] font-mono border border-slate-700 flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-[#0AB600]" />
                  <span>{program.category || "PROGRAM INITIATIVE"}</span>
                </div>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 2-Column Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Main 8-Columns Section */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Overview & Description Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-4">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <FontAwesomeIcon icon={faShieldHalved} className="text-[#0AB600]" />
                <span>{isId ? "Ikhtisar & Deskripsi Program" : "Program Overview & Details"}</span>
              </h3>

              {program.description?.includes("<") ? (
                <div
                  className="rich-text-content text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal"
                  dangerouslySetInnerHTML={{ __html: program.description }}
                />
              ) : (
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed whitespace-pre-line font-normal">
                  {program.description}
                </p>
              )}

              {program.documentationUrl && (
                <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={program.documentationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all shadow-md"
                  >
                    <FontAwesomeIcon icon={faBookOpen} />
                    <span>{isId ? "Buka Materi & Dokumentasi Eksternal" : "Open Documentation & External Materials"}</span>
                    <FontAwesomeIcon icon={faExternalLinkAlt} className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Key Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                  <FontAwesomeIcon icon={faGraduationCap} className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                  {isId ? "Pengembangan Talenta & Riset" : "Talent & Research Growth"}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isId
                    ? "Mendorong percepatan pemahaman keilmuan mutakhir, bimbingan praktis, dan riset terapan berkelanjutan."
                    : "Fosters advanced scientific mastery, practical mentorship, and ongoing applied research."}
                </p>
              </div>

              <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                  <FontAwesomeIcon icon={faAward} className="w-4 h-4" />
                </div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                  {isId ? "Dampak & Kolaborasi Terbuka" : "Impact & Open Collaboration"}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isId
                    ? "Membangun ekosistem kolaborasi yang terintegrasi antara sivitas akademika, peneliti, dan mitra industri."
                    : "Establishes an integrated collaborative ecosystem between academia, researchers, and industry partners."}
                </p>
              </div>
            </div>

          </div>

          {/* Sidebar 4-Columns */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Quick Factsheet Card */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <FontAwesomeIcon icon={faFileLines} className="text-[#0AB600]" />
                <span>{isId ? "Ringkasan Informasi" : "Quick Factsheet"}</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Kategori Program" : "Program Category"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{program.category || "Inisiatif Lab"}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Penyelenggara" : "Organized By"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">Center of Excellence STAS-RG</p>
                </div>

                {program.speaker && (
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Inisiator / Pengampu" : "Lead / Mentor"}</p>
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{program.speaker}</p>
                  </div>
                )}

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Institusi & Fakultas" : "Faculty & Institution"}</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 mt-0.5">
                    Fakultas Ilmu Terapan, Telkom University
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Status Inisiatif" : "Initiative Status"}</p>
                  <p className="font-bold text-[#0AB600] mt-0.5">
                    {program.status === "OPEN" || program.status === "ACTIVE"
                      ? (isId ? "Aktif & Terbuka" : "Active & Open")
                      : (isId ? "Terdokumentasi" : "Archived / Documented")}
                  </p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href="/contact"
                  className="btn-soft-primary-2xl w-full py-3 text-xs text-center justify-center flex"
                >
                  <FontAwesomeIcon icon={faHandshake} />
                  <span>{isId ? "Hubungi Penyelenggara" : "Contact Organizer"}</span>
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* Related Programs Section */}
        {relatedPrograms.length > 0 && (
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0AB600]">
                  {isId ? "EKSPLORASI LANJUTAN" : "FURTHER EXPLORATION"}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                  {isId ? "Program Inisiatif Lainnya" : "Other Lab Programs & Initiatives"}
                </h3>
              </div>
              <Link
                href="/programs"
                className="text-xs font-bold text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1"
              >
                <span>{isId ? "Lihat Semua" : "View All"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPrograms.map((rel) => {
                const relImg = rel.image || "/assets/images/event/20250918.png";
                return (
                  <Link
                    key={rel.id}
                    href={`/programs/${rel.id}`}
                    className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="h-44 bg-slate-50 dark:bg-slate-800 flex items-center justify-center p-3 relative overflow-hidden">
                        <img
                          src={relImg}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200 rounded-xl"
                        />
                        <span className="absolute top-4 left-4 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-[#0AB600] text-[10px] font-bold border border-slate-200 dark:border-slate-700 shadow-xs">
                          {rel.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          CoE STAS-RG
                        </p>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#0AB600] transition-colors mb-2">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {rel.description}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#0AB600]">
                      <span>{isId ? "Pelajari Program" : "Learn More"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
