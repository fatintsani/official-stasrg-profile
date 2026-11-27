"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faBuilding,
  faCalendarCheck,
  faCircleCheck,
  faMicrochip,
  faUserTie,
  faTag,
  faFileLines,
  faShareNodes,
  faCheck,
  faAward,
  faArrowUpRightFromSquare,
  faGlobe,
  faQrcode,
  faLightbulb,
  faCircleExclamation,
  faDownload,
  faShieldHalved,
  faLayerGroup,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";
import Tooltip from "@/components/ui/Tooltip";

interface ProjectDetail {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  subtitle?: string | null;
  subtitleEn?: string | null;
  category: string;
  partner?: string | null;
  description: string;
  descriptionEn?: string | null;
  specs: string[];
  status: string;
  image?: string | null;
  year: number;
  leadAuthor: string;
  teamMembers: string[];
  tags: string[];
  featured: boolean;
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
    title?: string;
    problem?: string;
    solution?: string;
  } | null;
  contentEn?: any;
  socialLinks?: any;
  partnerLogos?: string[];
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

export default function ProjectDetailPage() {
  const { slug } = useParams() as { slug: string };
  const router = useRouter();
  const { t, language } = useLanguage();
  const isId = language !== "en";

  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<ProjectDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "problemSolution" | "benefits">("overview");

  useEffect(() => {
    let isMounted = true;
    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/projects/${slug}`);
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setProject(data.data);

          // Fetch all projects for related recommendations
          const allRes = await fetch(`/api/projects`);
          const allData = await allRes.json();
          if (allData.success && Array.isArray(allData.data)) {
            setRelatedProjects(
              allData.data.filter((p: ProjectDetail) => p.slug !== slug && p.id !== slug).slice(0, 3)
            );
          }
        } else if (isMounted) {
          setProject(null);
        }
      } catch (err) {
        console.error("Fetch Project Detail Error:", err);
        if (isMounted) setProject(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (slug) {
      fetchProject();
    }
    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleCopyLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 pb-24 flex items-center justify-center bg-[#FFFFFF] dark:bg-[#000000]">
        <LoadingTemplate
          title={isId ? "Memuat Lembar Dokumen Proyek..." : "Loading Project Document Sheet..."}
          subtitle={isId ? "Mengambil data langsung dari STAS RG Projects platform" : "Fetching live data from STAS RG Projects platform"}
        />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen pt-32 pb-24 bg-[#FFFFFF] dark:bg-[#000000] flex flex-col items-center justify-center">
        <div className="max-w-md w-full px-4 text-center">
          <EmptyState
            title={isId ? "Proyek Tidak Ditemukan" : "Project Not Found"}
            message={
              isId
                ? "Dokumen proyek yang Anda cari tidak tersedia atau telah diperbarui di platform STAS Projects."
                : "The project document you are looking for is unavailable or has been modified on the STAS Projects platform."
            }
          />
          <div className="mt-6 flex justify-center gap-3">
            <Link
              href="/projects"
              className="btn-card-primary"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
              <span>{isId ? "Kembali ke Katalog Proyek" : "Back to Projects Catalog"}</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const projectImg =
    project.image ||
    "/assets/images/event/18082025.png";

  const benefitsList = Array.isArray(project.benefits)
    ? project.benefits.map((b) => (typeof b === "string" ? { title: "", content: cleanText(b) } : { title: cleanText(b.title), content: cleanText(b.content) }))
    : [];

  return (
    <div className="min-h-screen pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] text-slate-900 dark:text-white transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb Navigation */}
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500 dark:text-slate-400 mb-8">
          <Link href="/" className="hover:text-[#0AB600] transition-colors">
            {isId ? "Beranda" : "Home"}
          </Link>
          <span>/</span>
          <Link href="/projects" className="hover:text-[#0AB600] transition-colors">
            {isId ? "Proyek STAS-RG" : "STAS-RG Projects"}
          </Link>
          <span>/</span>
          <span className="text-slate-900 dark:text-slate-200 font-semibold truncate max-w-xs sm:max-w-md">
            {cleanText(project.title)}
          </span>
        </div>

        {/* Hero Card Container */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[44px] md:rounded-tr-[72px] md:rounded-bl-[72px] p-6 sm:p-10 lg:p-12 border border-slate-800 overflow-hidden mb-10 shadow-xl"
        >
          {/* Decorative Circles */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-72 h-72 rounded-full border border-dashed border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-6 right-6 w-48 h-48 rounded-full border border-white/10 pointer-events-none" />

          <div className="relative z-10">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider">
                <FontAwesomeIcon icon={faFolderOpen} className="w-3 h-3" />
                <span>{cleanText(project.category)}</span>
              </span>
            </div>

            {project.subtitle && (
              <p className="text-sm font-bold text-[#0AB600] uppercase tracking-wider mb-2">
                {cleanText(project.subtitle)}
              </p>
            )}

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {cleanText(project.title)}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-3xl font-normal whitespace-pre-line">
              {cleanText(project.description)}
            </p>

            {/* Quick Metadata Bar & Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-800">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-400">
                {project.partner && (
                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600]" />
                    <span>{isId ? "Mitra:" : "Partner:"} <strong className="text-slate-200">{cleanText(project.partner)}</strong></span>
                  </div>
                )}
                {project.leadAuthor && (
                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faUserTie} className="text-[#0AB600]" />
                    <span>{isId ? "Ketua / Tim:" : "Lead:"} <strong className="text-slate-200">{cleanText(project.leadAuthor)}</strong></span>
                  </div>
                )}
                {project.year && (
                  <div className="flex items-center gap-1.5">
                    <FontAwesomeIcon icon={faCalendarCheck} className="text-[#0AB600]" />
                    <span>{project.year}</span>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {project.showcaseUrl && (
                  <a
                    href={project.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full font-bold text-xs bg-[#0AB600] hover:bg-[#166000] text-white transition-all shadow-xs"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5" />
                    <span>{isId ? "Buka Showcase Platform" : "Open Platform Showcase"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                )}

                <button
                  type="button"
                  onClick={handleCopyLink}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 text-slate-200 text-xs font-semibold border border-slate-700 transition-colors cursor-pointer"
                >
                  <FontAwesomeIcon icon={copiedLink ? faCheck : faShareNodes} className={copiedLink ? "text-[#0AB600]" : ""} />
                  <span>{copiedLink ? (isId ? "Tersalin!" : "Copied!") : (isId ? "Bagi Link" : "Share")}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Main Content Layout: Left Details, Right Factsheet Sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Left Column (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Project Image & Flyer Container */}
            <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] overflow-hidden border border-slate-200 dark:border-slate-800 p-4 sm:p-6 shadow-xs">
              <div className="relative w-full h-80 sm:h-[420px] rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                <Image
                  src={projectImg}
                  alt={cleanText(project.title)}
                  fill
                  unoptimized
                  className="object-contain"
                />
              </div>

              {project.showcaseUrl && (
                <div className="mt-4 flex items-center justify-between px-2 text-xs text-slate-500">
                  <span>{isId ? "Dokumen diverifikasi oleh STAS RG Projects Platform" : "Document verified by STAS RG Projects Platform"}</span>
                  <a
                    href={project.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#0AB600] font-bold hover:underline inline-flex items-center gap-1"
                  >
                    <span>{isId ? "Buka Halaman Utuh" : "Open Full Page"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>

            {/* Problem & Solution Callout Card */}
            {project.problemSolution && (project.problemSolution.problem || project.problemSolution.solution) && (
              <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
                  <FontAwesomeIcon icon={faLightbulb} className="text-[#0AB600]" />
                  <span>{t.projectsPage?.problemSolutionTitle || (isId ? "Permasalahan & Solusi Rekayasa" : "Problem Statement & Engineering Solution")}</span>
                </h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Problem */}
                  {project.problemSolution.problem && (
                    <div className="p-5 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-slate-800 dark:text-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400 uppercase tracking-wider mb-2">
                        <FontAwesomeIcon icon={faCircleExclamation} />
                        <span>{t.projectsPage?.problemLabel || (isId ? "Tantangan Masalah" : "Challenge / Problem")}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line">
                        {cleanText(project.problemSolution.problem)}
                      </p>
                    </div>
                  )}

                  {/* Solution */}
                  {project.problemSolution.solution && (
                    <div className="p-5 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/25 text-slate-800 dark:text-slate-200">
                      <div className="flex items-center gap-2 text-xs font-bold text-[#0AB600] uppercase tracking-wider mb-2">
                        <FontAwesomeIcon icon={faCircleCheck} />
                        <span>{t.projectsPage?.solutionLabel || (isId ? "Solusi STAS-RG" : "STAS-RG Solution")}</span>
                      </div>
                      <p className="text-xs sm:text-sm leading-relaxed font-normal whitespace-pre-line">
                        {cleanText(project.problemSolution.solution)}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Technical Specifications */}
            {project.specs && project.specs.length > 0 && (
              <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                  <span>{t.projectsPage?.techSpecsTitle || (isId ? "Spesifikasi & Fitur Teknis" : "Technical Specifications & Features")}</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {project.specs.map((spec, sIdx) => (
                    <div
                      key={sIdx}
                      className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3"
                    >
                      <FontAwesomeIcon icon={faCircleCheck} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-snug">
                        {cleanText(spec)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Key Benefits */}
            {benefitsList.length > 0 && (
              <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xs">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                  <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                  <span>{t.projectsPage?.benefitsTitle || (isId ? "Keunggulan & Manfaat Utama" : "Key Advantages & Benefits")}</span>
                </h3>
                <div className="space-y-3">
                  {benefitsList.map((benefit, bIdx) => (
                    <div
                      key={bIdx}
                      className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-start gap-3"
                    >
                      <FontAwesomeIcon icon={faCheck} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                      <div>
                        {benefit.title && (
                          <h4 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white mb-1">
                            {cleanText(benefit.title)}
                          </h4>
                        )}
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 font-normal leading-relaxed whitespace-pre-line">
                          {cleanText(benefit.content)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Factsheet & Actions (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Factsheet Card */}
            <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[32px] p-6 border border-slate-200 dark:border-slate-800 shadow-xs">
              <h3 className="text-sm font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                <FontAwesomeIcon icon={faFileLines} className="text-[#0AB600]" />
                <span>{isId ? "Lembar Spesifikasi" : "Factsheet & Meta"}</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">{isId ? "Format Dokumen" : "Doc Format"}</span>
                  <span className="font-bold text-slate-800 dark:text-slate-200">
                    {project.docFormat === "a4_flyer" ? "A4 Flyer" : (project.docFormat || "Standard")}
                  </span>
                </div>

                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">{isId ? "Bidang Riset" : "Field"}</span>
                  <span className="font-bold text-[#0AB600]">{cleanText(project.category)}</span>
                </div>

                {project.partner && (
                  <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">{isId ? "Mitra Utama" : "Partner"}</span>
                    <span className="font-bold text-slate-800 dark:text-slate-200 text-right">{cleanText(project.partner)}</span>
                  </div>
                )}

                {project.patentNumber && (
                  <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">{isId ? "Nomor Paten" : "Patent ID"}</span>
                    <span className="font-mono font-semibold text-[#0AB600] text-right">{project.patentNumber}</span>
                  </div>
                )}

                {project.publicationDoi && (
                  <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                    <span className="text-slate-500">DOI</span>
                    <span className="font-mono text-slate-700 dark:text-slate-300 text-right truncate max-w-[160px]">{project.publicationDoi}</span>
                  </div>
                )}

                <div className="flex items-center justify-between py-2 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-500">{isId ? "Status Integrasi" : "Sync Status"}</span>
                  <span className="inline-flex items-center gap-1.5 text-[#0AB600] font-bold">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-3 h-3" />
                    <span>Live Synced</span>
                  </span>
                </div>
              </div>

              {/* QR Tracking Code */}
              {project.qrCodeUrl && (
                <div className="mt-6 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
                  <p className="text-[11px] font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wider mb-3 flex items-center justify-center gap-1.5">
                    <FontAwesomeIcon icon={faQrcode} className="text-[#0AB600]" />
                    <span>{t.projectsPage?.qrScanTitle || (isId ? "Pindai Dokumen" : "Scan Document")}</span>
                  </p>
                  <div className="w-36 h-36 mx-auto bg-white p-2 rounded-2xl border border-slate-200 dark:border-slate-700 relative overflow-hidden shadow-xs">
                    <Image
                      src={project.qrCodeUrl}
                      alt="QR Code Verification"
                      fill
                      unoptimized
                      className="object-contain"
                    />
                  </div>
                  <p className="text-[10px] text-slate-500 mt-2">
                    {t.projectsPage?.qrScanDesc || (isId ? "Buka lembar spesifikasi resmi langsung di ponsel." : "Open official spec sheet on your mobile device.")}
                  </p>
                </div>
              )}
            </div>

            {/* Quick Consultation Card with profile_cs.png */}
            <div className="bg-[#0AB600] rounded-3xl md:rounded-[32px] p-6 text-white text-center shadow-lg relative overflow-hidden">
              <div className="w-16 h-16 mx-auto mb-3.5">
                <Image
                  src="/assets/images/icon/profile_cs.png"
                  alt="STAS Consultation"
                  width={72}
                  height={72}
                  className="w-full h-full object-contain mx-auto"
                />
              </div>
              <h4 className="text-base font-bold mb-2">
                {isId ? "Tertarik dengan Proyek Ini?" : "Interested in this Project?"}
              </h4>
              <p className="text-xs text-white/90 leading-relaxed mb-5 font-normal">
                {isId
                  ? "Diskusikan lisensi paten, transfer teknologi, atau implementasi kustom dengan tim CoE STAS-RG."
                  : "Discuss patent licensing, technology transfer, or custom implementation with CoE STAS-RG."}
              </p>
              <Link
                href="/contact"
                className="btn-soft-light-pill inline-flex items-center justify-center gap-2 w-full py-2.5 text-xs font-bold shadow-xs"
              >
                <span>{isId ? "Hubungi Tim Proyek" : "Contact Project Team"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 text-[#0AB600]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Related Projects Section */}
        {relatedProjects.length > 0 && (
          <div className="pt-10 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
                  {isId ? "Proyek Terkait Lainnya" : "Other Related Projects"}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 mt-1">
                  {isId ? "Eksplorasi prototipe sains terapan lainnya di repositori STAS-RG." : "Explore other applied science prototypes in the STAS-RG repository."}
                </p>
              </div>
              <Link
                href="/projects"
                className="text-xs font-bold text-[#0AB600] hover:underline inline-flex items-center gap-1.5"
              >
                <span>{isId ? "Lihat Semua" : "View All"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel, rIdx) => (
                <div
                  key={rel.slug || rIdx}
                  className="bg-white dark:bg-[#000000] rounded-2xl md:rounded-3xl p-5 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-bold text-[#0AB600] uppercase tracking-wider">
                      {rel.category}
                    </span>
                    <Link href={`/projects/${rel.slug}`}>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white hover:text-[#0AB600] transition-colors mt-1 mb-2 line-clamp-2">
                        {rel.title}
                      </h4>
                    </Link>
                    <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 mb-4 font-normal">
                      {rel.description}
                    </p>
                  </div>
                  <Link
                    href={`/projects/${rel.slug}`}
                    className="text-xs font-bold text-[#0AB600] hover:underline inline-flex items-center gap-1 mt-2"
                  >
                    <span>{isId ? "Detail" : "Details"}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
