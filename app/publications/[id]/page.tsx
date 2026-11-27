"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faAward,
  faBookOpen,
  faCalendarCheck,
  faCircleCheck,
  faCopy,
  faCheck,
  faFileLines,
  faFlask,
  faHandshake,
  faLink,
  faQuoteRight,
  faRobot,
  faShareNodes,
  faSpinner,
  faUserTie,
  faUsers,
  faArrowUpRightFromSquare,
  faBuildingColumns,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface PublicationDetail {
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
  contribution?: string | null;
  validation?: string | null;
  impact?: string | null;
  affiliation?: string | null;
  createdAt: string;
  updatedAt: string;
}

export default function PublicationDetailPage() {
  const { id } = useParams() as { id: string };
  const { language } = useLanguage();
  const isId = language !== "en";

  const [pub, setPub] = useState<PublicationDetail | null>(null);
  const [relatedPubs, setRelatedPubs] = useState<PublicationDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedDoi, setCopiedDoi] = useState(false);
  const [copiedCitationFormat, setCopiedCitationFormat] = useState<string | null>(null);
  const [citationFormat, setCitationFormat] = useState<"apa" | "ieee" | "bibtex">("ieee");
  const [activeTab, setActiveTab] = useState<"abstract" | "citation" | "impact">("abstract");

  useEffect(() => {
    let isMounted = true;
    const fetchPub = async () => {
      try {
        const res = await fetch(`/api/publications/${id}`);
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data) {
          setPub(data.data);

          // Fetch related publications
          const allRes = await fetch(`/api/publications`);
          const allData = await allRes.json();
          if (allData.success && allData.data) {
            setRelatedPubs(
              allData.data
                .filter((p: PublicationDetail) => p.id !== id)
                .slice(0, 3)
            );
          }
        } else if (isMounted) {
          setPub(null);
        }
      } catch (err) {
        console.error("Fetch Publication Detail Error:", err);
        if (isMounted) setPub(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (id) {
      fetchPub();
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

  const handleCopyDoi = () => {
    if (typeof window !== "undefined" && pub?.doi) {
      navigator.clipboard.writeText(pub.doi);
      setCopiedDoi(true);
      setTimeout(() => setCopiedDoi(false), 2000);
    }
  };

  const getCitationString = (format: "apa" | "ieee" | "bibtex") => {
    if (!pub) return "";
    switch (format) {
      case "apa":
        return `${pub.authors} (${pub.year}). ${pub.title}. ${pub.venue}.${pub.doi ? ` https://doi.org/${pub.doi}` : ""}`;
      case "ieee":
        return `${pub.authors}, "${pub.title}," in ${pub.venue}, ${pub.year}.${pub.doi ? ` doi: ${pub.doi}` : ""}`;
      case "bibtex": {
        const firstAuthor = pub.authors.split(",")[0].trim().split(" ").pop() || "stas";
        const key = `${firstAuthor.toLowerCase()}${pub.year}`;
        return `@article{${key},\n  author = {${pub.authors}},\n  title = {${pub.title}},\n  journal = {${pub.venue}},\n  year = {${pub.year}},\n  doi = {${pub.doi || ""}}\n}`;
      }
      default:
        return "";
    }
  };

  const handleCopyCitation = (format: "apa" | "ieee" | "bibtex") => {
    const cit = getCitationString(format);
    if (typeof window !== "undefined" && cit) {
      navigator.clipboard.writeText(cit);
      setCopiedCitationFormat(format);
      setTimeout(() => setCopiedCitationFormat(null), 2000);
    }
  };

  const handleAskNara = () => {
    if (typeof window !== "undefined" && pub) {
      window.dispatchEvent(
        new CustomEvent("open-nara-chat", {
          detail: {
            prompt: isId
              ? `Halo NARA, tolong buatkan ringkasan kontribusi ilmiah, metodologi, dan temuan utama dari publikasi "${pub.title}"!`
              : `Hello NARA, please provide a summary of the scientific contributions, methodology, and key findings of "${pub.title}"!`,
            mode: "publication",
          },
        })
      );
    }
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center pt-32 pb-24 bg-white dark:bg-[#000000]">
        <LoadingTemplate
          title={isId ? "Memuat data publikasi ilmiah terindeks..." : "Loading indexed publication details..."}
          subtitle={isId ? "Sinkronisasi repositori dan sitasi" : "Syncing research repository and citations"}
        />
      </div>
    );
  }

  if (!pub) {
    return (
      <div className="w-full pt-32 pb-24 max-w-5xl mx-auto px-4 sm:px-6">
        <EmptyState
          title={isId ? "Publikasi Ilmiah Tidak Ditemukan" : "Publication Not Found"}
          message={
            isId
              ? "Publikasi ilmiah yang Anda cari tidak tersedia di repositori atau telah dipindahkan."
              : "The requested academic paper could not be found or has been moved."
          }
        />
        <div className="text-center mt-6">
          <Link
            href="/publications"
            className="btn-soft-primary px-6 py-3 text-xs"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
            <span>{isId ? "Kembali ke Repositori Publikasi" : "Back to Publications Repository"}</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Beranda" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/publications" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Publikasi Ilmiah" : "Publications"}
            </Link>
            <span>/</span>
            <span className="text-[#0AB600] font-bold truncate max-w-xs sm:max-w-md">
              {pub.title}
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
              href="/publications"
              className="btn-card-outline"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
              <span>{isId ? "Kembali" : "Back"}</span>
            </Link>
          </div>
        </div>

        {/* Hero Section Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] bg-[#000000] text-white p-8 sm:p-12 lg:p-14 border border-slate-800 overflow-hidden mb-12"
        >
          {/* Ambient Glows */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#0AB600]/15 rounded-full blur-3xl pointer-events-none -mr-20 -mt-20" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#0AB600]/10 rounded-full blur-3xl pointer-events-none -ml-20 -mb-20" />

          <div className="relative z-10 max-w-4xl space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-extrabold uppercase tracking-wider">
                <FontAwesomeIcon icon={faAward} className="w-3 h-3" />
                <span>{pub.type}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faCalendarCheck} className="text-[#0AB600]" />
                <span>{isId ? "Tahun" : "Year"} {pub.year}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-slate-900 border border-slate-700 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faQuoteRight} className="text-[#0AB600]" />
                <span>{pub.citations || 0} {isId ? "Sitasi Terdata" : "Citations"}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white leading-tight">
              {pub.title}
            </h1>

            {/* Authors */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-9 h-9 rounded-full bg-[#0AB600]/20 border border-[#0AB600]/40 text-[#0AB600] flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                  {isId ? "Penulis / Peneliti" : "Authors / Researchers"}
                </p>
                <p className="text-sm font-semibold text-slate-200">
                  {pub.authors}
                </p>
              </div>
            </div>

            {/* Venue / Journal Info */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 text-xs text-slate-300">
                <FontAwesomeIcon icon={faBuildingColumns} className="text-[#0AB600] w-3.5 h-3.5" />
                <span className="font-semibold">{pub.venue}</span>
              </div>
              {pub.doi && (
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-slate-400">DOI: {pub.doi}</span>
                  <button
                    type="button"
                    onClick={handleCopyDoi}
                    className="p-1 px-2 rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 text-[11px] font-mono inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <FontAwesomeIcon icon={copiedDoi ? faCheck : faCopy} className="w-2.5 h-2.5 text-[#0AB600]" />
                    <span>{copiedDoi ? (isId ? "Tersalin" : "Copied") : (isId ? "Salin DOI" : "Copy DOI")}</span>
                  </button>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              {pub.link && (
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-soft-primary px-6 py-3 text-xs"
                >
                  <span>{isId ? "Buka Naskah Lengkap (DOI/Publisher)" : "View Full Paper (Publisher)"}</span>
                  <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" />
                </a>
              )}
              <button
                type="button"
                onClick={handleAskNara}
                className="btn-soft-light-pill px-5 py-3 text-xs"
              >
                <FontAwesomeIcon icon={faRobot} />
                <span>{isId ? "Tanya NARA AI tentang Publikasi Ini" : "Ask NARA AI About This"}</span>
              </button>
            </div>
          </div>
        </motion.div>

        {/* 2-Column Content Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Main 8-Column Content */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Tab Controls */}
            <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit">
              <button
                type="button"
                onClick={() => setActiveTab("abstract")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "abstract"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isId ? "Abstrak & Ringkasan" : "Abstract & Summary"}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("citation")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "citation"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isId ? "Format Sitasi & BibTeX" : "Citation & BibTeX"}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("impact")}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  activeTab === "impact"
                    ? "bg-[#0AB600] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                {isId ? "Relevansi Riset & TRL" : "Research Linkage & TRL"}
              </button>
            </div>

            {/* Tab 1: Abstract */}
            {activeTab === "abstract" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faFileLines} className="text-[#0AB600]" />
                    <span>{isId ? "Abstrak Makalah Ilmiah" : "Academic Abstract"}</span>
                  </h3>
                  {pub.abstract?.includes("<") ? (
                    <div
                      className="rich-text-content text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify"
                      dangerouslySetInnerHTML={{ __html: pub.abstract }}
                    />
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed text-justify">
                      {pub.abstract || (isId ? "Abstrak publikasi tidak tersedia." : "Publication abstract is not available.")}
                    </p>
                  )}
                </div>

                {/* Key Research Takeaways */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                      <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                      {isId ? "Kontribusi Keilmuan Terapan" : "Applied Scientific Contribution"}
                    </h4>
                    {pub.contribution?.includes("<") ? (
                      <div
                        className="rich-text-content text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: pub.contribution }}
                      />
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pub.contribution || (isId
                          ? "Menghadirkan pembaruan metodologi instrumentasi sensor dan arsitektur pemrosesan data real-time."
                          : "Presents novel sensor instrumentation methodology and real-time processing architectures.")}
                      </p>
                    )}
                  </div>

                  <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3">
                      <FontAwesomeIcon icon={faAward} className="w-4 h-4" />
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-1.5">
                      {isId ? "Validasi Peer-Reviewed" : "Peer-Reviewed Validation"}
                    </h4>
                    {pub.validation?.includes("<") ? (
                      <div
                        className="rich-text-content text-xs text-slate-600 dark:text-slate-400 leading-relaxed"
                        dangerouslySetInnerHTML={{ __html: pub.validation }}
                      />
                    ) : (
                      <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                        {pub.validation || (isId
                          ? "Telah melalui tinjauan sejawat ketat oleh dewan editor terkemuka dan memenuhi standar integritas akademik."
                          : "Underwent rigorous peer-review and adheres to international academic integrity standards.")}
                      </p>
                    )}
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 2: Citation */}
            {activeTab === "citation" && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
                    <FontAwesomeIcon icon={faQuoteRight} className="text-[#0AB600]" />
                    <span>{isId ? "Kutip Publikasi Ini" : "Cite This Publication"}</span>
                  </h3>
                  
                  {/* Format Selector */}
                  <div className="flex items-center gap-2 mb-4">
                    {(["ieee", "apa", "bibtex"] as const).map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => setCitationFormat(fmt)}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase transition-all cursor-pointer ${
                          citationFormat === fmt
                            ? "bg-[#0AB600] text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300"
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>

                  <div className="relative p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 font-mono text-xs text-slate-800 dark:text-slate-200 leading-relaxed whitespace-pre-wrap">
                    {getCitationString(citationFormat)}
                  </div>

                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopyCitation(citationFormat)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all cursor-pointer active:scale-95"
                    >
                      <FontAwesomeIcon icon={copiedCitationFormat === citationFormat ? faCheck : faCopy} />
                      <span>
                        {copiedCitationFormat === citationFormat
                          ? (isId ? "Sitasi Tersalin!" : "Citation Copied!")
                          : (isId ? `Salin Format ${citationFormat.toUpperCase()}` : `Copy ${citationFormat.toUpperCase()}`)}
                      </span>
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Tab 3: Impact */}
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
                    <span>{isId ? "Hubungan dengan Hilirisasi Industri" : "Industry Downstreaming Linkage"}</span>
                  </h3>
                  {pub.impact?.includes("<") ? (
                    <div
                      className="rich-text-content text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4"
                      dangerouslySetInnerHTML={{ __html: pub.impact }}
                    />
                  ) : (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {pub.impact || (isId
                        ? `Publikasi ini merupakan luaran akademis strategis dari roadmap riset Center of Excellence STAS-RG yang mendasari prototipe terapan industri bersama mitra pertahanan dan korporasi nasional.`
                        : `This publication serves as a strategic scholarly output of the CoE STAS-RG research roadmap supporting applied industry prototypes with defense partners.`)}
                    </p>
                  )}
                  <div className="p-4 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/30 text-[#0AB600] text-xs font-bold flex items-center justify-between">
                    <span>{isId ? "Keterkaitan Riset: Terbuka untuk Kerjasama Joint Paper & Sitasi" : "Open for Joint Academic Papers & Collaborative Studies"}</span>
                    <Link href="/contact" className="underline hover:text-[#166000]">
                      {isId ? "Hubungi Peneliti" : "Contact Researchers"}
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}

          </div>

          {/* Sidebar 4-Column Factsheet */}
          <div className="lg:col-span-4 space-y-6">
            
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <FontAwesomeIcon icon={faBookOpen} className="text-[#0AB600]" />
                <span>{isId ? "Factsheet Publikasi" : "Publication Factsheet"}</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Tipe Naskah" : "Document Type"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{pub.type}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Tahun Publikasi" : "Year"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">{pub.year}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Publisher / Journal" : "Publisher"}</p>
                  <p className="font-semibold text-slate-800 dark:text-slate-200 mt-0.5">{pub.venue}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Indeksasi & Reputasi" : "Indexing"}</p>
                  <p className="font-bold text-[#0AB600] mt-0.5">{pub.indexing || "Scopus / IEEE / SINTA Terakreditasi"}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Laboratorium Afiliasi" : "Affiliated Lab"}</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 mt-0.5">{pub.affiliation || "CoE STAS-RG Telkom University"}</p>
                </div>
              </div>

              {pub.link && (
                <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <a
                    href={pub.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <span>{isId ? "Akses Jurnal / Prosiding" : "Access Paper Online"}</span>
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                  </a>
                </div>
              )}
            </div>

          </div>

        </div>

        {/* Related Publications Section */}
        {relatedPubs.length > 0 && (
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0AB600]">
                  {isId ? "REPOSITORI TERKAIT" : "RELATED PUBLICATIONS"}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                  {isId ? "Publikasi Ilmiah Lainnya" : "Other Academic Publications"}
                </h3>
              </div>
              <Link
                href="/publications"
                className="text-xs font-bold text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1"
              >
                <span>{isId ? "Lihat Semua" : "View All"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPubs.map((relPub, rIdx) => (
                <Link
                  key={rIdx}
                  href={`/publications/${relPub.id}`}
                  className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group hover:-translate-y-1"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600] text-[10px] font-bold border border-[#0AB600]/20">
                        {relPub.type}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-400">
                        {relPub.year}
                      </span>
                    </div>
                    <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#0AB600] transition-colors mb-2">
                      {relPub.title}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed mb-4">
                      {relPub.authors} • {relPub.venue}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#0AB600]">
                    <span>{isId ? "Lihat Detail Makalah" : "View Paper Details"}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
