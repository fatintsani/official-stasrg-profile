"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFolderOpen,
  faGlobe,
  faArrowsRotate,
  faSearch,
  faFilter,
  faArrowUpRightFromSquare,
  faCheckCircle,
  faCircleExclamation,
  faEye,
  faFileLines,
  faQrcode,
  faBuilding,
  faAward,
  faCopy,
  faCheck,
  faXmark,
  faTag,
  faMicrochip,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import CustomSelect from "@/components/elements/CustomSelect";
import TablePagination from "@/components/elements/TablePagination";
import EmptyState from "@/components/elements/EmptyState";
import { TableRowsSkeleton } from "@/components/dashboard/admin/AdminSkeletons";

interface AdminProjectItem {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  subtitle?: string | null;
  subtitleEn?: string | null;
  category: string;
  partner?: string;
  description: string;
  specs?: string[];
  image?: string;
  year?: number;
  leadAuthor?: string;
  tags?: string[];
  docFormat?: string;
  layoutPreset?: string;
  patentNumber?: string | null;
  publicationDoi?: string | null;
  qrCodeUrl?: string | null;
  qrTrackingUrl?: string | null;
  showcaseUrl?: string;
  sourcePlatform?: string;
  benefits?: any;
  problemSolution?: any;
}

export default function AdminProjectsView() {
  const { language } = useLanguage();
  const isId = language !== "en";

  const [projects, setProjects] = useState<AdminProjectItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [apiStatus, setApiStatus] = useState<"healthy" | "error" | "checking">("checking");
  const [lastSyncTime, setLastSyncTime] = useState<string>("-");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filters & Pagination
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("ALL");
  const [filterFormat, setFilterFormat] = useState("ALL");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [activePreviewProject, setActivePreviewProject] = useState<AdminProjectItem | null>(null);

  const fetchProjectsData = async () => {
    setIsLoading(true);
    setApiStatus("checking");
    try {
      const res = await fetch("/api/projects");
      const data = await res.json();
      if (res.ok && data.success && Array.isArray(data.data)) {
        setProjects(data.data);
        setApiStatus("healthy");
        setLastSyncTime(new Date().toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" }));
      } else {
        setProjects([]);
        setApiStatus("error");
      }
    } catch (err) {
      console.error("Admin Projects Fetch Error:", err);
      setProjects([]);
      setApiStatus("error");
    } finally {
      setIsLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchProjectsData();
  }, []);

  const handleManualSync = () => {
    setIsRefreshing(true);
    fetchProjectsData();
  };

  const handleCopyText = (text: string, id: string) => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  // Categories extraction
  const categories = [
    { value: "ALL", label: isId ? "Semua Kategori" : "All Categories" },
    ...Array.from(new Set(projects.map((p) => p.category).filter(Boolean))).map((cat) => ({
      value: cat,
      label: cat,
    })),
  ];

  const formatOptions = [
    { value: "ALL", label: isId ? "Semua Format Dokumen" : "All Document Formats" },
    { value: "a4_flyer", label: "A4 Flyer" },
    { value: "trifold_brochure", label: "Trifold Brochure" },
  ];

  // Filtering
  const filteredProjects = projects.filter((p) => {
    const matchesCat =
      filterCategory === "ALL" || p.category?.toLowerCase() === filterCategory.toLowerCase();

    const matchesFmt =
      filterFormat === "ALL" ||
      (filterFormat === "a4_flyer" && (!p.docFormat || p.docFormat.includes("a4") || p.docFormat.includes("flyer"))) ||
      (filterFormat === "trifold_brochure" && p.docFormat && (p.docFormat.includes("trifold") || p.docFormat.includes("brochure")));

    const q = searchQuery.toLowerCase();
    const matchesSearch =
      !searchQuery ||
      p.title?.toLowerCase().includes(q) ||
      p.subtitle?.toLowerCase().includes(q) ||
      p.category?.toLowerCase().includes(q) ||
      p.partner?.toLowerCase().includes(q);

    return matchesCat && matchesFmt && matchesSearch;
  });

  const totalPages = Math.ceil(filteredProjects.length / pageSize) || 1;
  const paginatedProjects = filteredProjects.slice((page - 1) * pageSize, page * pageSize);

  const flyerCount = projects.filter((p) => !p.docFormat || p.docFormat.includes("a4") || p.docFormat.includes("flyer")).length;
  const brochureCount = projects.filter((p) => p.docFormat && (p.docFormat.includes("trifold") || p.docFormat.includes("brochure"))).length;

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl text-white shadow-sm">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-2.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-xs">
              <FontAwesomeIcon icon={faFolderOpen} className="w-3 h-3" />
              <span>STAS RG Projects Platform</span>
            </span>
            <span className="inline-flex items-center gap-1 text-[11px] font-bold text-white bg-black/30 px-3 py-1 rounded-full">
              <span className={`w-2 h-2 rounded-full ${apiStatus === "healthy" ? "bg-[#0AB600]" : apiStatus === "checking" ? "bg-amber-400" : "bg-red-400"}`} />
              <span>{apiStatus === "healthy" ? "REST API Connected" : apiStatus === "checking" ? "Connecting..." : "Offline / Unreachable"}</span>
            </span>
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {isId ? "Integrasi REST API STAS RG Projects" : "STAS RG Projects REST API Integration"}
          </h2>
          <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
            {isId
              ? "Katalog dokumen ilmiah dan flyer prototipe terverifikasi yang diambil secara langsung dari endpoint project.stas-rg.com."
              : "Verified scientific documents and prototype flyers synchronized automatically from the project.stas-rg.com endpoint."}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
          <button
            type="button"
            onClick={handleManualSync}
            disabled={isRefreshing}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-xs disabled:opacity-50"
          >
            <FontAwesomeIcon icon={faArrowsRotate} className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
            <span>{isRefreshing ? (isId ? "Menyinkronkan..." : "Syncing...") : (isId ? "Sinkronkan Ulang" : "Sync Now")}</span>
          </button>
          <a
            href="https://project.stas-rg.com/#overview"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-black/30 hover:bg-black text-white text-xs font-bold rounded-2xl transition-all cursor-pointer border border-white/20"
          >
            <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5" />
            <span>Portal STAS Projects</span>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
          </a>
        </div>
      </div>

      {/* KPI Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-[#000000] p-5 rounded-2xl border border-black/10 dark:border-white/10 shadow-xs">
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider mb-1">
            {isId ? "Total Proyek Terhubung" : "Total Connected Projects"}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-white">{projects.length}</span>
            <span className="text-xs font-bold text-[#0AB600]">Live API</span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#000000] p-5 rounded-2xl border border-black/10 dark:border-white/10 shadow-xs">
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider mb-1">
            {isId ? "Format A4 Flyer" : "A4 Flyers"}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-white">{flyerCount}</span>
            <span className="text-xs font-medium text-slate-500">Dokumen</span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#000000] p-5 rounded-2xl border border-black/10 dark:border-white/10 shadow-xs">
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider mb-1">
            {isId ? "Format Brosur Trifold" : "Trifold Brochures"}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl sm:text-3xl font-black text-[#000000] dark:text-white">{brochureCount}</span>
            <span className="text-xs font-medium text-slate-500">Brosur</span>
          </div>
        </div>

        <div className="bg-white dark:bg-[#000000] p-5 rounded-2xl border border-black/10 dark:border-white/10 shadow-xs">
          <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider mb-1">
            {isId ? "Sinkronisasi Terakhir" : "Last Sync"}
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-lg sm:text-xl font-black text-[#000000] dark:text-white">{lastSyncTime}</span>
            <span className="text-xs font-semibold text-[#0AB600]">WIB</span>
          </div>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row flex-wrap gap-3 bg-white dark:bg-[#000000] p-4 rounded-2xl border border-black/10 dark:border-white/10">
        <div className="relative flex-1 min-w-[240px]">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setPage(1);
            }}
            placeholder={isId ? "Cari judul proyek, kategori, mitra, deskripsi..." : "Search project title, category, partner, description..."}
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-slate-50 dark:bg-slate-900 text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
          />
          <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          {searchQuery && (
            <button
              onClick={() => {
                setSearchQuery("");
                setPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-black dark:hover:text-white"
            >
              <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        <CustomSelect
          value={filterCategory}
          onChange={(val) => {
            setFilterCategory(val);
            setPage(1);
          }}
          options={categories}
          className="w-full sm:w-56"
        />

        <CustomSelect
          value={filterFormat}
          onChange={(val) => {
            setFilterFormat(val);
            setPage(1);
          }}
          options={formatOptions}
          className="w-full sm:w-52"
        />
      </div>

      {/* Main Table / Grid */}
      <div className="bg-white dark:bg-[#000000] rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden shadow-xs">
        {isLoading ? (
          <div className="p-6">
            <TableRowsSkeleton rows={5} />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="p-8">
            <EmptyState
              title={isId ? "Tidak Ada Proyek Ditemukan" : "No Projects Found"}
              message={isId ? "Tidak ada dokumen STAS Projects yang cocok dengan filter." : "No STAS Projects documents match the filter criteria."}
            />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-900 border-b border-black/10 dark:border-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 font-bold uppercase tracking-wider text-[11px]">
                  <th className="p-4">{isId ? "Proyek & Dokumen" : "Project & Document"}</th>
                  <th className="p-4">{isId ? "Bidang / Kategori" : "Category"}</th>
                  <th className="p-4">{isId ? "Format" : "Format"}</th>
                  <th className="p-4">{isId ? "Fitur & Spesifikasi" : "Specifications"}</th>
                  <th className="p-4">{isId ? "Aksi Integrasi" : "Actions"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5">
                {paginatedProjects.map((item) => {
                  const imgUrl = item.image || "/assets/images/event/18082025.png";
                  return (
                    <tr key={item.id || item.slug} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                      <td className="p-4">
                        <div className="flex items-start gap-3.5 max-w-md">
                          <div className="relative w-14 h-14 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shrink-0 border border-slate-200 dark:border-slate-700">
                            <Image
                              src={imgUrl}
                              alt={item.title}
                              fill
                              unoptimized
                              className="object-cover"
                            />
                          </div>
                          <div className="min-w-0">
                            <h4 className="font-bold text-[#000000] dark:text-white text-xs leading-snug truncate">
                              {item.title}
                            </h4>
                            {item.subtitle && (
                              <p className="text-[11px] font-medium text-[#0AB600] truncate">
                                {item.subtitle}
                              </p>
                            )}
                            <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                              slug: {item.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="p-4">
                        <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#0AB600]/10 text-[#0AB600] border border-[#0AB600]/20">
                          {item.category}
                        </span>
                      </td>

                      <td className="p-4">
                        <span className="inline-block px-2.5 py-1 rounded-full text-[11px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                          {item.docFormat === "a4_flyer" ? "A4 Flyer" : (item.docFormat || "Standard")}
                        </span>
                      </td>

                      <td className="p-4">
                        <div className="space-y-1 max-w-xs">
                          {item.specs && item.specs.length > 0 ? (
                            <span className="inline-flex items-center gap-1 text-[11px] text-slate-600 dark:text-slate-400">
                              <FontAwesomeIcon icon={faMicrochip} className="text-[#0AB600]" />
                              <span>{item.specs.length} {isId ? "Spesifikasi Teknis" : "Specs"}</span>
                            </span>
                          ) : (
                            <span className="text-[11px] text-slate-400 italic">-</span>
                          )}
                          {item.patentNumber && (
                            <p className="text-[10px] text-slate-500 font-mono">Paten: {item.patentNumber}</p>
                          )}
                        </div>
                      </td>

                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <Link
                            href={`/projects/${item.slug}`}
                            target="_blank"
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0AB600] hover:text-white text-slate-600 dark:text-slate-300 transition-colors"
                            title={isId ? "Lihat Halaman Publik" : "View Public Page"}
                          >
                            <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                          </Link>

                          {item.showcaseUrl && (
                            <a
                              href={item.showcaseUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#0AB600] hover:text-white text-slate-600 dark:text-slate-300 transition-colors"
                              title={isId ? "Buka Showcase STAS Projects" : "Open STAS Projects Showcase"}
                            >
                              <FontAwesomeIcon icon={faGlobe} className="w-3.5 h-3.5" />
                            </a>
                          )}

                          <button
                            type="button"
                            onClick={() => handleCopyText(`https://project.stas-rg.com/api/v1/projects/${item.slug}`, item.slug)}
                            className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300 transition-colors cursor-pointer"
                            title={isId ? "Salin REST Endpoint URL" : "Copy REST Endpoint URL"}
                          >
                            <FontAwesomeIcon icon={copiedId === item.slug ? faCheck : faCopy} className={`w-3.5 h-3.5 ${copiedId === item.slug ? "text-[#0AB600]" : ""}`} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}

        {/* Pagination Footer */}
        {filteredProjects.length > pageSize && (
          <div className="p-4 border-t border-black/10 dark:border-white/10">
            <TablePagination
              currentPage={page}
              totalPages={totalPages}
              totalItems={filteredProjects.length}
              pageSize={pageSize}
              onPageChange={setPage}
              onPageSizeChange={setPageSize}
              itemLabel={isId ? "proyek" : "projects"}
            />
          </div>
        )}
      </div>
    </div>
  );
}
