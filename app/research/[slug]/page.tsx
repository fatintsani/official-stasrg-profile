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
  faUsers,
  faTag,
  faHandshake,
  faFileLines,
  faRobot,
  faShareNodes,
  faCheck,
  faAward,
  faShieldHalved,
  faFlask,
  faBookOpen,
  faArrowUpRightFromSquare,
  faQuoteRight,
  faGraduationCap,
  faGlobe,
  faQrcode,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";
import Tooltip from "@/components/ui/Tooltip";

interface TeamMemberSummary {
  id: string;
  name: string;
  title: string;
  role: string;
  category: string;
  bio?: string | null;
  photo?: string | null;
  email?: string | null;
  scholarUrl?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
}

interface TeamMemberDetailItem {
  rawName: string;
  member: TeamMemberSummary | null;
}

interface RelatedPublication {
  id: string;
  title: string;
  authors: string;
  year: number;
  type: string;
  venue: string;
  doi?: string | null;
  link?: string | null;
  citations: number;
  abstract?: string | null;
  indexing?: string | null;
  affiliation?: string | null;
}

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
  link?: string | null;
  standards?: string | null;
  impact?: string | null;
  trl?: string | null;
  facility?: string | null;
  partnershipStatus?: string | null;
  createdAt: string;
  updatedAt: string;
  isExternalStasProject?: boolean;
  sourcePlatform?: string;
  showcaseUrl?: string;
  docFormat?: string;
  layoutPreset?: string;
  patentNumber?: string | null;
  publicationDoi?: string | null;
  qrCodeUrl?: string | null;
  qrTrackingUrl?: string | null;
  benefits?: { title?: string; content: string } | string[] | null;
  problemSolution?: { title?: string; problem: string; solution: string } | string[] | null;
  contentEn?: any;
  socialLinks?: any;
  partnerLogos?: string[];
  leadAuthorMember?: TeamMemberSummary | null;
  teamMemberDetails?: TeamMemberDetailItem[];
  explicitMembers?: TeamMemberSummary[];
  relatedPublications?: RelatedPublication[];
}

const fallbackImages: Record<string, string> = {
  "smart-mannequin": "/assets/icon_old/manekin.png",
  "weapon-rack": "/assets/icon_old/weapon-rack.webp",
  "intellimice": "/assets/icon_old/intellimice.webp",
  "coastal-radar-cband": "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&auto=format&fit=crop&q=80",
  "crowd-surveillance-node": "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
  "smart-tactical-vest": "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?w=800&auto=format&fit=crop&q=80",
  "intercropping-drone-telemetry": "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?w=800&auto=format&fit=crop&q=80",
  "edge-fleet-telematics": "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&auto=format&fit=crop&q=80",
};

