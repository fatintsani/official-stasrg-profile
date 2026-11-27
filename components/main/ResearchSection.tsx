"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faXmark,
  faBuilding,
  faMicrochip,
  faUserTie,
  faCalendarCheck,
  faArrowUpRightFromSquare,
  faFlask,
  faAward,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

interface ResearchItem {
  id: string;
  slug?: string;
  title: string;
  titleEn?: string | null;
  category: string;
  partner?: string;
  description: string;
  specs?: string[];
  image?: string;
  year?: number;
  leadAuthor?: string;
  status?: string;
  featured?: boolean;
  link?: string;
}

const fallbackImages: Record<string, string> = {
  "smart-mannequin": "/assets/icon_old/manekin.png",
  "weapon-rack": "/assets/icon_old/weapon-rack.webp",
  "intellimice": "/assets/icon_old/intellimice.webp",
};

export default function ResearchSection() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [projects, setProjects] = useState<ResearchItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedSpecProject, setSelectedSpecProject] = useState<ResearchItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    const loadProjects = async () => {
      try {
        const res = await fetch("/api/research?featured=true");
        const data = await res.json();
        if (isMounted && res.ok && data.success) {
          setProjects(data.data.slice(0, 3));
        } else if (isMounted) {
          setProjects([]);
        }
      } catch {
        if (isMounted) {
          setProjects([]);
        }
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section id="research" className="w-full py-16 sm:py-20 scroll-mt-24 bg-white dark:bg-[#000000] transition-colors border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contemporary SaaS Asymmetric Rounded Primary Showcase Container */}
        <div className="relative rounded-3xl md:rounded-[48px] md:rounded-tr-[100px] md:rounded-bl-[100px] bg-[#0AB600] text-white p-8 sm:p-12 lg:p-16 overflow-hidden mb-16 border border-[#0AB600]">
          
          {/* Concentric Glow Rings */}
          <div className="absolute -top-20 -right-20 w-80 h-80 rounded-full border border-white/15 pointer-events-none" />
          <div className="absolute -bottom-20 -left-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_40%,rgba(255,255,255,0.18),transparent_50%)] pointer-events-none" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
            
            {/* Left Column: Heading, Description, CTA, Quote */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/20 border border-white/30 text-white text-xs font-bold uppercase tracking-wider backdrop-blur-xs">
                <span className="w-2 h-2 rounded-full bg-white" />
                <span>{t.researchSection.tag}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight text-white">
                {isId ? "Riset Terapan & Inovasi Cerdas Berstandar Industri Pertahanan" : "Applied Research & Smart Innovations with Defense Standards"}
              </h2>

              <p className="text-white/90 text-xs sm:text-sm lg:text-base leading-relaxed font-normal">
                {isId
                  ? "Laboratorium CoE STAS-RG mengintegrasikan riset multidisiplin elektronika, AI, dan sistem cerdas bersama mitra BUMN dan institusi strategis seperti PT Pindad dan Bio Farma."
                  : "CoE STAS-RG integrates multidisciplinary electronics, AI, and smart systems research with state-owned enterprises and strategic defense institutions."}
              </p>

              <div>
                <Link
                  href="/research"
                  className="btn-soft-light-pill inline-flex items-center gap-2 px-6 py-3.5 text-sm"
                >
                  <span>{isId ? "Eksplorasi Seluruh Riset" : "Explore All Research"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5 text-[#0AB600]" />
                </Link>
              </div>

              {/* Lead Researcher Testimonial Quote */}
              <div className="pt-6 border-t border-white/20 flex items-start gap-3.5">
                <div className="w-10 h-10 rounded-full overflow-hidden shrink-0 border border-white/40 bg-white/20">
                  <Image
                    src="/assets/images/team/GVA.png"
                    alt="Giva Andriana Mutiara, S.T., M.T. Ph.D"
                    width={40}
                    height={40}
                    className="object-cover w-full h-full"
                  />
                </div>
                <div>
                  <p className="text-xs text-white/90 italic leading-relaxed">
                    {isId
                      ? "\u201CKami memfokuskan hilirisasi produk riset agar dapat diaplikasikan langsung menjawab kebutuhan industri nyata dan pertahanan nasional.\u201D"
                      : "\u201CWe focus on commercializing research prototypes so they directly address real-world industrial and national defense requirements.\u201D"}
                  </p>
                  <p className="text-[11px] font-bold text-white mt-1">
                    Giva Andriana Mutiara, S.T., M.T. Ph.D
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Layered Research Cards with Framer Motion hover & floating */}
            <div className="lg:col-span-6 relative flex items-center justify-center min-h-[300px] sm:min-h-[360px]">
              
              {/* Card 1: White Clean Focus Card */}
              <Link href="/research/smart-mannequin" className="absolute top-2 left-4 sm:left-10 w-[74%] z-10 block">
                <motion.div
                  initial={{ opacity: 0, y: -15, x: -10 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="bg-white rounded-2xl p-5 border border-white/90 text-slate-900 cursor-pointer transition-all shadow-lg"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase bg-[#0AB600]/10 border border-[#0AB600]/20 px-2.5 py-0.5 rounded-full text-[#0AB600]">
                      DEFENSE & SMART SYSTEM
                    </span>
                    <FontAwesomeIcon icon={faAward} className="w-4 h-4 text-[#0AB600]" />
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base mb-1 text-slate-900">Smart Mannequin 4.0</h4>
                  <p className="text-[11px] text-slate-600 leading-snug">
                    {isId ? "Target Otomatis & Sensor Tembak Presisi PT Pindad" : "Automatic Target & Precision Shooting Sensor PT Pindad"}
                  </p>
                  <div className="mt-4 pt-2 border-t border-slate-100 flex justify-between items-center text-[10px] font-mono text-slate-500">
                    <span>TRL LEVEL 7</span>
                    <span className="font-bold text-[#0AB600]">{isId ? "STATUS: TERUJI" : "STATUS: FIELD-TESTED"}</span>
                  </div>
                </motion.div>
              </Link>

              {/* Card 2: Sleek Dark Weapon Rack Card */}
              <Link href="/research/weapon-rack" className="absolute bottom-4 right-2 sm:right-6 w-[76%] z-20 block">
                <motion.div
                  initial={{ opacity: 0, y: 20, x: 10 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.15 }}
                  whileHover={{ scale: 1.03, y: -4 }}
                  className="bg-[#000000] rounded-2xl p-5 border border-slate-700 text-white cursor-pointer transition-all shadow-xl"
                >
                  <div className="flex justify-between items-center mb-3">
                    <span className="font-mono text-[10px] font-bold tracking-widest uppercase bg-white/15 text-white px-2.5 py-0.5 rounded-full border border-white/20">
                      AUTOMATION & IOT
                    </span>
                    <FontAwesomeIcon icon={faMicrochip} className="w-3.5 h-3.5 text-[#0AB600]" />
                  </div>
                  <h4 className="font-extrabold text-sm sm:text-base mb-1 text-white">Automated Weapon Rack</h4>
                  <p className="text-[11px] text-slate-300 leading-snug">
                    {isId ? "Pengawal Keamanan Multi-Lapis RFID & Pengenalan Wajah" : "RFID & Face Recognition Multi-layer Security Guard"}
                  </p>
                  <div className="mt-4 pt-2 border-t border-slate-800 flex justify-between items-center text-[10px] font-mono text-slate-400">
                    <span>{isId ? "PATEN TERDAFTAR" : "REGISTERED PATENT"}</span>
                    <span className="text-[#0AB600] font-bold">READY TO DEPLOY</span>
                  </div>
                </motion.div>
              </Link>

            </div>

          </div>
        </div>

        {/* Section Heading for Research Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{t.researchSection.tag}</span>
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-3">
            {t.researchSection.title}
          </h3>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
            {t.researchSection.description}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat data proyek riset..." : "Loading research projects..."}
          </div>
        ) : projects.length === 0 ? (
          <div className="mb-12">
            <EmptyState
              title={isId ? "Belum Ada Proyek Riset" : "No Research Projects"}
              message={isId ? "Belum ada proyek riset yang terdaftar di database saat ini." : "No research projects are registered in the database at this time."}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            {projects.map((project, idx) => {
              const projectKey = project.slug || project.id;
              const projectImg =
                project.image ||
                fallbackImages[projectKey] ||
                "/assets/icon_old/manekin.png";

              return (
                <motion.div
                  key={project.id || idx}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.1 }}
                  className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[32px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group shadow-xs"
                >
                  <div>
                    {/* Full-width Cover Image Area */}
                    <Link
                      href={`/research/${projectKey}`}
                      className="block h-56 w-full bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden group/img cursor-pointer"
                    >
                      <img
                        src={projectImg}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                        {project.category}
                      </div>
                    </Link>

                    <div className="p-6 sm:p-7">
                      <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faBuilding} className="w-3 h-3 text-[#0AB600]" />
                        <span>{t.researchSection.partnerPrefix}</span>{" "}
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">{project.partner || "Telkom University"}</span>
                      </p>
                      <Link href={`/research/${projectKey}`}>
                        <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 leading-snug group-hover:text-[#0AB600] transition-colors cursor-pointer line-clamp-2">
                          {project.title}
                        </h4>
                      </Link>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/30 gap-2">
                    <Link
                      href={`/research/${projectKey}`}
                      className="btn-card-primary"
                    >
                      <span>{isId ? "Detail Riset" : "Research Details"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setSelectedSpecProject(project)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1.5 cursor-pointer py-1"
                    >
                      <span>{t.researchSection.specsBtn}</span>
                      <FontAwesomeIcon icon={faMicrochip} className="w-3 h-3 text-[#0AB600]" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* View All Button */}
        <div className="text-center">
          <Link
            href="/research"
            className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-[#0AB600] hover:bg-[#166000] text-white transition-all"
          >
            <span>{t.researchSection.viewAllBtn}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>

      {/* MODAL: Spesifikasi Teknis Pop-Up */}
      <AnimatePresence>
        {selectedSpecProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="max-w-xl w-full bg-white dark:bg-[#000000] rounded-2xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              <button
                onClick={() => setSelectedSpecProject(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold text-[#0AB600] bg-[#FFFFFF] dark:bg-[#166000] px-3 py-1 rounded-full border border-[#0AB600]/40">
                  {selectedSpecProject.category}
                </span>
                {selectedSpecProject.year && (
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
                    <span>{selectedSpecProject.year}</span>
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {selectedSpecProject.title}
              </h3>

              <div className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600]" />
                  <span>{isId ? "Mitra:" : "Partner:"} <strong className="text-slate-700 dark:text-slate-300">{selectedSpecProject.partner || "Telkom University"}</strong></span>
                </div>
                {selectedSpecProject.leadAuthor && (
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUserTie} className="text-[#0AB600]" />
                    <span>{isId ? "Ketua:" : "Lead:"} <strong className="text-slate-700 dark:text-slate-300">{selectedSpecProject.leadAuthor}</strong></span>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {selectedSpecProject.description}
              </p>

              {/* Specs List */}
              <div className="mb-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                  <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                  <span>{isId ? "Spesifikasi & Kapabilitas Teknis" : "Technical Specifications & Capabilities"}</span>
                </h4>
                {selectedSpecProject.specs && selectedSpecProject.specs.length > 0 ? (
                  <ul className="space-y-2">
                    {selectedSpecProject.specs.map((spec, sIdx) => (
                      <li
                        key={sIdx}
                        className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5"
                      >
                        <FontAwesomeIcon
                          icon={faCircleCheck}
                          className="w-3.5 h-3.5 text-[#0AB600] mt-0.5 shrink-0"
                        />
                        <span className="leading-snug">{spec}</span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-xs text-slate-400 italic">
                    {isId
                      ? "Spesifikasi detail prototipe tersimpan dalam repositori internal laboratorium."
                      : "Detailed prototype specifications are preserved in the laboratory internal repository."}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex items-center justify-between gap-3 pt-2">
                <Link
                  href={`/research#${selectedSpecProject.slug || selectedSpecProject.id}`}
                  onClick={() => setSelectedSpecProject(null)}
                  className="px-4 py-2.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 inline-flex items-center gap-2 transition-colors border border-slate-200 dark:border-slate-700"
                >
                  <span>{isId ? "Buka Halaman Riset" : "Open Research Page"}</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" />
                </Link>

                <Link
                  href="/contact"
                  onClick={() => setSelectedSpecProject(null)}
                  className="px-5 py-2.5 rounded-full bg-[#0AB600] hover:bg-[#166000] text-xs font-bold text-white inline-flex items-center gap-2 transition-colors border border-transparent"
                >
                  <span>{isId ? "Diskusikan Kolaborasi" : "Discuss Collaboration"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
