"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faSearch,
  faBuilding,
  faMicrochip,
  faCalendarCheck,
  faUserTie,
  faXmark,
  faFilter,
  faAward,
  faFlask,
  faArrowUpRightFromSquare,
  faGlobe,
  faQrcode,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface ProjectItem {
  id: string;
  slug?: string;
  title: string;
  titleEn?: string | null;
  subtitle?: string | null;
  category: string;
  partner?: string;
  description: string;
  descriptionEn?: string | null;
  specs?: string[];
  image?: string;
  year?: number;
  leadAuthor?: string;
  teamMembers?: string[];
  tags?: string[];
  status?: string;
  featured?: boolean;
  link?: string;
  isExternalStasProject?: boolean;
  sourcePlatform?: string;
  showcaseUrl?: string;
  docFormat?: string;
  patentNumber?: string | null;
  publicationDoi?: string | null;
  qrCodeUrl?: string | null;
  qrTrackingUrl?: string | null;
}

const fallbackImages: Record<string, string> = {
  "smart-mannequin": "/assets/icon_old/manekin.png",
  "weapon-rack": "/assets/icon_old/weapon-rack.webp",
  "intellimice": "/assets/icon_old/intellimice.webp",
  "crowded-detection": "/assets/images/event/18082025.png",
  "intercropping": "/assets/images/event/18082025.png",
  "smart-vest": "/assets/images/event/18082025.png",
};