export default function ResearchDetailPage() {
  const { slug } = useParams() as { slug: string };
  const router = useRouter();
  const { language } = useLanguage();
  const isId = language !== "en";

  const [project, setProject] = useState<ProjectDetail | null>(null);
  const [relatedProjects, setRelatedProjects] = useState<ProjectDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [activeTab, setActiveTab] = useState<"overview" | "specs" | "publications" | "impact">("overview");

  useEffect(() => {
    let isMounted = true;
    const fetchProject = async () => {
      try {
        const res = await fetch(`/api/research/${slug}`);
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setProject(data.data);

          // Fetch all projects for related recommendations
          const allRes = await fetch(`/api/research`);
          const allData = await allRes.json();
          if (allData.success && allData.data) {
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

  const handleShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center pt-32 pb-24 bg-white dark:bg-[#000000]">
        <LoadingTemplate
          title={isId ? "Memuat Detail Proyek Riset..." : "Loading Research Project Details..."}
          subtitle={isId ? "Mengambil data tim peneliti, publikasi terindeks, dan spesifikasi teknologi" : "Fetching research team, indexed papers, and technical specs"}
        />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="w-full pt-32 pb-24 max-w-5xl mx-auto px-4 sm:px-6">
        <EmptyState
          title={isId ? "Proyek Riset Tidak Ditemukan" : "Research Project Not Found"}
          message={
            isId
              ? "Proyek riset yang Anda tuju tidak ditemukan atau telah dipindahkan."
              : "The requested research project could not be found or has been moved."
          }
        />
        <div className="text-center mt-6">
          <Link
            href="/research"
            className="btn-soft-primary px-6 py-3 text-xs"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
            <span>{isId ? "Kembali ke Katalog Riset" : "Back to Research Catalog"}</span>
          </Link>
        </div>
      </div>
    );
  }

  const projectImage = project.image || fallbackImages[project.slug] || "/assets/images/event/18082025.png";
  const publicationsCount = project.relatedPublications?.length || 0;

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Beranda" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/research" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Riset Terapan" : "Applied Research"}
            </Link>
            <span>/</span>
            <span className="text-[#0AB600] font-bold truncate max-w-xs sm:max-w-md">
              {project.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Tooltip
              content={isId ? "Salin tautan proyek riset ini ke clipboard" : "Copy research project URL"}
              shortcut="Ctrl+C"
              position="bottom"
              variant="brand"
            >
              <button
                type="button"
                onClick={handleShareLink}
                className="btn-card-outline cursor-pointer"
              >
                <FontAwesomeIcon icon={copiedLink ? faCheck : faShareNodes} className="w-3 h-3 text-[#0AB600]" />
                <span>{copiedLink ? (isId ? "Tersalin!" : "Copied!") : (isId ? "Bagikan" : "Share")}</span>
              </button>
            </Tooltip>

            <Tooltip
              content={isId ? "Kembali ke katalog seluruh riset terapan CoE STAS-RG" : "Back to research catalog"}
              position="bottom"
              variant="minimal"
            >
              <Link
                href="/research"
                className="btn-card-outline"
              >
                <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
                <span>{isId ? "Kembali" : "Back"}</span>
              </Link>
            </Tooltip>
          </div>
        </div>

        {/* Hero Banner Section */}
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
            
            {/* Left: Text Metadata */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5 mb-2">
                <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-extrabold uppercase tracking-wider">
                  <FontAwesomeIcon icon={faFlask} className="w-3 h-3" />
                  <span>{project.category}</span>
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
                  <FontAwesomeIcon icon={faCalendarCheck} className="text-[#0AB600]" />
                  <span>{project.year}</span>
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
                {project.title}
              </h1>

              {project.subtitle && (
                <p className="text-sm sm:text-base font-semibold text-[#0AB600]">
                  {project.subtitle}
                </p>
              )}

              {project.titleEn && project.titleEn !== project.title && (
                <p className="text-sm font-medium text-slate-400 italic">
                  {project.titleEn}
                </p>
              )}

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed font-normal pt-1">
                {project.description}
              </p>

              {/* Partner & Lead Author Badges */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center gap-4 text-xs">
                <Tooltip
                  title={isId ? "Kemitraan Strategis Industri" : "Strategic Industry Partner"}
                  content={isId ? `Proyek ini dikembangkan bersama ${project.partner || "mitra strategis"} guna hilirisasi alutsista & teknologi nasional.` : `Developed with ${project.partner || "strategic partners"} for national tech downstreaming.`}
                  variant="brand"
                  position="top"
                >
                  <div className="flex items-center gap-2.5 p-2 rounded-2xl bg-white/5 border border-white/10 cursor-help">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/20 border border-[#0AB600]/40 flex items-center justify-center text-[#0AB600] shrink-0">
                      <FontAwesomeIcon icon={faBuilding} className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Mitra Industri / Lab" : "Industry Partner / Lab"}</p>
                      <p className="font-bold text-white text-xs">{project.partner || "Center of Excellence STAS-RG"}</p>
                    </div>
                  </div>
                </Tooltip>

                {/* Integrated Lead Author Card */}
                {project.leadAuthorMember ? (
                  <Tooltip
                    title={isId ? "Profil Peneliti Terverifikasi" : "Verified Researcher Profile"}
                    badge="CoE STAS-RG"
                    content={isId ? "Klik untuk melihat rekam jejak riset, kepakaran, dan publikasi ilmiah di profil beliau." : "Click to view scholarly publications, research grants, and profile details."}
                    variant="brand"
                    position="top"
                  >
                    <Link
                      href={`/team/${project.leadAuthorMember.id}`}
                      className="group/lead flex items-center gap-3 p-2 pr-3.5 rounded-2xl bg-white/10 hover:bg-[#0AB600]/20 border border-[#0AB600]/40 hover:border-[#0AB600] transition-all backdrop-blur-xs shadow-xs hover:shadow-md cursor-pointer"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#0AB600]/30 border border-[#0AB600]/60 flex items-center justify-center overflow-hidden shrink-0">
                        {project.leadAuthorMember.photo ? (
                          <img
                            src={project.leadAuthorMember.photo}
                            alt={project.leadAuthorMember.name}
                            className="w-full h-full object-cover group-hover/lead:scale-110 transition-transform duration-300"
                          />
                        ) : (
                          <span className="font-bold text-white text-xs">{project.leadAuthor.charAt(0)}</span>
                        )}
                      </div>
                      <div>
                        <p className="text-[10px] text-slate-300 uppercase font-bold tracking-wider">
                          {isId ? "Ketua Peneliti" : "Principal Investigator"}
                        </p>
                        <p className="font-bold text-white text-xs group-hover/lead:text-[#0AB600] transition-colors flex items-center gap-1.5 mt-0.5">
                          <span>{project.leadAuthor}</span>
                          <FontAwesomeIcon
                            icon={faArrowUpRightFromSquare}
                            className="w-2.5 h-2.5 text-[#0AB600] group-hover/lead:translate-x-0.5 group-hover/lead:-translate-y-0.5 transition-transform"
                          />
                        </p>
                      </div>
                    </Link>
                  </Tooltip>
                ) : (
                  <div className="flex items-center gap-2.5 p-2 rounded-2xl bg-white/5 border border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/20 border border-[#0AB600]/40 flex items-center justify-center text-[#0AB600] shrink-0">
                      <FontAwesomeIcon icon={faUserTie} className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Ketua Peneliti" : "Principal Investigator"}</p>
                      <p className="font-bold text-white text-xs">{project.leadAuthor}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 flex flex-wrap items-center gap-3">
                {project.showcaseUrl && (
                  <a
                    href={project.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-soft-light-pill inline-flex items-center gap-2 px-6 py-3 text-xs sm:text-sm shadow-md"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="w-4 h-4 text-[#0AB600]" />
                    <span>{isId ? "Buka Flyer & Showcase Interaktif" : "Open Interactive Flyer Showcase"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                )}

                <Link
                  href="/contact"
                  className="btn-soft-primary-2xl px-5 py-3 text-xs sm:text-sm"
                >
                  <FontAwesomeIcon icon={faHandshake} className="w-4 h-4" />
                  <span>{isId ? "Hubungi Kami" : "Contact Us"}</span>
                </Link>
              </div>
            </div>

            {/* Right: Big Showcase Prototype Frame */}
            <div className="lg:col-span-5 flex justify-center">
              <div className="relative w-full max-w-sm sm:max-w-md aspect-4/3 rounded-3xl overflow-hidden bg-slate-800/80 border border-slate-700/80 p-6 flex items-center justify-center group">
                <img
                  src={projectImage}
                  alt={project.title}
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
                <Tooltip
                  title={isId ? "Kesiapan Teknologi (TRL)" : "Technology Readiness Level"}
                  badge={project.trl?.split(" ")[0] || "TRL"}
                  content={isId ? "Tingkat kesiapan teknologi inovasi ini teruji di fasilitas laboratorium dan lingkungan industri operasional." : "Maturity level tested in lab facilities and operational environments."}
                  variant="brand"
                  position="left"
                >
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-slate-900/90 text-white text-[10px] font-mono border border-slate-700 flex items-center gap-1.5 cursor-help">
                    <span className="w-2 h-2 rounded-full bg-[#0AB600]" />
                    <span>{project.trl || "TRL LEVEL 7-8"}</span>
                  </div>
                </Tooltip>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 2-Column Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Main 8-Columns Section */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Interactive Tab Headers */}
            <div className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "overview"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
                <span>{isId ? "Ikhtisar & Tim" : "Overview & Team"}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("specs")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "specs"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faMicrochip} className="w-3.5 h-3.5" />
                <span>{isId ? "Spesifikasi Teknis" : "Specs & Architecture"}</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("publications")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "publications"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faBookOpen} className="w-3.5 h-3.5" />
                <span>{isId ? "Publikasi Terkait" : "Publications"}</span>
                {publicationsCount > 0 && (
                  <span
                    className={`ml-1 px-1.5 py-0.2 rounded-full text-[10px] font-extrabold ${
                      activeTab === "publications"
                        ? "bg-white text-[#0AB600]"
                        : "bg-[#0AB600]/15 text-[#0AB600]"
                    }`}
                  >
                    {publicationsCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("impact")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  activeTab === "impact"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faHandshake} className="w-3.5 h-3.5" />
                <span>{isId ? "Hilirisasi & Dampak" : "Industry Impact"}</span>
              </button>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === "overview" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <FontAwesomeIcon icon={faShieldHalved} className="text-[#0AB600]" />
                    <span>{isId ? "Latar Belakang & Urgensi Riset" : "Research Urgency & Background"}</span>
                  </h3>
                  {project.description?.includes("<") ? (
                    <div
                      className="rich-text-content text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                      dangerouslySetInnerHTML={{ __html: project.description }}
                    />
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                      {project.description}
                    </p>
                  )}
                </div>

                {/* Key Highlights Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                      <FontAwesomeIcon icon={faMicrochip} className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                      {isId ? "Teknologi Sensorik Mutakhir" : "Cutting-Edge Sensing"}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isId
                        ? "Mengintegrasikan instrumen sensor multi-aksial, telemetri real-time, dan standar industri pertahanan nasional."
                        : "Integrates multi-axial sensor instrumentation, real-time telemetry, and defense industry standards."}
                    </p>
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                      <FontAwesomeIcon icon={faAward} className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                      {isId ? "Karya Teruji & Terverifikasi" : "Field-Tested & Verified"}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isId
                        ? "Telah melalui serangkaian pengujian fasilitas militer dan laboratorium berstandar uji klinis."
                        : "Validated through comprehensive military testing facilities and clinical lab environments."}
                    </p>
                  </div>
                </div>

                {/* Problem & Solution Callout (If available from STAS Projects) */}
                {project.problemSolution && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                      <FontAwesomeIcon icon={faShieldHalved} className="text-[#0AB600]" />
                      <span>{isId ? "Tantangan & Solusi Inovasi" : "Problem & Innovation Solution"}</span>
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/20 text-xs text-slate-700 dark:text-slate-300">
                        <span className="font-extrabold text-red-600 dark:text-red-400 block mb-1 uppercase tracking-wider text-[10px]">
                          {isId ? "Tantangan Masalah (Problem)" : "Problem"}
                        </span>
                        {typeof project.problemSolution === "object" && !Array.isArray(project.problemSolution) ? (
                          <div
                            className="prose prose-xs dark:prose-invert max-w-none [&>p]:mb-0"
                            dangerouslySetInnerHTML={{ __html: project.problemSolution.problem }}
                          />
                        ) : (
                          <p>{String(project.problemSolution)}</p>
                        )}
                      </div>
                      <div className="p-4 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/30 text-xs text-slate-700 dark:text-slate-300">
                        <span className="font-extrabold text-[#0AB600] block mb-1 uppercase tracking-wider text-[10px]">
                          {isId ? "Solusi Rekayasa (Solution)" : "Engineering Solution"}
                        </span>
                        {typeof project.problemSolution === "object" && !Array.isArray(project.problemSolution) ? (
                          <div
                            className="prose prose-xs dark:prose-invert max-w-none [&>p]:mb-0"
                            dangerouslySetInnerHTML={{ __html: project.problemSolution.solution }}
                          />
                        ) : (
                          <p>{String(project.problemSolution)}</p>
                        )}
                      </div>
                    </div>
                  </div>
                )}

                {/* Benefits Section (If available from STAS Projects) */}
                {project.benefits && (
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                      <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                      <span>{isId ? "Keunggulan & Manfaat Strategis" : "Key Benefits & Advantages"}</span>
                    </h3>
                    {typeof project.benefits === "object" && !Array.isArray(project.benefits) && project.benefits.content ? (
                      <div
                        className="prose prose-xs dark:prose-invert max-w-none text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: project.benefits.content }}
                      />
                    ) : Array.isArray(project.benefits) ? (
                      <ul className="space-y-2">
                        {project.benefits.map((b, bIdx) => (
                          <li key={bIdx} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2 font-medium">
                            <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-[#0AB600] shrink-0 mt-0.5" />
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    ) : null}
                  </div>
                )}

                {/* Contributing Research Team & Integrated Members */}
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <div>
                      <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <FontAwesomeIcon icon={faUsers} className="text-[#0AB600]" />
                        <span>{isId ? "Tim Rekayasawan & Peneliti Terlibat" : "Contributing Research Engineers"}</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {isId
                          ? "Klik pada profil peneliti untuk melihat rekam jejak, kepakaran, dan publikasi ilmiah mereka di CoE STAS-RG."
                          : "Click any researcher profile to view their expertise, publications, and background at CoE STAS-RG."}
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {/* 1. Show Principal Investigator first */}
                    {project.leadAuthorMember ? (
                      <Link
                        href={`/team/${project.leadAuthorMember.id}`}
                        className="group/leadCard flex items-center justify-between p-3.5 rounded-2xl bg-[#0AB600]/5 hover:bg-[#0AB600]/10 border border-[#0AB600]/30 hover:border-[#0AB600] transition-all hover:shadow-md hover:-translate-y-0.5"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#0AB600] to-[#166000] text-white font-bold flex items-center justify-center shrink-0 text-xs overflow-hidden shadow-xs">
                            {project.leadAuthorMember.photo ? (
                              <img
                                src={project.leadAuthorMember.photo}
                                alt={project.leadAuthorMember.name}
                                className="w-full h-full object-cover group-hover/leadCard:scale-110 transition-transform duration-300"
                              />
                            ) : (
                              <span>{project.leadAuthor.charAt(0)}</span>
                            )}
                          </div>
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#0AB600] text-white">
                                {isId ? "Ketua Peneliti" : "Principal Investigator"}
                              </span>
                            </div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover/leadCard:text-[#0AB600] transition-colors mt-0.5">
                              {project.leadAuthor}
                            </p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {project.leadAuthorMember.title || project.leadAuthorMember.role}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 text-[11px] font-bold text-[#0AB600] shrink-0 ml-2 group-hover/leadCard:translate-x-0.5 transition-transform">
                          <span className="hidden sm:inline">{isId ? "Profil" : "Profile"}</span>
                          <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                        </div>
                      </Link>
                    ) : (
                      <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700">
                        <div className="w-11 h-11 rounded-2xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center shrink-0 text-xs">
                          {project.leadAuthor.charAt(0)}
                        </div>
                        <div className="min-w-0">
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-bold bg-[#0AB600]/10 text-[#0AB600]">
                            {isId ? "Ketua Peneliti" : "Principal Investigator"}
                          </span>
                          <p className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">{project.leadAuthor}</p>
                          <p className="text-[11px] text-slate-500 dark:text-slate-400">{isId ? "CoE STAS-RG Telkom University" : "CoE STAS-RG Telkom University"}</p>
                        </div>
                      </div>
                    )}

                    {/* 2. Show Team Members with Direct Profile Link */}
                    {project.teamMemberDetails && project.teamMemberDetails.length > 0 ? (
                      project.teamMemberDetails.map((item, mIdx) => {
                        if (item.member) {
                          return (
                            <Link
                              key={mIdx}
                              href={`/team/${item.member.id}`}
                              className="group/memCard flex items-center justify-between p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/70 border border-slate-200/80 dark:border-slate-700/80 hover:border-[#0AB600] hover:bg-white dark:hover:bg-slate-800 transition-all hover:shadow-md hover:-translate-y-0.5"
                            >
                              <div className="flex items-center gap-3 min-w-0">
                                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-900 text-white font-bold flex items-center justify-center shrink-0 text-xs overflow-hidden shadow-xs border border-slate-300 dark:border-slate-700">
                                  {item.member.photo ? (
                                    <img
                                      src={item.member.photo}
                                      alt={item.member.name}
                                      className="w-full h-full object-cover group-hover/memCard:scale-110 transition-transform duration-300"
                                    />
                                  ) : (
                                    <span>{item.member.name.charAt(0)}</span>
                                  )}
                                </div>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-1.5 flex-wrap">
                                    <span className="px-1.5 py-0.2 rounded text-[9px] font-semibold bg-[#0AB600]/10 text-[#0AB600]">
                                      {item.member.category || "Peneliti"}
                                    </span>
                                  </div>
                                  <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover/memCard:text-[#0AB600] transition-colors mt-0.5">
                                    {item.member.name}
                                  </p>
                                  <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                                    {item.member.title || item.member.role || (isId ? "Peneliti STAS-RG" : "STAS-RG Researcher")}
                                  </p>
                                </div>
                              </div>

                              <div className="flex items-center gap-1 text-[11px] font-bold text-[#0AB600] shrink-0 ml-2 group-hover/memCard:translate-x-0.5 transition-transform">
                                <span className="hidden sm:inline">{isId ? "Profil" : "Profile"}</span>
                                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                              </div>
                            </Link>
                          );
                        }

                        return (
                          <div
                            key={mIdx}
                            className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50/70 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60"
                          >
                            <div className="w-11 h-11 rounded-2xl bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold flex items-center justify-center shrink-0 text-xs">
                              {item.rawName.charAt(0)}
                            </div>
                            <div className="min-w-0">
                              <span className="px-1.5 py-0.2 rounded text-[9px] font-semibold bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300">
                                {isId ? "Anggota Tim" : "Team Member"}
                              </span>
                              <p className="text-xs font-bold text-slate-900 dark:text-white truncate mt-0.5">{item.rawName}</p>
                              <p className="text-[11px] text-slate-500 dark:text-slate-400">{isId ? "Tim Peneliti CoE STAS-RG" : "CoE STAS-RG Research Fellow"}</p>
                            </div>
                          </div>
                        );
                      })
                    ) : (
                      project.teamMembers && project.teamMembers.map((member, mIdx) => (
                        <div
                          key={mIdx}
                          className="flex items-center gap-3 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700"
                        >
                          <div className="w-11 h-11 rounded-2xl bg-[#0AB600] text-white font-bold flex items-center justify-center text-xs shrink-0">
                            {member.charAt(0)}
                          </div>
                          <div>
                            <p className="text-xs font-bold text-slate-900 dark:text-white">{member}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400">{isId ? "Tim Peneliti CoE STAS-RG" : "CoE STAS-RG Research Fellow"}</p>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Specifications */}
            {activeTab === "specs" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                    <span>{isId ? "Spesifikasi Teknis Lengkap" : "Complete Technical Specifications"}</span>
                  </h3>
                  
                  {project.specs && project.specs.length > 0 ? (
                    <div className="grid grid-cols-1 gap-3">
                      {project.specs.map((spec, sIdx) => (
                        <div
                          key={sIdx}
                          className="flex items-start gap-3 p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700"
                        >
                          <div className="w-6 h-6 rounded-full bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center shrink-0 mt-0.5">
                            <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
                          </div>
                          <div>
                            <p className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200 leading-snug">
                              {spec}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">
                      {isId ? "Spesifikasi teknis terperinci dapat dikonsultasikan via NARA AI atau menu Kerjasama." : "Detailed specs can be requested via NARA AI or Collaboration menu."}
                    </p>
                  )}
                </div>

                {/* Compliance Box */}
                <div className="bg-slate-50 dark:bg-slate-900/80 p-6 rounded-3xl border border-slate-200 dark:border-slate-800">
                  <h4 className="text-xs font-extrabold uppercase tracking-wider text-[#0AB600] mb-2">
                    {isId ? "Standar Pengujian & Keamanan" : "Testing Standards & Safety"}
                  </h4>
                  {project.standards ? (
                    project.standards.includes("<") ? (
                      <div
                        className="rich-text-content text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: project.standards }}
                      />
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed whitespace-pre-line">
                        {project.standards}
                      </p>
                    )
                  ) : (
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {isId
                        ? "Seluruh prototipe dirancang mengacu pada standar instrumen pertahanan militer (MIL-STD-810H), toleransi impak dinamis, dan ketahanan terhadap lingkungan ekstrim."
                        : "All prototypes comply with military instrumentation standards (MIL-STD-810H), dynamic impact resistance, and extreme environment durability."}
                    </p>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab 3: Related Publications (Integrated with /publications/[id]) */}
            {activeTab === "publications" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between gap-4 mb-6 pb-4 border-b border-slate-100 dark:border-slate-800">
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <FontAwesomeIcon icon={faBookOpen} className="text-[#0AB600]" />
                        <span>{isId ? "Publikasi Ilmiah & Luaran Riset" : "Scholarly Publications & Research Outputs"}</span>
                      </h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                        {isId
                          ? "Karya ilmiah terindeks Scopus/IEEE dan paten yang dihasilkan dari tim periset proyek ini."
                          : "Scopus/IEEE indexed publications and patents contributed by this project's research team."}
                      </p>
                    </div>
                    <Link
                      href="/publications"
                      className="btn-card-outline text-xs hidden sm:inline-flex items-center gap-1.5"
                    >
                      <span>{isId ? "Katalog Publikasi" : "Publications Directory"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                    </Link>
                  </div>

                  {project.relatedPublications && project.relatedPublications.length > 0 ? (
                    <div className="space-y-4">
                      {project.relatedPublications.map((pub) => (
                        <div
                          key={pub.id}
                          className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 hover:border-[#0AB600] transition-all flex flex-col justify-between group"
                        >
                          <div>
                            <div className="flex flex-wrap items-center gap-2 mb-2">
                              <span className="px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600] text-[10px] font-bold">
                                {pub.type}
                              </span>
                              <span className="px-2.5 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 text-[10px] font-bold">
                                {pub.venue}
                              </span>
                              <span className="text-[10px] font-semibold text-slate-400">
                                {pub.year}
                              </span>
                              {pub.citations > 0 && (
                                <span className="px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-600 dark:text-amber-400 text-[10px] font-bold">
                                  {pub.citations} Citations
                                </span>
                              )}
                            </div>

                            <Link
                              href={`/publications/${pub.id}`}
                              className="block text-sm sm:text-base font-bold text-slate-900 dark:text-white group-hover:text-[#0AB600] transition-colors leading-snug mb-2"
                            >
                              {pub.title}
                            </Link>

                            <p className="text-xs text-slate-600 dark:text-slate-300 mb-2">
                              <span className="font-semibold text-slate-400">{isId ? "Penulis: " : "Authors: "}</span>
                              {pub.authors}
                            </p>

                            {pub.abstract && (
                              <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed italic mb-3">
                                "{pub.abstract}"
                              </p>
                            )}
                          </div>

                          <div className="pt-3 border-t border-slate-200/80 dark:border-slate-700 flex flex-wrap items-center justify-between gap-3 text-xs">
                            <span className="text-[11px] text-slate-400">
                              {pub.indexing || "Scopus / IEEE Terindeks"}
                            </span>
                            
                            <div className="flex items-center gap-3 font-bold">
                              {pub.link && (
                                <a
                                  href={pub.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-slate-500 hover:text-slate-900 dark:hover:text-white inline-flex items-center gap-1 text-[11px]"
                                >
                                  <FontAwesomeIcon icon={faGlobe} className="w-3 h-3" />
                                  <span>DOI / URL</span>
                                </a>
                              )}
                              <Link
                                href={`/publications/${pub.id}`}
                                className="text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1.5"
                              >
                                <span>{isId ? "Detail Publikasi" : "View Paper Details"}</span>
                                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                              </Link>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-10">
                      <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-800 text-slate-400 flex items-center justify-center mx-auto mb-3">
                        <FontAwesomeIcon icon={faBookOpen} className="w-5 h-5" />
                      </div>
                      <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1">
                        {isId ? "Belum Ada Publikasi Langsung" : "No Direct Publications Linked Yet"}
                      </h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-4">
                        {isId
                          ? "Katalog publikasi ilmiah lengkap STAS-RG dapat diakses langsung melalui repositori publikasi."
                          : "The complete scholarly publication archive can be explored directly in the publications repository."}
                      </p>
                      <Link
                        href="/publications"
                        className="btn-soft-primary px-5 py-2.5 text-xs inline-flex items-center gap-2"
                      >
                        <FontAwesomeIcon icon={faBookOpen} />
                        <span>{isId ? "Buka Direktori Publikasi" : "Open Publications Directory"}</span>
                      </Link>
                    </div>
                  )}
                </div>
              </motion.div>
            )}

            {/* Tab 4: Impact */}
            {activeTab === "impact" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                    <FontAwesomeIcon icon={faHandshake} className="text-[#0AB600]" />
                    <span>{isId ? "Kemitraan Industri & Hilirisasi Produk" : "Industry Downstreaming"}</span>
                  </h3>
                  {project.impact ? (
                    project.impact.includes("<") ? (
                      <div
                        className="rich-text-content text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4"
                        dangerouslySetInnerHTML={{ __html: project.impact }}
                      />
                    ) : (
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4 whitespace-pre-line">
                        {project.impact}
                      </p>
                    )
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {isId
                        ? `Inovasi "${project.title}" dikembangkan bersama ${project.partner || "mitra strategis"} guna mewujudkan kemandirian teknologi terapan nasional dan memangkas ketergantungan impor alutsista/perangkat uji sensorik.`
                        : `The "${project.title}" innovation is developed with ${project.partner || "strategic partners"} to foster national applied technology independence and reduce foreign imports.`}
                    </p>
                  )}

                  <div className="p-4 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/30 text-[#0AB600] text-xs font-bold flex items-center justify-between">
                    <span>
                      {project.partnershipStatus || (isId ? "Status Kerjasama: Terbuka untuk Joint R&D & Lisensi" : "Partnership: Open for Joint R&D & Licensing")}
                    </span>
                    <Link href="/contact" className="underline hover:text-[#166000]">
                      {isId ? "Hubungi Tim" : "Contact Team"}
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tags Pill Container */}
            {project.tags && project.tags.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 pt-2">
                <span className="text-xs font-bold text-slate-400 dark:text-slate-500 mr-1 flex items-center gap-1">
                  <FontAwesomeIcon icon={faTag} className="w-3 h-3 text-[#0AB600]" />
                  <span>Tags:</span>
                </span>
                {project.tags.map((tag, tIdx) => (
                  <span
                    key={tIdx}
                    className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200 dark:border-slate-700"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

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
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Kategori Domain" : "Category"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{project.category}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Mitra Utama" : "Partner"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{project.partner || "Internal Telkom Univ"}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Ketua Peneliti" : "Lead Researcher"}</p>
                  {project.leadAuthorMember ? (
                    <Link
                      href={`/team/${project.leadAuthorMember.id}`}
                      className="inline-flex items-center gap-1.5 font-bold text-[#0AB600] hover:underline mt-0.5 group"
                    >
                      <span>{project.leadAuthor}</span>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5 group-hover:translate-x-0.5 transition-transform" />
                    </Link>
                  ) : (
                    <p className="font-bold text-slate-900 dark:text-white mt-0.5">{project.leadAuthor}</p>
                  )}
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Publikasi Terkait" : "Linked Publications"}</p>
                  <button
                    type="button"
                    onClick={() => setActiveTab("publications")}
                    className="inline-flex items-center gap-1.5 font-bold text-[#0AB600] hover:underline mt-0.5"
                  >
                    <span>{publicationsCount} {isId ? "Karya Terindeks" : "Indexed Papers"}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2 h-2" />
                  </button>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Tahun Inisiasi" : "Year"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{project.year}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Kesiapan Teknologi (TRL)" : "TRL Status"}</p>
                  <p className="font-bold text-[#0AB600] mt-0.5">{project.trl || "TRL Level 7 - 8 (Teruji Lapangan)"}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Fasilitas Pengujian" : "Lab Facility"}</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 mt-0.5">{project.facility || "Lab STAS-RG Lt. 2 / Anechoic Chamber"}</p>
                </div>

                {project.patentNumber && (
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Nomor Paten / HKI" : "Patent Number"}</p>
                    <p className="font-mono font-bold text-slate-900 dark:text-white mt-0.5">{project.patentNumber}</p>
                  </div>
                )}

                {project.publicationDoi && (
                  <div>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Publication DOI</p>
                    <a
                      href={`https://doi.org/${project.publicationDoi}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs font-bold text-[#0AB600] hover:underline flex items-center gap-1 mt-0.5"
                    >
                      <span>{project.publicationDoi}</span>
                      <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                    </a>
                  </div>
                )}

                {project.qrCodeUrl && (
                  <div className="pt-2 border-t border-slate-100 dark:border-slate-800">
                    <p className="text-[10px] text-slate-400 uppercase font-bold mb-1.5 flex items-center gap-1">
                      <FontAwesomeIcon icon={faQrcode} className="text-[#0AB600]" />
                      <span>{isId ? "QR Tracking Publikasi" : "QR Tracking Code"}</span>
                    </p>
                    <div className="p-2 bg-white rounded-xl border border-slate-200 inline-block">
                      <img src={project.qrCodeUrl} alt="QR Code" className="w-20 h-20 object-contain" />
                    </div>
                  </div>
                )}
              </div>

              {project.showcaseUrl && (
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={project.showcaseUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-slate-900 dark:bg-slate-800 hover:bg-slate-800 text-white text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-xs"
                  >
                    <FontAwesomeIcon icon={faGlobe} className="text-[#0AB600]" />
                    <span>{isId ? "Showcase Dokumen Flyer" : "Document Flyer Showcase"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}

              <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href="/contact"
                  className="btn-soft-primary-2xl w-full py-3 text-xs"
                >
                  <FontAwesomeIcon icon={faHandshake} />
                  <span>{isId ? "Hubungi Laboratorium" : "Contact Lab"}</span>
                </Link>
              </div>
            </div>

          </div>

        </div>

        {/* Related Projects Section */}
        {relatedProjects.length > 0 && (
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0AB600]">
                  {isId ? "EKSPLORASI LANJUTAN" : "FURTHER EXPLORATION"}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                  {isId ? "Proyek Riset Terapan Lainnya" : "Other Applied Research Projects"}
                </h3>
              </div>
              <Link
                href="/research"
                className="text-xs font-bold text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1"
              >
                <span>{isId ? "Lihat Semua" : "View All"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((rel, rIdx) => {
                const relImg = rel.image || fallbackImages[rel.slug] || "/assets/images/event/18082025.png";
                return (
                  <Link
                    key={rIdx}
                    href={`/research/${rel.slug || rel.id}`}
                    className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="h-48 w-full bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                        <img
                          src={relImg}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-3 left-3 px-3 py-1 rounded-full bg-white/95 dark:bg-slate-900/95 text-[#0AB600] text-[10px] font-bold border border-slate-200 dark:border-slate-700 shadow-xs">
                          {rel.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">
                          {rel.partner || "Telkom University"}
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
                      <span>{isId ? "Pelajari Inovasi" : "Learn More"}</span>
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
