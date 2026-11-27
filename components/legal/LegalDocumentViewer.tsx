"use client";
import React, { useState, useEffect, useMemo, useRef } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faFileContract,
  faFlask,
  faSearch,
  faPrint,
  faLink,
  faCheck,
  faArrowRight,
  faChevronDown,
  faChevronUp,
  faCircleInfo,
  faTriangleExclamation,
  faLock,
  faCircleCheck,
  faEnvelope,
  faBuilding,
  faPhone,
  faClock,
  faScaleBalanced,
  faCompass,
  faShareNodes,
  faDownload,
  faXmark,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import {
  LegalDocument,
  LegalSection,
  legalDataId,
  legalDataEn,
} from "./LegalContentData";

type DocumentTab = "privacy" | "terms" | "ethics";

interface LegalDocumentViewerProps {
  initialTab?: DocumentTab;
}

export default function LegalDocumentViewer({
  initialTab = "privacy",
}: LegalDocumentViewerProps) {
  const { language, setLanguage } = useLanguage();
  const isId = language !== "en";
  const router = useRouter();
  const searchParams = useSearchParams();

  // Tab State
  const tabFromQuery = searchParams.get("tab") as DocumentTab | null;
  const [activeTab, setActiveTab] = useState<DocumentTab>(
    tabFromQuery && ["privacy", "terms", "ethics"].includes(tabFromQuery)
      ? tabFromQuery
      : initialTab
  );

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSectionId, setActiveSectionId] = useState<string>("");
  const [copiedLink, setCopiedLink] = useState(false);
  const [expandedSections, setExpandedSections] = useState<Record<string, boolean>>({});
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  // Get active document data based on language and active tab
  const currentDataset = isId ? legalDataId : legalDataEn;
  const activeDocument: LegalDocument = currentDataset[activeTab] || currentDataset.privacy;

  // Filter sections based on search query
  const filteredSections = useMemo(() => {
    if (!searchQuery.trim()) return activeDocument.sections;
    const q = searchQuery.toLowerCase();
    return activeDocument.sections.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.summary.toLowerCase().includes(q) ||
        s.content.some((c) => c.toLowerCase().includes(q)) ||
        s.subsections?.some(
          (sub) =>
            sub.subtitle.toLowerCase().includes(q) ||
            sub.points.some((p) => p.toLowerCase().includes(q))
        )
    );
  }, [activeDocument, searchQuery]);

  // Handle Tab Switch
  const handleTabChange = (tab: DocumentTab) => {
    setActiveTab(tab);
    setSearchQuery("");
    // Push new query param or route
    const url = new URL(window.location.href);
    url.searchParams.set("tab", tab);
    window.history.replaceState({}, "", url.toString());
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Toggle single section expansion
  const toggleSection = (id: string) => {
    setExpandedSections((prev) => ({
      ...prev,
      [id]: prev[id] === undefined ? false : !prev[id],
    }));
  };

  // Expand all / Collapse all
  const toggleAllSections = (expand: boolean) => {
    const nextState: Record<string, boolean> = {};
    activeDocument.sections.forEach((s) => {
      nextState[s.id] = expand;
    });
    setExpandedSections(nextState);
  };

  // Copy link to clipboard
  const handleCopyLink = (sectionId?: string) => {
    const url = new URL(window.location.origin + window.location.pathname);
    url.searchParams.set("tab", activeTab);
    if (sectionId) {
      url.hash = sectionId;
    }
    navigator.clipboard.writeText(url.toString());
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  // Print Document
  const handlePrint = () => {
    window.print();
  };

  // Scroll spy for active section in TOC
  useEffect(() => {
    const handleScroll = () => {
      const sections = activeDocument.sections;
      const scrollPosition = window.scrollY + 180;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSectionId(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeDocument]);

  // Handle direct hash navigation
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const hash = window.location.hash.replace("#", "");
      const targetElement = document.getElementById(hash);
      if (targetElement) {
        setTimeout(() => {
          targetElement.scrollIntoView({ behavior: "smooth", block: "start" });
          setActiveSectionId(hash);
        }, 300);
      }
    }
  }, [activeTab]);

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] transition-colors print:pt-4 print:pb-4 print:bg-white print:text-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* ========================================================= */}
        {/* 1. HERO BANNER                                            */}
        {/* ========================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[44px] p-8 sm:p-12 lg:p-14 border border-slate-800 overflow-hidden mb-12 shadow-2xl print:border-none print:p-0 print:mb-6"
        >
          {/* Decorative Rings */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full border border-white/10 pointer-events-none print:hidden" />
          <div className="absolute -top-12 -right-12 w-72 h-72 rounded-full border border-dashed border-[#0AB600]/30 pointer-events-none print:hidden" />
          <div className="absolute top-10 right-10 w-48 h-48 rounded-full border border-white/5 pointer-events-none print:hidden" />

          <div className="relative z-10 max-w-4xl">
            {/* Top Badges */}
            <div className="flex flex-wrap items-center gap-2.5 mb-5 print:hidden">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider">
                <FontAwesomeIcon icon={faScaleBalanced} className="w-3.5 h-3.5" />
                <span>{isId ? "LEGAL & KEPATUHAN RESMI" : "OFFICIAL LEGAL & COMPLIANCE"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-slate-300 text-xs font-medium border border-white/10">
                <FontAwesomeIcon icon={faBuilding} className="w-3 h-3 text-[#0AB600]" />
                <span>{isId ? "Universitas Telkom" : "Telkom University"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 text-slate-300 text-xs font-medium border border-white/10">
                <span>{activeDocument.version}</span>
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight print:text-black print:text-3xl">
              {activeDocument.title}
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-xs sm:text-sm lg:text-base leading-relaxed mb-6 max-w-3xl font-normal print:text-slate-700">
              {activeDocument.description}
            </p>

            {/* Document Metadata Bar */}
            <div className="pt-5 border-t border-slate-800 flex flex-wrap items-center gap-y-3 gap-x-6 text-xs text-slate-400 print:text-slate-600">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="w-3.5 h-3.5 text-[#0AB600]" />
                <span>
                  {isId ? "Berlaku Efektif:" : "Effective Date:"}{" "}
                  <strong className="text-white print:text-black font-semibold">
                    {activeDocument.effectiveDate}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-[#0AB600]" />
                <span>
                  {isId ? "Pembaruan Terakhir:" : "Last Updated:"}{" "}
                  <strong className="text-white print:text-black font-semibold">
                    {activeDocument.lastUpdated}
                  </strong>
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCompass} className="w-3.5 h-3.5 text-[#0AB600]" />
                <span>
                  {isId ? "Yurisdiksi:" : "Jurisdiction:"}{" "}
                  <strong className="text-white print:text-black font-semibold">
                    {isId ? "Republik Indonesia" : "Republic of Indonesia"}
                  </strong>
                </span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* ========================================================= */}
        {/* 2. TAB CONTROLS & UTILITY TOOLBAR (Sticky in screen)      */}
        {/* ========================================================= */}
        <div className="sticky top-20 z-30 mb-8 bg-[#FFFFFF]/90 dark:bg-[#000000]/90 backdrop-blur-md py-3 border-y border-slate-200 dark:border-slate-800 print:hidden">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            {/* 3 Main Legal Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 overflow-x-auto scrollbar-none">
              <button
                type="button"
                onClick={() => handleTabChange("privacy")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === "privacy"
                    ? "bg-[#0AB600] text-white shadow-md shadow-[#0AB600]/25"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
                <span>{isId ? "Kebijakan Privasi" : "Privacy Policy"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("terms")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === "terms"
                    ? "bg-[#0AB600] text-white shadow-md shadow-[#0AB600]/25"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faFileContract} className="w-3.5 h-3.5" />
                <span>{isId ? "Ketentuan Layanan" : "Terms of Service"}</span>
              </button>

              <button
                type="button"
                onClick={() => handleTabChange("ethics")}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all inline-flex items-center gap-2 whitespace-nowrap cursor-pointer ${
                  activeTab === "ethics"
                    ? "bg-[#0AB600] text-white shadow-md shadow-[#0AB600]/25"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <FontAwesomeIcon icon={faFlask} className="w-3.5 h-3.5" />
                <span>{isId ? "Etika Riset & HKI" : "Research Ethics & IP"}</span>
              </button>
            </div>

            {/* Quick Actions & Utilities */}
            <div className="flex items-center gap-2">
              {/* Copy Document Link */}
              <button
                type="button"
                onClick={() => handleCopyLink()}
                className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] text-slate-700 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title={isId ? "Salin tautan dokumen ini" : "Copy document link"}
              >
                <FontAwesomeIcon
                  icon={copiedLink ? faCheck : faLink}
                  className={`w-3.5 h-3.5 ${copiedLink ? "text-[#0AB600]" : ""}`}
                />
                <span className="hidden sm:inline">
                  {copiedLink
                    ? isId
                      ? "Tautan Tersalin!"
                      : "Link Copied!"
                    : isId
                    ? "Salin Tautan"
                    : "Share Link"}
                </span>
              </button>

              {/* Print Document Button */}
              <button
                type="button"
                onClick={handlePrint}
                className="px-3.5 py-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] text-slate-700 dark:text-slate-300 text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                title={isId ? "Cetak dokumen atau simpan sebagai PDF" : "Print or save as PDF"}
              >
                <FontAwesomeIcon icon={faPrint} className="w-3.5 h-3.5 text-[#0AB600]" />
                <span className="hidden sm:inline">{isId ? "Cetak / PDF" : "Print / PDF"}</span>
              </button>

              {/* Mobile Table of Contents Toggle */}
              <button
                type="button"
                onClick={() => setMobileTocOpen(!mobileTocOpen)}
                className="lg:hidden px-3.5 py-2.5 rounded-xl bg-[#0AB600]/10 border border-[#0AB600]/30 text-[#0AB600] text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faListCheck} className="w-3.5 h-3.5" />
                <span>{isId ? "Daftar Isi" : "Contents"}</span>
              </button>
            </div>

          </div>
        </div>

        {/* ========================================================= */}
        {/* 3. MAIN CONTENT GRID (Sidebar TOC + Article Cards)        */}
        {/* ========================================================= */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT SIDEBAR: Table of Contents & DPO Contact (Sticky) */}
          <aside
            className={`lg:col-span-4 space-y-6 ${
              mobileTocOpen
                ? "fixed inset-x-4 top-24 bottom-6 z-50 p-6 bg-white dark:bg-slate-950 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-2xl overflow-y-auto block lg:static lg:p-0 lg:bg-transparent lg:border-none lg:shadow-none lg:z-auto"
                : "hidden lg:block lg:sticky lg:top-36"
            } print:hidden`}
          >
            {/* Mobile Close Button */}
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800 lg:hidden">
              <span className="text-sm font-extrabold text-slate-900 dark:text-white">
                {isId ? "Navigasi Daftar Isi" : "Table of Contents"}
              </span>
              <button
                type="button"
                onClick={() => setMobileTocOpen(false)}
                className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-500"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            {/* Search Box inside sidebar */}
            <div className="p-4 rounded-2xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={
                    isId
                      ? "Cari pasal atau kata kunci..."
                      : "Search sections or clauses..."
                  }
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-xs text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#0AB600] focus:ring-1 focus:ring-[#0AB600]"
                />
                <FontAwesomeIcon
                  icon={faSearch}
                  className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
                  >
                    <FontAwesomeIcon icon={faXmark} className="w-3 h-3" />
                  </button>
                )}
              </div>
              {searchQuery && (
                <p className="text-[11px] text-[#0AB600] font-semibold mt-2 px-1">
                  {isId
                    ? `Ditemukan ${filteredSections.length} pasal yang sesuai`
                    : `Found ${filteredSections.length} matching sections`}
                </p>
              )}
            </div>

            {/* Table of Contents List */}
            <div className="p-5 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 shadow-xs">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
                  <FontAwesomeIcon icon={faListCheck} className="w-3.5 h-3.5 text-[#0AB600]" />
                  <span>{isId ? "Daftar Pasal & Bagian" : "Table of Sections"}</span>
                </span>
                <span className="text-[10.5px] font-bold px-2 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-600 dark:text-slate-400">
                  {activeDocument.sections.length} {isId ? "Bagian" : "Sections"}
                </span>
              </div>

              <nav className="space-y-1 max-h-[50vh] overflow-y-auto pr-1">
                {activeDocument.sections.map((section) => {
                  const isActive = activeSectionId === section.id;
                  return (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      onClick={() => {
                        setActiveSectionId(section.id);
                        setMobileTocOpen(false);
                      }}
                      className={`group flex items-start gap-2.5 px-3 py-2 rounded-xl text-xs transition-all ${
                        isActive
                          ? "bg-[#0AB600]/10 dark:bg-[#0AB600]/20 text-[#0AB600] font-bold border-l-2 border-[#0AB600]"
                          : "text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold shrink-0 mt-0.5 ${
                          isActive
                            ? "text-[#0AB600]"
                            : "text-slate-400 group-hover:text-slate-600"
                        }`}
                      >
                        {section.number}
                      </span>
                      <span className="line-clamp-1 leading-snug">
                        {section.title}
                      </span>
                    </a>
                  );
                })}
              </nav>

              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px]">
                <button
                  type="button"
                  onClick={() => toggleAllSections(true)}
                  className="text-slate-500 hover:text-[#0AB600] font-semibold transition-colors cursor-pointer"
                >
                  {isId ? "Buka Semua" : "Expand All"}
                </button>
                <span className="text-slate-300 dark:text-slate-700">•</span>
                <button
                  type="button"
                  onClick={() => toggleAllSections(false)}
                  className="text-slate-500 hover:text-[#0AB600] font-semibold transition-colors cursor-pointer"
                >
                  {isId ? "Tutup Semua" : "Collapse All"}
                </button>
              </div>
            </div>

            {/* DPO & Helpdesk Contact Card */}
            <div className="p-5 rounded-3xl bg-[#000000] text-white border border-slate-800 shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-9 h-9 rounded-xl bg-[#166000] text-[#0AB600] flex items-center justify-center font-bold">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white">
                    {isId ? "Petugas Pelindung Data" : "Data Protection Officer"}
                  </h4>
                  <p className="text-[10.5px] text-slate-400">
                    CoE STAS-RG Universitas Telkom
                  </p>
                </div>
              </div>

              <p className="text-[11.5px] text-slate-300 leading-relaxed mb-4">
                {isId
                  ? "Punya pertanyaan seputar pengelolaan data privasi atau hak cipta penelitian?"
                  : "Have inquiries regarding personal data privacy or research copyright?"}
              </p>

              <div className="space-y-2 text-[11px] text-slate-300 mb-4 pt-3 border-t border-slate-800">
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faEnvelope} className="w-3 h-3 text-[#0AB600]" />
                  <a
                    href="mailto:stasrg@telkomuniversity.ac.id"
                    className="hover:text-white transition-colors truncate font-mono"
                  >
                    stasrg@telkomuniversity.ac.id
                  </a>
                </div>
                <div className="flex items-center gap-2">
                  <FontAwesomeIcon icon={faPhone} className="w-3 h-3 text-[#0AB600]" />
                  <span>+62 (22) 756-4108</span>
                </div>
              </div>

              <Link
                href="/contact"
                className="w-full py-2.5 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
              >
                <span>{isId ? "Hubungi Helpdesk Riset" : "Contact Helpdesk"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

          </aside>

          {/* RIGHT COLUMN: Interactive Document Sections */}
          <main className="lg:col-span-8 space-y-6">
            
            {filteredSections.length === 0 ? (
              <div className="p-12 text-center rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800">
                <FontAwesomeIcon
                  icon={faSearch}
                  className="w-8 h-8 text-slate-400 mb-3"
                />
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {isId ? "Tidak Ada Pasal yang Ditemukan" : "No Matching Sections Found"}
                </h3>
                <p className="text-xs text-slate-500 max-w-sm mx-auto mb-4">
                  {isId
                    ? "Coba gunakan kata kunci lain seperti 'data', 'keamanan', 'tiket', atau 'paten'."
                    : "Try searching with different keywords such as 'data', 'security', 'ticket', or 'patent'."}
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="px-4 py-2 rounded-xl bg-[#0AB600] text-white text-xs font-bold cursor-pointer"
                >
                  {isId ? "Reset Pencarian" : "Clear Search"}
                </button>
              </div>
            ) : (
              filteredSections.map((section, idx) => {
                const isExpanded = expandedSections[section.id] !== false; // default expanded

                return (
                  <motion.section
                    key={section.id}
                    id={section.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: idx * 0.05 }}
                    className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 shadow-xs hover:border-slate-300 dark:hover:border-slate-700 transition-all scroll-mt-28"
                  >
                    {/* Header Row */}
                    <div className="flex items-start justify-between gap-4 mb-4">
                      <div className="flex items-center gap-3">
                        <span className="w-8 h-8 rounded-xl bg-[#0AB600] text-white flex items-center justify-center font-black text-xs shrink-0 shadow-xs">
                          {section.number}
                        </span>
                        <div>
                          {section.badge && (
                            <span className="inline-block px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-[10px] font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800 mb-1">
                              {section.badge}
                            </span>
                          )}
                          <h2 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                            {section.title}
                          </h2>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0 print:hidden">
                        {/* Copy section anchor */}
                        <button
                          type="button"
                          onClick={() => handleCopyLink(section.id)}
                          className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-[#0AB600] flex items-center justify-center transition-colors cursor-pointer"
                          title={isId ? "Salin tautan ke bagian ini" : "Copy link to section"}
                        >
                          <FontAwesomeIcon icon={faLink} className="w-3 h-3" />
                        </button>

                        {/* Expand / Collapse toggle */}
                        <button
                          type="button"
                          onClick={() => toggleSection(section.id)}
                          className="w-8 h-8 rounded-xl bg-slate-50 dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
                          aria-label="Toggle section"
                        >
                          <FontAwesomeIcon
                            icon={isExpanded ? faChevronUp : faChevronDown}
                            className="w-3 h-3"
                          />
                        </button>
                      </div>
                    </div>

                    {/* Summary Callout Banner */}
                    <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800/80 mb-5 text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                      {section.summary}
                    </div>

                    {/* Expandable Section Body */}
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.25 }}
                          className="space-y-4"
                        >
                          {/* Main Paragraphs */}
                          <div className="space-y-3 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                            {section.content.map((paragraph, pIdx) => (
                              <p key={pIdx}>
                                {paragraph.startsWith("•") || paragraph.startsWith("1.") ? (
                                  <span className="block pl-1">{paragraph}</span>
                                ) : (
                                  paragraph
                                )}
                              </p>
                            ))}
                          </div>

                          {/* Subsections if available */}
                          {section.subsections && section.subsections.length > 0 && (
                            <div className="pt-3 space-y-4">
                              {section.subsections.map((sub, sIdx) => (
                                <div
                                  key={sIdx}
                                  className="p-4 rounded-2xl bg-slate-50/70 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800/60"
                                >
                                  <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-2.5">
                                    {sub.subtitle}
                                  </h4>
                                  <ul className="space-y-2">
                                    {sub.points.map((point, ptIdx) => (
                                      <li
                                        key={ptIdx}
                                        className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed"
                                      >
                                        <FontAwesomeIcon
                                          icon={faCircleCheck}
                                          className="w-3.5 h-3.5 text-[#0AB600] shrink-0 mt-0.5"
                                        />
                                        <span>{point}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>
                              ))}
                            </div>
                          )}

                          {/* Callout Notice if available */}
                          {section.callout && (
                            <div
                              className={`p-4 rounded-2xl border flex items-start gap-3 mt-4 ${
                                section.callout.type === "security"
                                  ? "bg-amber-500/10 border-amber-500/30 text-amber-900 dark:text-amber-200"
                                  : section.callout.type === "warning"
                                  ? "bg-red-500/10 border-red-500/30 text-red-900 dark:text-red-200"
                                  : section.callout.type === "success"
                                  ? "bg-[#0AB600]/10 border-[#0AB600]/30 text-emerald-900 dark:text-emerald-200"
                                  : "bg-blue-500/10 border-blue-500/30 text-blue-900 dark:text-blue-200"
                              }`}
                            >
                              <FontAwesomeIcon
                                icon={
                                  section.callout.type === "security"
                                    ? faLock
                                    : section.callout.type === "warning"
                                    ? faTriangleExclamation
                                    : section.callout.type === "success"
                                    ? faCircleCheck
                                    : faCircleInfo
                                }
                                className={`w-4 h-4 shrink-0 mt-0.5 ${
                                  section.callout.type === "security"
                                    ? "text-amber-500"
                                    : section.callout.type === "warning"
                                    ? "text-red-500"
                                    : section.callout.type === "success"
                                    ? "text-[#0AB600]"
                                    : "text-blue-500"
                                }`}
                              />
                              <div>
                                <h5 className="text-xs font-bold mb-1">
                                  {section.callout.title}
                                </h5>
                                <p className="text-[11.5px] leading-relaxed opacity-90">
                                  {section.callout.message}
                                </p>
                              </div>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.section>
                );
              })
            )}

            {/* Bottom Card: Agreement Summary & Action Links */}
            <div className="p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 text-center space-y-4 print:hidden">
              <div className="w-12 h-12 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mx-auto">
                <FontAwesomeIcon icon={faScaleBalanced} className="w-5 h-5" />
              </div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                {isId
                  ? "Pusat Kebijakan & Ketentuan Terintegrasi CoE STAS-RG"
                  : "Integrated STAS-RG Policy & Terms Center"}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
                {isId
                  ? "Seluruh ketentuan ini dirancang untuk menciptakan ekosistem penelitian yang aman, transparan, dan berdaya saing global di Fakultas Ilmu Terapan Universitas Telkom."
                  : "These policies are designed to cultivate a secure, transparent, and globally competitive applied research environment at Faculty of Applied Sciences, Telkom University."}
              </p>
              
              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <Link
                  href="/register"
                  className="px-5 py-2.5 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors shadow-sm"
                >
                  <span>{isId ? "Daftar Akun Pengguna" : "Create an Account"}</span>
                  <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
                </Link>
                <Link
                  href="/contact"
                  className="px-5 py-2.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-[#0AB600] text-xs font-bold inline-flex items-center gap-2 transition-colors"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="w-3 h-3 text-[#0AB600]" />
                  <span>{isId ? "Konsultasi Legal Lab" : "Legal Inquiries"}</span>
                </Link>
              </div>
            </div>

          </main>

        </div>

      </div>
    </div>
  );
}
