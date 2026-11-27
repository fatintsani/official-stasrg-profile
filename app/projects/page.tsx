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
  faXmark,
  faFilter,
  faAward,
  faArrowUpRightFromSquare,
  faGlobe,
  faQrcode,
  faFileLines,
  faBookOpen,
  faFolderOpen,
  faLayerGroup,
  faLightbulb,
  faCheckCircle,
  faEye,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface StasProjectItem {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  subtitle?: string | null;
  subtitleEn?: string | null;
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
  docFormat?: string;
  layoutPreset?: string;
  patentNumber?: string | null;
  publicationDoi?: string | null;
  qrCodeUrl?: string | null;
  qrTrackingUrl?: string | null;
  showcaseUrl?: string;
  sourcePlatform?: string;
  benefits?: Array<{ title?: string; content: string } | string> | null;
  problemSolution?: {
    problem?: string;
    solution?: string;
  } | null;
}

function cleanText(input: any): string {
  if (!input && input !== 0) return "";
  if (typeof input !== "string") return String(input);
  return input
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/\n\s*\n/g, "\n")
    .trim();
}

export default function ProjectsPage() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [projects, setProjects] = useState<StasProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedFormat, setSelectedFormat] = useState("all");
  const [activeFlyerModal, setActiveFlyerModal] = useState<StasProjectItem | null>(null);

  useEffect(() => {
    let isMounted = true;
    const fetchProjects = async () => {
      try {
        const res = await fetch("/api/projects");
        const data = await res.json();
        if (isMounted && res.ok && data.success && Array.isArray(data.data)) {
          setProjects(data.data);
        } else if (isMounted) {
          setProjects([]);
        }
      } catch (err) {
        console.error("Fetch STAS Projects Error:", err);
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

  // Collect unique categories
  const categories = [
    { key: "all", label: isId ? "Semua Bidang" : "All Fields" },
    ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean))).map((cat) => ({
      key: cat,
      label: cat,
    })),
  ];

  // Document formats
  const formatOptions = [
    { key: "all", label: isId ? "Semua Format" : "All Formats" },
    { key: "a4_flyer", label: "A4 Flyer" },
    { key: "trifold_brochure", label: "Trifold Brochure" },
  ];

  const filteredProjects = projects.filter((p) => {
    const matchesCategory =
      selectedCategory === "all" ||
      p.category?.toLowerCase() === selectedCategory.toLowerCase();

    const matchesFormat =
      selectedFormat === "all" ||
      (selectedFormat === "a4_flyer" &&
        (!p.docFormat || p.docFormat.toLowerCase().includes("a4") || p.docFormat.toLowerCase().includes("flyer"))) ||
      (selectedFormat === "trifold_brochure" &&
        p.docFormat &&
        (p.docFormat.toLowerCase().includes("trifold") || p.docFormat.toLowerCase().includes("brochure")));

    const query = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      p.title?.toLowerCase().includes(query) ||
      p.subtitle?.toLowerCase().includes(query) ||
      p.description?.toLowerCase().includes(query) ||
      p.category?.toLowerCase().includes(query) ||
      p.tags?.some((tag) => tag.toLowerCase().includes(query)) ||
      (p.partner && p.partner.toLowerCase().includes(query));

    return matchesCategory && matchesFormat && matchesSearch;
  });

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Hero Banner with Modern Asymmetric Aesthetic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 sm:p-12 lg:p-16 border border-slate-800 overflow-hidden mb-12 shadow-2xl"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/30 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/20 pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-4 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#0AB600] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#0AB600]"></span>
              </span>
              <FontAwesomeIcon icon={faFolderOpen} className="w-3 h-3" />
              <span>{t.projectsPage?.tag || "Katalog Proyek Terverifikasi"}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {t.projectsPage?.title || "STAS RG Projects & Dokumen Riset"}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {t.projectsPage?.description ||
                "Eksplorasi katalog proyek ilmiah, prototipe teknologi terapan, flyer A4, dan brosur trifold yang terintegrasi langsung dengan platform resmi STAS RG Projects."}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-200 text-xs font-semibold">
                <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                <span>{projects.length} {isId ? "Proyek Terpublikasi" : "Published Projects"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800 text-slate-200 text-xs font-semibold">
                <FontAwesomeIcon icon={faGlobe} className="text-[#0AB600]" />
                <span>project.stas-rg.com API</span>
              </span>
              <a
                href="https://project.stas-rg.com/#overview"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#166000]/60 border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold hover:bg-[#166000] transition-colors"
              >
                <span>{isId ? "Kunjungi Portal Asli" : "Visit Native Portal"}</span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Filter, Document Formats, & Search Controls */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 bg-white dark:bg-[#000000] p-4 sm:p-5 rounded-2xl md:rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xs">
          
          {/* Category Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 no-scrollbar">
            <FontAwesomeIcon icon={faFilter} className="w-3.5 h-3.5 text-slate-400 ml-1 mr-1 shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.key
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            {/* Format Filter */}
            <div className="flex items-center gap-1.5 bg-slate-100 dark:bg-slate-900 p-1 rounded-full border border-slate-200 dark:border-slate-800 w-full sm:w-auto">
              {formatOptions.map((fmt) => (
                <button
                  key={fmt.key}
                  type="button"
                  onClick={() => setSelectedFormat(fmt.key)}
                  className={`px-3 py-1.5 rounded-full text-[11px] font-bold transition-all whitespace-nowrap cursor-pointer ${
                    selectedFormat === fmt.key
                      ? "bg-white dark:bg-[#000000] text-[#0AB600] shadow-xs"
                      : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                  }`}
                >
                  {fmt.label}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full sm:w-72">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.projectsPage?.searchPlaceholder || (isId ? "Cari proyek, deskripsi, topik..." : "Search projects, specs, topics...")}
                className="w-full pl-9 pr-4 py-2.5 rounded-full border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-slate-100 focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon
                icon={faSearch}
                className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
              />
            </div>
          </div>
        </div>

        {/* Content Section */}
        {isLoading ? (
          <div className="py-16">
            <LoadingTemplate
              title={isId ? "Memuat Katalog STAS Projects..." : "Loading STAS Projects Catalog..."}
              subtitle={isId ? "Mengambil data proyek terverifikasi dari REST API resmi" : "Fetching verified project data from official REST API"}
            />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mb-16">
            <EmptyState
              title={isId ? "Proyek Tidak Ditemukan" : "Projects Not Found"}
              message={
                searchQuery || selectedCategory !== "all" || selectedFormat !== "all"
                  ? (isId
                      ? "Tidak ada dokumen proyek yang cocok dengan kata kunci atau filter yang dipilih."
                      : "No project documents match the selected search query or filters.")
                  : (isId
                      ? "Belum ada dokumen proyek terpublikasi di platform STAS Projects saat ini."
                      : "No project documents are currently published on the STAS Projects platform.")
              }
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            {filteredProjects.map((item, idx) => {
              const projectImg =
                item.image ||
                "/assets/images/event/18082025.png";

              return (
                <motion.div
                  key={item.id || item.slug || idx}
                  id={item.slug}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[32px] md:rounded-tr-[48px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between scroll-mt-28 group shadow-xs hover:shadow-md"
                >
                  <div>
                    {/* Image Header with Badge */}
                    <div className="relative h-56 w-full bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 overflow-hidden">
                      <Link href={`/projects/${item.slug}`} className="block w-full h-full cursor-pointer">
                        <Image
                          src={projectImg}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </Link>

                      {/* Top Badges */}
                      <div className="absolute top-3 left-3 z-10 flex flex-wrap gap-1.5 pointer-events-none">
                        <span className="bg-white/95 dark:bg-black/90 backdrop-blur-xs border border-slate-200 dark:border-slate-700 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full shadow-xs">
                          {item.category}
                        </span>
                        {item.docFormat && (
                          <span className="bg-slate-900/90 text-slate-200 border border-slate-700 text-[10px] font-semibold px-2.5 py-1 rounded-full">
                            {item.docFormat === "a4_flyer" ? "A4 Flyer" : item.docFormat.replace("_", " ")}
                          </span>
                        )}
                      </div>

                      {/* Quick Flyer Preview Button on Hover */}
                      <button
                        type="button"
                        onClick={() => setActiveFlyerModal(item)}
                        className="absolute bottom-3 right-3 z-10 px-3 py-1.5 rounded-full bg-black/75 hover:bg-[#0AB600] text-white text-[11px] font-bold backdrop-blur-xs border border-white/20 transition-all cursor-pointer flex items-center gap-1.5 shadow-sm"
                      >
                        <FontAwesomeIcon icon={faEye} className="w-3 h-3" />
                        <span>{isId ? "Preview Flyer" : "Preview Flyer"}</span>
                      </button>
                    </div>

                    {/* Card Body */}
                    <div className="p-6">
                      {item.subtitle && (
                        <p className="text-[11px] font-bold text-[#0AB600] uppercase tracking-wider mb-1 line-clamp-1">
                          {item.subtitle}
                        </p>
                      )}

                      <Link href={`/projects/${item.slug}`}>
                        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2 leading-snug hover:text-[#0AB600] transition-colors cursor-pointer line-clamp-2">
                          {item.title}
                        </h3>
                      </Link>

                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4 line-clamp-3 font-normal">
                        {item.description}
                      </p>

                      {/* Highlights / Specs Snippet */}
                      {item.specs && item.specs.length > 0 && (
                        <div className="mb-4 bg-slate-50 dark:bg-slate-900/60 p-3.5 rounded-2xl border border-slate-100 dark:border-slate-800">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2 flex items-center gap-1.5">
                            <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600] w-3 h-3" />
                            <span>{t.projectsPage?.techSpecsTitle || (isId ? "Fitur & Kapabilitas" : "Features & Capabilities")}</span>
                          </p>
                          <ul className="space-y-1.5">
                            {item.specs.slice(0, 2).map((spec, sIdx) => (
                              <li key={sIdx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 font-medium">
                                <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-[#0AB600] shrink-0 mt-0.5" />
                                <span className="line-clamp-1">{spec}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Tags */}
                      {item.tags && item.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-2">
                          {item.tags.slice(0, 3).map((tag, tIdx) => (
                            <span
                              key={tIdx}
                              className="text-[10px] font-medium bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400 px-2.5 py-0.5 rounded-md"
                            >
                              #{tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Card Actions Footer */}
                  <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/30 gap-3">
                    <Link
                      href={`/projects/${item.slug}`}
                      className="btn-card-primary"
                    >
                      <span>{t.projectsPage?.viewDetailBtn || (isId ? "Detail Proyek" : "View Project")}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                    </Link>

                    {item.showcaseUrl ? (
                      <a
                        href={item.showcaseUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-slate-500 hover:text-[#0AB600] dark:hover:text-[#0AB600] inline-flex items-center gap-1.5 cursor-pointer py-1 transition-colors"
                      >
                        <span>Showcase</span>
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActiveFlyerModal(item)}
                        className="text-xs font-semibold text-slate-500 hover:text-[#0AB600] dark:hover:text-[#0AB600] inline-flex items-center gap-1.5 cursor-pointer py-1 transition-colors"
                      >
                        <span>{isId ? "Preview" : "Preview"}</span>
                        <FontAwesomeIcon icon={faEye} className="w-2.5 h-2.5" />
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* Bottom CTA Card */}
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
              alt="STAS RG Project Deployment"
              width={90}
              height={90}
              className="w-full h-full object-contain mx-auto"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.projectsPage?.ctaTitle || (isId ? "Ingin Menerapkan Proyek Ini di Industri Anda?" : "Interested in Deploying This Project to Your Industry?")}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            {t.projectsPage?.ctaDesc ||
              (isId
                ? "Tim periset dan perekayasa CoE STAS-RG siap membantu kustomisasi, lisensi paten, dan integrasi sistem langsung di lapangan."
                : "The CoE STAS-RG engineering and research team is ready to assist with customization, patent licensing, and on-site integration.")}
          </p>
          <Link
            href="/contact"
            className="btn-soft-light-pill inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm shadow-md"
          >
            <span>{t.projectsPage?.ctaBtn || (isId ? "Hubungi Tim Proyek STAS-RG" : "Contact STAS-RG Project Team")}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-[#0AB600]" />
          </Link>
        </motion.div>
      </div>

      {/* MODAL: FLYER PREVIEW & DOWNLOAD */}
      <AnimatePresence>
        {activeFlyerModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ duration: 0.2 }}
              className="max-w-3xl w-full bg-white dark:bg-[#000000] rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 relative max-h-[90vh] overflow-y-auto no-scrollbar shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setActiveFlyerModal(null)}
                className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 hover:text-slate-800 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 mb-3">
                <span className="text-[11px] font-bold text-[#0AB600] bg-[#FFFFFF] dark:bg-[#166000] px-3 py-1 rounded-full border border-[#0AB600]/40">
                  {activeFlyerModal.category}
                </span>
                {activeFlyerModal.docFormat && (
                  <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    {activeFlyerModal.docFormat === "a4_flyer" ? "A4 Flyer" : activeFlyerModal.docFormat.replace("_", " ")}
                  </span>
                )}
              </div>

              <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {activeFlyerModal.title}
              </h3>

              {activeFlyerModal.subtitle && (
                <p className="text-xs font-semibold text-[#0AB600] mb-4">
                  {activeFlyerModal.subtitle}
                </p>
              )}

              {/* Flyer Preview Box */}
              <div className="mb-6 relative w-full h-80 sm:h-96 bg-slate-100 dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800">
                <Image
                  src={activeFlyerModal.image || "/assets/images/event/18082025.png"}
                  alt={activeFlyerModal.title}
                  fill
                  unoptimized
                  className="object-contain p-2"
                />
              </div>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 font-normal">
                {activeFlyerModal.description}
              </p>

              {/* Modal Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href={`/projects/${activeFlyerModal.slug}`}
                  onClick={() => setActiveFlyerModal(null)}
                  className="btn-card-primary"
                >
                  <span>{isId ? "Buka Halaman Detail Penuh" : "Open Full Detail Page"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                </Link>

                {activeFlyerModal.showcaseUrl && (
                  <a
                    href={activeFlyerModal.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs bg-[#0AB600] hover:bg-[#166000] text-white transition-all shadow-xs"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5" />
                    <span>{isId ? "Buka Showcase STAS Projects" : "Open Showcase in Platform"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