export default function ResearchPage() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/research");
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setProjects(data.data);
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

    fetchProjects();
    return () => {
      isMounted = false;
    };
  }, []);

  const categories = [
    { key: "all", label: isId ? "Semua" : "All" },
    ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean))).map((cat) => ({
      key: cat,
      label: cat,
    })),
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" || p.category === selectedCategory;
    const matchesSearch =
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (p.partner && p.partner.toLowerCase().includes(searchQuery.toLowerCase())) ||
      (p.category && p.category.toLowerCase().includes(searchQuery.toLowerCase()));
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
              <FontAwesomeIcon icon={faFlask} className="w-3 h-3" />
              <span>{t.researchPage.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {t.researchPage.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {t.researchPage.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                <span>{projects.length} {isId ? "Prototipe Terdaftar" : "Registered Prototypes"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600]" />
                <span>{isId ? "Mitra Industri BUMN" : "State-Owned & Industry Partners"}</span>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Filter & Search Bar with Pill styling */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-10 bg-white dark:bg-[#000000] p-4 sm:p-5 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800">
          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 no-scrollbar">
            <FontAwesomeIcon icon={faFilter} className="w-3.5 h-3.5 text-slate-400 ml-1 mr-1 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-[#0AB600] text-white border border-transparent"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-transparent"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isId ? "Cari riset, mitra, topik..." : "Search research, partners, topics..."}
              className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0AB600]"
            />
            <FontAwesomeIcon
              icon={faSearch}
              className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
            />
          </div>
        </div>

        {isLoading ? (
          <div className="py-12">
            <LoadingTemplate
              title={isId ? "Memuat Katalog Proyek Riset..." : "Loading Research Catalog..."}
              subtitle={isId ? "Mengambil data prototipe terapan CoE STAS-RG" : "Fetching CoE STAS-RG applied prototypes data"}
            />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mb-16">
            <EmptyState
              title={isId ? "Proyek Riset Tidak Ditemukan" : "Research Projects Not Found"}
              message={
                searchQuery || selectedCategory !== "all"
                  ? (isId ? "Tidak ada proyek riset yang sesuai dengan kriteria pencarian atau filter yang dipilih." : "No research projects match the search query or filter selected.")
                  : (isId ? "Belum ada proyek riset yang terdaftar di database saat ini." : "No research projects currently registered in the database.")
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredProjects.map((item, idx) => {
              const projectKey = item.slug || item.id;
              const projectImg =
                item.image ||
                fallbackImages[projectKey] ||
                "/assets/images/event/18082025.png";

              return (
                <motion.div
                  key={item.id || idx}
                  id={projectKey}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[32px] md:rounded-tr-[48px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between scroll-mt-28 group"
                >
                  <div>
                    <Link
                      href={`/research/${projectKey}`}
                      className="block h-56 w-full bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 relative overflow-hidden group/img cursor-pointer"
                    >
                      <Image
                        src={projectImg}
                        alt={item.title}
                        fill
                        unoptimized
                        className="object-cover group-hover/img:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-3 left-3 z-10 bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full">
                        {item.category}
                      </div>
                    </Link>

                    <div className="p-6">
                      <p className="text-[11px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faBuilding} className="w-3 h-3 text-[#0AB600]" />
                        <span>{t.researchPage.partnerPrefix}</span>{" "}
                        <span className="text-slate-800 dark:text-slate-200 font-semibold">{item.partner || "Telkom University"}</span>
                      </p>
                      <Link href={`/research/${projectKey}`}>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-snug hover:text-[#0AB600] transition-colors cursor-pointer line-clamp-2">
                          {item.title}
                        </h3>
                      </Link>
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3">
                        {item.description}
                      </p>

                      {item.specs && item.specs.length > 0 && (
                        <div className="mb-4 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                            <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                            <span>{t.researchPage.specsTitle}</span>
                          </p>
                          <ul className="space-y-1.5">
                            {item.specs.slice(0, 3).map((spec, sIdx) => (
                              <li key={sIdx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 font-medium">
                                <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-[#0AB600] shrink-0 mt-0.5" />
                                <span className="line-clamp-2">{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/30 gap-3">
                    <Link
                      href={`/research/${projectKey}`}
                      className="btn-card-primary"
                    >
                      <span>{isId ? "Lihat Detail Riset" : "View Research Detail"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => setActiveModalProject(item)}
                      className="text-xs font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-slate-200 inline-flex items-center gap-1.5 cursor-pointer py-1"
                    >
                      <span>{isId ? "Spesifikasi" : "Specifications"}</span>
                      <FontAwesomeIcon icon={faMicrochip} className="w-3 h-3 text-[#0AB600]" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA Card (Asymmetric Rounded Container) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0AB600] rounded-3xl md:rounded-[44px] md:rounded-tl-[72px] md:rounded-br-[72px] p-8 sm:p-12 border border-[#0AB600] text-center w-full relative overflow-hidden"
        >
          <div className="w-20 h-20 mx-auto mb-4">
            <Image
              src="/assets/images/icon/profile_cs.png"
              alt="STAS Research Inquiries"
              width={90}
              height={90}
              className="w-full h-full object-contain mx-auto"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.researchPage.ctaTitle}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            {t.researchPage.ctaDesc}
          </p>
          <Link
            href="/contact"
            className="btn-soft-light-pill inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm"
          >
            <span>{t.researchPage.ctaBtn}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-[#0AB600]" />
          </Link>
        </motion.div>
      </div>

      {/* MODAL: Detail Proyek Riset */}
      <AnimatePresence>
        {activeModalProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="max-w-2xl w-full bg-white dark:bg-[#000000] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto no-scrollbar"
            >
              <button
                onClick={() => setActiveModalProject(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold text-[#0AB600] bg-[#FFFFFF] dark:bg-[#166000] px-3 py-1 rounded-full border border-[#0AB600]/40">
                  {activeModalProject.category}
                </span>
                {activeModalProject.year && (
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendarCheck} className="w-3 h-3" />
                    <span>{activeModalProject.year}</span>
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {activeModalProject.title}
              </h3>

              <div className="text-xs text-slate-500 dark:text-slate-400 mb-4 flex flex-wrap items-center gap-x-4 gap-y-1">
                <div className="flex items-center gap-1">
                  <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600]" />
                  <span>{isId ? "Mitra Kolaborasi:" : "Partner:"} <strong className="text-slate-700 dark:text-slate-300">{activeModalProject.partner || "Telkom University"}</strong></span>
                </div>
                {activeModalProject.leadAuthor && (
                  <div className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faUserTie} className="text-[#0AB600]" />
                    <span>{isId ? "Ketua Riset:" : "Lead Researcher:"} <strong className="text-slate-700 dark:text-slate-300">{activeModalProject.leadAuthor}</strong></span>
                  </div>
                )}
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                {activeModalProject.description}
              </p>

              {/* Technical Specifications */}
              <div className="mb-6 p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                  <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                  <span>{isId ? "Spesifikasi & Kapabilitas Teknis" : "Technical Specifications & Capabilities"}</span>
                </h4>
                {activeModalProject.specs && activeModalProject.specs.length > 0 ? (
                  <ul className="space-y-2">
                    {activeModalProject.specs.map((spec, sIdx) => (
                      <li
                        key={sIdx}
                        className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2.5 font-medium"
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
                      : "Detailed prototype specifications are stored in internal lab repository."}
                  </p>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                {activeModalProject.showcaseUrl ? (
                  <a
                    href={activeModalProject.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full font-bold text-xs bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white border border-slate-700 transition-all shadow-xs"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5 text-[#0AB600]" />
                    <span>{isId ? "Buka Showcase STAS Projects" : "Open STAS Projects Showcase"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                ) : <div />}

                <Link
                  href="/contact"
                  onClick={() => setActiveModalProject(null)}
                  className="btn-pill-primary inline-flex items-center gap-2 px-6 py-2.5 rounded-full font-bold text-xs bg-[#0AB600] hover:bg-[#166000] text-white transition-all"
                >
                  <span>{isId ? "Ajukan Kolaborasi Industri" : "Submit Industry Collaboration"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                </Link>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
