"use client";

import React, { useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFlask,
  faBookOpen,
  faNewspaper,
  faCalendarDays,
  faUserGroup,
  faHandshake,
  faUsers,
  faSliders,
  faArrowRight,
  faPlus,
  faRotateRight,
  faCheckCircle,
  faClock,
  faCircleExclamation,
  faChartPie,
  faGraduationCap,
  faBuilding,
  faAward,
  faMicrochip,
  faShieldHalved,
  faDatabase,
  faFileLines,
  faExternalLinkAlt,
  faEye,
  faUserCheck,
  faLayerGroup,
  faEnvelope,
  faFingerprint,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";

import { AdminOverviewSkeleton } from "./AdminSkeletons";
import { useLanguage } from "@/context/LanguageContext";

interface AdminDashboardOverviewProps {
  proposalsList?: any[];
  researchList: any[];
  publicationsList: any[];
  newsList: any[];
  eventsList: any[];
  teamList?: any[];
  partnersList: any[];
  usersList: any[];
  siteSettings: Record<string, string>;
  setActiveTab: (tab: string) => void;
  onRefreshAll: () => void;
  isLoading: boolean;
  onOpenCreateResearch: () => void;
  onOpenCreatePublication: () => void;
  onOpenCreateNews: () => void;
  onOpenCreateEvent: () => void;
}

export default function AdminDashboardOverview({
  proposalsList = [],
  researchList,
  publicationsList,
  newsList,
  eventsList,
  teamList = [],
  partnersList,
  usersList,
  siteSettings,
  setActiveTab,
  onRefreshAll,
  isLoading,
  onOpenCreateResearch,
  onOpenCreatePublication,
  onOpenCreateNews,
  onOpenCreateEvent,
}: AdminDashboardOverviewProps) {
  const { language } = useLanguage();
  const isId = language !== "en";

  // Compute Real Database Statistics
  const stats = useMemo(() => {
    // 1. Research
    const totalResearch = researchList.length;
    const featuredResearch = researchList.filter((r) => r.featured).length;

    // Category Breakdown
    const researchCategories: Record<string, number> = {};
    researchList.forEach((r) => {
      const cat = r.category || "Lainnya";
      researchCategories[cat] = (researchCategories[cat] || 0) + 1;
    });

    // TRL Breakdown
    let trlBasic = 0; // TRL 1-3
    let trlApplied = 0; // TRL 4-6
    let trlPrototyping = 0; // TRL 7-9
    researchList.forEach((r) => {
      const num = parseInt(
        String(r.trl || "").replace(/[^0-9]/g, "") || "4",
        10,
      );
      if (num <= 3) trlBasic++;
      else if (num <= 6) trlApplied++;
      else trlPrototyping++;
    });

    // 2. Publications
    const totalPubs = publicationsList.length;
    const q1Pubs = publicationsList.filter(
      (p) => p.indexation?.toUpperCase().includes("Q1") || false,
    ).length;
    const q2Pubs = publicationsList.filter(
      (p) => p.indexation?.toUpperCase().includes("Q2") || false,
    ).length;
    const ieeePubs = publicationsList.filter(
      (p) =>
        p.indexation?.toUpperCase().includes("IEEE") ||
        p.publisher?.toUpperCase().includes("IEEE") ||
        false,
    ).length;

    // 3. News & Media
    const totalNews = newsList.length;
    const publishedNews = newsList.filter((n) => n.isPublished).length;
    const draftNews = totalNews - publishedNews;

    // 4. Partners
    const totalPartners = partnersList.length;
    const bumnPartners = partnersList.filter(
      (p) =>
        p.category?.toLowerCase().includes("bumn") ||
        p.category?.toLowerCase().includes("industri"),
    ).length;

    // 5. Users
    const totalUsers = usersList.length;
    const pendingUsers = usersList.filter((u) => !u.isApproved).length;
    const adminUsers = usersList.filter(
      (u) => u.isAdmin || u.role?.toLowerCase().includes("admin"),
    ).length;

    // Total database records across all active tables
    const totalDbRecords =
      totalResearch +
      totalPubs +
      totalNews +
      eventsList.length +
      totalPartners +
      totalUsers;

    return {
      totalResearch,
      featuredResearch,
      researchCategories,
      trlBasic,
      trlApplied,
      trlPrototyping,
      totalPubs,
      q1Pubs,
      q2Pubs,
      ieeePubs,
      totalNews,
      publishedNews,
      draftNews,
      totalPartners,
      bumnPartners,
      totalUsers,
      pendingUsers,
      adminUsers,
      totalDbRecords,
    };
  }, [
    researchList,
    publicationsList,
    newsList,
    eventsList,
    partnersList,
    usersList,
  ]);

  // Recent research
  const recentResearch = useMemo(() => {
    return [...researchList]
      .sort(
        (a, b) =>
          new Date(b.createdAt || b.year).getTime() -
          new Date(a.createdAt || a.year).getTime(),
      )
      .slice(0, 6);
  }, [researchList]);

  // Recent news
  const recentNews = useMemo(() => {
    return [...newsList]
      .sort(
        (a, b) =>
          new Date(b.createdAt || b.publishedAt).getTime() -
          new Date(a.createdAt || a.publishedAt).getTime(),
      )
      .slice(0, 5);
  }, [newsList]);

  // Dynamic greeting
  const greeting = useMemo(() => {
    const hour = new Date().getHours();
    if (isId) {
      if (hour < 11) return "Selamat Pagi";
      if (hour < 15) return "Selamat Siang";
      if (hour < 18) return "Selamat Sore";
      return "Selamat Malam";
    } else {
      if (hour < 12) return "Good Morning";
      if (hour < 18) return "Good Afternoon";
      return "Good Evening";
    }
  }, [isId]);

  if (isLoading && researchList.length === 0) {
    return <AdminOverviewSkeleton />;
  }

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* ========================================================= */}
      {/* 1. EXECUTIVE COMMAND CENTER HERO BANNER                   */}
      {/* ========================================================= */}
      <div className="relative overflow-hidden bg-[#0AB600] rounded-3xl p-6 sm:p-8 text-white">
        {/* Subtle decorative concentric circles */}
        <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full border border-white/10 pointer-events-none" />
        <div className="absolute -right-36 -bottom-36 w-112 h-112 rounded-full border border-white/5 pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white text-[#0AB600] text-[11px] font-black uppercase tracking-wider">
                <span className="w-2 h-2 rounded-full bg-[#0AB600] animate-pulse" />
                Executive Command Center
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight leading-tight">
              {greeting},{" "}
              {isId
                ? "Administrator Laboratorium STAS-RG"
                : "STAS-RG Lab Administrator"}
            </h1>

            <p className="text-xs sm:text-sm text-white/90 leading-relaxed font-medium">
              {isId
                ? "Portal kendali terpusat riset pertahanan & biomekanik, hilirisasi teknologi, publikasi Scopus, program kegiatan, dan tata kelola akun pengguna. Seluruh data terhubung langsung ke PostgreSQL database."
                : "Centralized executive command hub for defense & biomechanical research, tech commercialization, Scopus papers, and user governance."}
            </p>
          </div>

          {/* Quick Action Button Group */}
          <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 shrink-0">
            <button
              onClick={() => setActiveTab("projects")}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white text-xs font-bold rounded-2xl transition-all duration-200 cursor-pointer border border-white/20 backdrop-blur-sm group"
            >
              <FontAwesomeIcon
                icon={faFolderOpen}
                className="w-3.5 h-3.5 text-white/80 group-hover:scale-110 transition-transform"
              />
              <span>STAS RG Projects</span>
            </button>

            <button
              onClick={onOpenCreateResearch}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-black hover:bg-[#111111] text-white text-xs font-bold rounded-2xl transition-all duration-200 cursor-pointer shadow-[0_10px_20px_-5px_rgba(0,0,0,0.3)] hover:shadow-[0_14px_28px_-5px_rgba(0,0,0,0.4)] hover:scale-[1.02] active:scale-[0.98] border border-white/15 backdrop-blur-sm group"
            >
              <FontAwesomeIcon
                icon={faPlus}
                className="w-3.5 h-3.5 text-[#0AB600] group-hover:scale-110 transition-transform"
              />
              <span>{isId ? "Tambah Riset" : "Add Research"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 2. URGENT NOTIFICATION & ACTION BANNER                    */}
      {/* ========================================================= */}
      {stats.pendingUsers > 0 && (
        <div className="w-full">
          <div
            onClick={() => setActiveTab("users")}
            className="p-5 rounded-3xl bg-blue-500/10 dark:bg-blue-500/15 border border-blue-500/30 flex items-center justify-between gap-4 cursor-pointer hover:border-blue-500 transition-all group"
          >
            <div className="flex items-center gap-3.5">
              <div className="w-10 h-10 rounded-2xl bg-blue-500 text-white flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faUserCheck} className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-black text-blue-900 dark:text-blue-200">
                  {stats.pendingUsers}{" "}
                  {isId
                    ? "Pendaftar Akun Menunggu Persetujuan (ACC)"
                    : "User Registrations Pending Approval"}
                </h4>
                <p className="text-[11px] text-blue-800/80 dark:text-blue-300/80 mt-0.5">
                  {isId
                    ? "Verifikasi identitas anggota tim atau mahasiswa agar dapat login ke sistem."
                    : "Verify user credentials to grant portal system access."}
                </p>
              </div>
            </div>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 group-hover:translate-x-1 transition-transform shrink-0">
              {isId ? "Kelola User →" : "Manage Users →"}
            </span>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* 3. CORE KPI METRICS MATRIX (6 STRATEGIC INDICATORS)       */}
      {/* ========================================================= */}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
        {/* Metric 1: Research */}
        <div
          onClick={() => setActiveTab("research")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600]">
              {stats.featuredResearch} {isId ? "Unggulan" : "Featured"}
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Proyek Riset & Prototipe" : "Research & Prototypes"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {stats.totalResearch}
            </span>
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
              TRL 1 - 9
            </span>
          </div>
        </div>

        {/* Metric 2: Publications */}
        <div
          onClick={() => setActiveTab("publications")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70">
              {stats.q1Pubs + stats.q2Pubs} Q1/Q2
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Publikasi Scopus & IEEE" : "Scopus & IEEE Publications"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {stats.totalPubs}
            </span>
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
              {isId ? "Jurnal & Konferensi" : "Journals & Conf."}
            </span>
          </div>
        </div>

        {/* Metric 3: Programs */}
        <div
          onClick={() => setActiveTab("events")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faCalendarDays} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600]">
              {isId ? "Inisiatif Lab" : "Lab Initiatives"}
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Program & Workshop" : "Programs & Workshops"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {eventsList.length}
            </span>
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
              {isId ? "Program Aktif" : "Active Events"}
            </span>
          </div>
        </div>

        {/* Metric 4: Partners */}
        <div
          onClick={() => setActiveTab("partners")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faBuilding} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600]">
              {isId ? "Industri & BUMN" : "Industry & SOE"}
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Mitra Kerjasama" : "Strategic Partners"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {stats.totalPartners}
            </span>
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
              {stats.bumnPartners} {isId ? "Mitra Strategis" : "Enterprises"}
            </span>
          </div>
        </div>

        {/* Metric 5: News & Insights */}
        <div
          onClick={() => setActiveTab("news")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70">
              {stats.publishedNews} {isId ? "Rilis" : "Published"}
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Berita & Publikasi Media" : "News & Media Releases"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {stats.totalNews}
            </span>
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
              {isId ? "Artikel Wawasan" : "Insight Articles"}
            </span>
          </div>
        </div>

        {/* Metric 6: Users */}
        <div
          onClick={() => setActiveTab("users")}
          className="p-5 sm:p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer group relative overflow-hidden"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center group-hover:scale-110 transition-transform">
              <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
            </div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70">
              {stats.adminUsers} Admin
            </span>
          </div>
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider">
            {isId ? "Pengguna & Otoritas" : "Users & Access Control"}
          </p>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-[#FFFFFF]">
              {stats.totalUsers}
            </span>
            <span className="text-[11px] text-[#0AB600] font-bold">
              {stats.totalUsers - stats.pendingUsers}{" "}
              {isId ? "Aktif" : "Active"}
            </span>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 4. DEEP DIVE ANALYTICS & DISTRIBUTION BREAKDOWNS          */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT COLUMN (7 Cols): Research Category & TRL Pipeline */}
        <div className="lg:col-span-7 space-y-6">
          {/* Card A: Research Category Distribution */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faLayerGroup} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId
                      ? "Distribusi Bidang Fokus Riset"
                      : "Research Focus Distribution"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId
                      ? "Proporsi portofolio riset berdasarkan bidang keilmuan"
                      : "Research portfolio breakdown by discipline"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("research")}
                className="text-xs font-bold text-[#0AB600] hover:underline cursor-pointer"
              >
                {isId ? "Lihat Semua →" : "View All →"}
              </button>
            </div>

            <div className="space-y-4">
              {Object.entries(stats.researchCategories).map(
                ([categoryName, count]) => {
                  const percentage =
                    stats.totalResearch > 0
                      ? Math.round((count / stats.totalResearch) * 100)
                      : 0;
                  return (
                    <div key={categoryName} className="space-y-1.5">
                      <div className="flex items-center justify-between text-xs font-bold">
                        <span className="text-[#000000]/80 dark:text-[#FFFFFF]/80">
                          {categoryName}
                        </span>
                        <span className="text-[#0AB600]">
                          {count} {isId ? "Proyek" : "Projects"} ({percentage}%)
                        </span>
                      </div>
                      <div className="w-full h-2.5 rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
                        <div
                          className="h-full bg-[#0AB600] rounded-full transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  );
                },
              )}
            </div>
          </div>

          {/* Card B: TRL Maturity Pipeline */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faMicrochip} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId
                      ? "Spektrum Kesiapan Teknologi (TRL 1 - 9)"
                      : "Technology Readiness Spectrum (TRL 1 - 9)"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId
                      ? "Distribusi riset dari tahap konsep dasar hingga siap produksi & hilirisasi"
                      : "Research distribution from foundational theory to market deployment"}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">
                  {isId
                    ? "TRL 1 - 3 (Konsep Dasar)"
                    : "TRL 1 - 3 (Basic Research)"}
                </span>
                <p className="text-2xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.trlBasic}
                </p>
                <p className="text-[10px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId
                    ? "Riset fundamental & simulasi matematis"
                    : "Basic principles & simulations"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/20 space-y-1">
                <span className="text-[10px] font-bold text-[#0AB600] uppercase">
                  {isId
                    ? "TRL 4 - 6 (Validasi Lab)"
                    : "TRL 4 - 6 (Lab Validation)"}
                </span>
                <p className="text-2xl font-black text-[#0AB600]">
                  {stats.trlApplied}
                </p>
                <p className="text-[10px] text-[#0AB600]/80">
                  {isId
                    ? "Prototipe fungsional & uji integrasi"
                    : "Functional prototypes & bench tests"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <span className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">
                  {isId ? "TRL 7 - 9 (Hilirisasi)" : "TRL 7 - 9 (Deployment)"}
                </span>
                <p className="text-2xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.trlPrototyping}
                </p>
                <p className="text-[10px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId
                    ? "Uji operasional militer & komersialisasi"
                    : "Field operational & industry pilot"}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN (5 Cols): Publication Impact & Partner Breakdown */}
        <div className="lg:col-span-5 space-y-6">
          {/* Card D: Scientific Indexation & Publication Impact */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faAward} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId
                      ? "Indeksasi Publikasi Ilmiah"
                      : "Scientific Paper Indexation"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId
                      ? "Rekam jejak sitasi & jurnal internasional"
                      : "International citation & journal portfolio"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("publications")}
                className="text-xs font-bold text-[#0AB600] hover:underline cursor-pointer"
              >
                {isId ? "Katalog →" : "Catalog →"}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center space-y-1">
                <span className="text-[10px] font-bold text-[#0AB600] uppercase">
                  Scopus Q1
                </span>
                <p className="text-xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.q1Pubs}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center space-y-1">
                <span className="text-[10px] font-bold text-[#0AB600] uppercase">
                  Scopus Q2
                </span>
                <p className="text-xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.q2Pubs}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center space-y-1">
                <span className="text-[10px] font-bold text-[#0AB600] uppercase">
                  IEEE Xplore
                </span>
                <p className="text-xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.ieeePubs}
                </p>
              </div>
            </div>
          </div>

          {/* Card E: Strategic Partner Summary */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faBuilding} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "Kemitraan & Afiliasi Industri" : "Industry Partnerships"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId
                      ? "Jejaring kolaborasi riset hilirisasi BUMN"
                      : "Research commercialization network"}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setActiveTab("partners")}
                className="text-xs font-bold text-[#0AB600] hover:underline cursor-pointer"
              >
                {isId ? "Kelola →" : "Manage →"}
              </button>
            </div>

            <div className="flex items-center justify-between p-4 rounded-2xl bg-black/5 dark:bg-white/5">
              <div>
                <p className="text-2xl font-black text-[#000000] dark:text-[#FFFFFF]">
                  {stats.totalPartners}
                </p>
                <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId ? "Total Mitra Terhubung" : "Total Connected Partners"}
                </p>
              </div>
              <span className="text-xs font-bold px-3 py-1 rounded-full bg-[#0AB600]/10 text-[#0AB600]">
                {stats.bumnPartners} {isId ? "Mitra Industri/BUMN" : "Industry/SOE"}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ========================================================= */}
      {/* 5. LIVE RECENT ACTIVITIES QUEUES                          */}
      {/* ========================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Recent Research Projects (7 Cols) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Koleksi Riset Terbaru" : "Latest Research Projects"}
                </h3>
                <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId
                    ? "Proyek prototipe dan teknologi lab terdaftar"
                    : "Applied laboratory prototypes & systems"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("research")}
              className="text-xs font-bold text-[#0AB600] hover:underline cursor-pointer"
            >
              {isId ? `Katalog (${stats.totalResearch}) →` : `Catalog (${stats.totalResearch}) →`}
            </button>
          </div>

          {recentResearch.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#000000]/40 dark:text-[#FFFFFF]/40">
              {isId
                ? "Belum ada data riset di database."
                : "No research projects found in database."}
            </div>
          ) : (
            <div className="space-y-3">
              {recentResearch.map((res) => (
                <div
                  key={res.id}
                  onClick={() => setActiveTab("research")}
                  className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:border-[#0AB600] border border-transparent transition-all cursor-pointer space-y-1"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-[#0AB600]/10 text-[#0AB600]">
                      {res.category || "Riset"}
                    </span>
                    <span className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50">
                      {res.trl || "TRL 4"}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] line-clamp-1">
                    {res.title}
                  </h4>
                  <p className="text-[10px] text-[#000000]/60 dark:text-[#FFFFFF]/60 line-clamp-1">
                    {res.partner
                      ? `${isId ? "Mitra" : "Partner"}: ${res.partner}`
                      : `Lead: ${res.leadAuthor || "STAS-RG"}`}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent News & Articles (5 Cols) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-7 space-y-5">
          <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Warta & Berita Terbaru" : "Latest News & Releases"}
                </h3>
                <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId
                    ? "Publikasi informasi & siaran pers"
                    : "Published articles & announcements"}
                </p>
              </div>
            </div>
            <button
              onClick={() => setActiveTab("news")}
              className="text-xs font-bold text-[#0AB600] hover:underline cursor-pointer"
            >
              {isId ? `Semua (${stats.totalNews}) →` : `All (${stats.totalNews}) →`}
            </button>
          </div>

          {recentNews.length === 0 ? (
            <div className="text-center py-8 text-xs text-[#000000]/40 dark:text-[#FFFFFF]/40">
              {isId
                ? "Belum ada warta berita di database."
                : "No news articles found in database."}
            </div>
          ) : (
            <div className="divide-y divide-black/5 dark:divide-white/5">
              {recentNews.map((n) => (
                <div
                  key={n.id}
                  onClick={() => setActiveTab("news")}
                  className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3 cursor-pointer hover:bg-black/5 dark:hover:bg-white/5 -mx-2 px-2 rounded-xl transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] truncate">
                      {n.title}
                    </p>
                    <p className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 truncate mt-0.5">
                      {n.category || "Berita"} • {n.author || "Humas"}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                      n.isPublished
                        ? "bg-[#0AB600]/10 text-[#0AB600]"
                        : "bg-black/10 dark:bg-white/10 text-[#000000]/60"
                    }`}
                  >
                    {n.isPublished ? (isId ? "Terbit" : "Live") : (isId ? "Draf" : "Draft")}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* ========================================================= */}
      {/* 6. QUICK NAVIGATION COMMAND HUB                           */}
      {/* ========================================================= */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-black uppercase tracking-wider text-[#000000]/60 dark:text-[#FFFFFF]/60">
            {isId
              ? "Akses Cepat Modul Administrasi"
              : "Quick Administration Modules"}
          </h3>
          <span className="text-[11px] font-bold text-[#0AB600]">
            {isId
              ? "Pilih modul untuk mengelola data"
              : "Select module to manage portal data"}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div
            onClick={() => setActiveTab("research")}
            className="p-5 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                {isId ? "Database Riset" : "Research Database"}
              </h4>
              <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-1">
                {isId
                  ? "Katalog prototipe pertahanan, spesifikasi & TRL."
                  : "Defense prototypes, mil-std specs & TRL scale."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0AB600]">
              <span>
                {isId
                  ? `Kelola Riset (${stats.totalResearch})`
                  : `Manage Research (${stats.totalResearch})`}
              </span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3 h-3 group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>

          <div
            onClick={() => setActiveTab("publications")}
            className="p-5 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                {isId ? "Publikasi Ilmiah" : "Scientific Publications"}
              </h4>
              <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-1">
                {isId
                  ? "Karya ilmiah Scopus, IEEE Xplore, DOI & Sitasi."
                  : "Scopus Q1-Q4 papers, IEEE Xplore, DOIs & citations."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0AB600]">
              <span>
                {isId
                  ? `Koleksi Paper (${stats.totalPubs})`
                  : `Paper Directory (${stats.totalPubs})`}
              </span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3 h-3 group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>

          <div
            onClick={() => setActiveTab("events")}
            className="p-5 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faCalendarDays} className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                {isId ? "Program & Workshop" : "Programs & Workshops"}
              </h4>
              <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-1">
                {isId
                  ? "Program unggulan, kolokium & lokakarya laboratorium."
                  : "Featured programs, colloquiums & workshops."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0AB600]">
              <span>
                {isId
                  ? `Kelola Program (${eventsList.length})`
                  : `Manage Events (${eventsList.length})`}
              </span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3 h-3 group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>

          <div
            onClick={() => setActiveTab("settings")}
            className="p-5 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-all cursor-pointer flex flex-col justify-between group"
          >
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <FontAwesomeIcon icon={faSliders} className="w-4 h-4" />
              </div>
              <h4 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                {isId ? "Konten Beranda" : "Homepage CMS"}
              </h4>
              <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-1">
                {isId
                  ? "Live editor teks hero banner, statistik, dan visi misi."
                  : "Live editor for hero banner, metrics & vision mission."}
              </p>
            </div>
            <div className="mt-4 flex items-center gap-1.5 text-xs font-bold text-[#0AB600]">
              <span>{isId ? "Buka Editor Konten" : "Open CMS Editor"}</span>
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3 h-3 group-hover:translate-x-1 transition-transform"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
