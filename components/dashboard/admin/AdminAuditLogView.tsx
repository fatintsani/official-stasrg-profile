"use client";

import React, { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faClockRotateLeft,
  faFilter,
  faSearch,
  faRotateRight,
  faDownload,
  faTrashCan,
  faEye,
  faCopy,
  faCheck,
  faXmark,
  faChevronLeft,
  faChevronRight,
  faArrowRight,
  faLaptop,
  faMobileScreen,
  faGlobe,
  faUserShield,
  faTriangleExclamation,
  faCircleCheck,
  faCodeCompare,
  faFileCode,
  faListCheck,
  faServer,
  faCalendarDays,
  faLayerGroup,
  faFileExcel,
  faFileCsv,
} from "@fortawesome/free-solid-svg-icons";
import * as XLSX from "xlsx";
import CustomSelect from "@/components/elements/CustomSelect";
import { useLanguage } from "@/context/LanguageContext";
import { useModal } from "@/context/ModalContext";

interface AuditLogItem {
  id: string;
  userId: string | null;
  userEmail: string | null;
  userName: string | null;
  userRole: string | null;
  action: string;
  resourceType: string;
  resourceId: string | null;
  resourceTitle: string | null;
  description: string;
  diffChanges: string | null; // JSON string
  ipAddress: string | null;
  userAgent: string | null;
  status: string;
  metadata: string | null; // JSON string
  createdAt: string;
}

interface AuditStats {
  total24h: number;
  totalModifications: number;
  totalDeletions: number;
  uniqueAdmins: number;
  securityAlerts: number;
  actionBreakdown?: Record<string, number>;
  resourceBreakdown?: Record<string, number>;
}

export default function AdminAuditLogView() {
  const { language } = useLanguage();
  const { confirm, alert } = useModal();
  const isId = language !== "en";

  // State
  const [logs, setLogs] = useState<AuditLogItem[]>([]);
  const [stats, setStats] = useState<AuditStats>({
    total24h: 0,
    totalModifications: 0,
    totalDeletions: 0,
    uniqueAdmins: 0,
    securityAlerts: 0,
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [page, setPage] = useState<number>(1);
  const [limit, setLimit] = useState<number>(15);
  const [totalPages, setTotalPages] = useState<number>(1);
  const [totalCount, setTotalCount] = useState<number>(0);

  // Filters
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [selectedAction, setSelectedAction] = useState<string>("ALL");
  const [selectedResource, setSelectedResource] = useState<string>("ALL");
  const [selectedStatus, setSelectedStatus] = useState<string>("ALL");
  const [dateRangePreset, setDateRangePreset] = useState<string>("ALL");
  const [customStartDate, setCustomStartDate] = useState<string>("");
  const [customEndDate, setCustomEndDate] = useState<string>("");

  // Modals
  const [selectedLogForDetail, setSelectedLogForDetail] =
    useState<AuditLogItem | null>(null);
  const [isPurgeModalOpen, setIsPurgeModalOpen] = useState<boolean>(false);
  const [purgeRetentionDays, setPurgeRetentionDays] = useState<number>(180);
  const [isPurging, setIsPurging] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  // Fetch Logs from API
  const fetchAuditLogs = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
      });

      if (searchTerm.trim()) params.set("search", searchTerm.trim());
      if (selectedAction !== "ALL") params.set("action", selectedAction);
      if (selectedResource !== "ALL")
        params.set("resourceType", selectedResource);
      if (selectedStatus !== "ALL") params.set("status", selectedStatus);

      // Date calculations
      let start = customStartDate;
      let end = customEndDate;

      if (dateRangePreset === "TODAY") {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        start = today.toISOString().split("T")[0];
      } else if (dateRangePreset === "7DAYS") {
        const d = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
        start = d.toISOString().split("T")[0];
      } else if (dateRangePreset === "30DAYS") {
        const d = new Date(Date.now() - 30 * 24 * 60 * 60 * 1000);
        start = d.toISOString().split("T")[0];
      }

      if (start) params.set("startDate", start);
      if (end) params.set("endDate", end);

      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("stas_auth_token") ||
            sessionStorage.getItem("stas_auth_token")
          : null;
      const headers: Record<string, string> = {};
      if (token && token.startsWith("eyJ")) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`, {
        headers,
        credentials: "include",
      });

      if (res.ok) {
        const json = await res.json();
        setLogs(json.data || []);
        setTotalCount(json.total || 0);
        setTotalPages(json.totalPages || 1);
        if (json.stats) {
          setStats(json.stats);
        }
      }
    } catch (error) {
      console.error("Failed to load audit logs:", error);
    } finally {
      setIsLoading(false);
    }
  }, [
    page,
    limit,
    searchTerm,
    selectedAction,
    selectedResource,
    selectedStatus,
    dateRangePreset,
    customStartDate,
    customEndDate,
  ]);

  useEffect(() => {
    fetchAuditLogs();
  }, [fetchAuditLogs]);

  // Copy helper
  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  // Export to Excel / CSV
  const handleExport = (format: "xlsx" | "csv") => {
    if (logs.length === 0) {
      alert({
        title: isId ? "Tidak Ada Data" : "No Data",
        message: isId
          ? "Tidak ada catatan log audit untuk diekspor."
          : "No audit logs available for export.",
        type: "warning",
      });
      return;
    }

    const exportRows = logs.map((l, index) => {
      let metaParsed: any = {};
      try {
        if (l.metadata) metaParsed = JSON.parse(l.metadata);
      } catch (e) {}

      return {
        No: index + 1,
        "Timestamp (WIB)": new Date(l.createdAt).toLocaleString("id-ID"),
        Aksi: l.action,
        Entitas: l.resourceType,
        "Judul Target": l.resourceTitle || "-",
        Deskripsi: l.description,
        "Email Operator": l.userEmail || "-",
        "Nama Operator": l.userName || "-",
        Role: l.userRole || "-",
        "IP Address": l.ipAddress || "-",
        Browser: metaParsed.browser || "-",
        OS: metaParsed.os || "-",
        Status: l.status,
      };
    });

    const worksheet = XLSX.utils.json_to_sheet(exportRows);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Audit Trail Logs");

    const dateStr = new Date().toISOString().split("T")[0];
    const fileName = `Audit_Trail_STAS-RG_${dateStr}.${format}`;

    if (format === "xlsx") {
      XLSX.writeFile(workbook, fileName);
    } else {
      XLSX.writeFile(workbook, fileName, { bookType: "csv" });
    }
  };

  // Handle Purge Old Logs
  const handlePurgeLogs = async () => {
    setIsPurging(true);
    try {
      const token =
        typeof window !== "undefined"
          ? localStorage.getItem("stas_auth_token") ||
            sessionStorage.getItem("stas_auth_token")
          : null;
      const headers: Record<string, string> = {};
      if (token && token.startsWith("eyJ")) {
        headers["Authorization"] = `Bearer ${token}`;
      }

      const res = await fetch(
        `/api/admin/audit-logs?retentionDays=${purgeRetentionDays}`,
        {
          method: "DELETE",
          headers,
          credentials: "include",
        },
      );

      const data = await res.json();
      if (res.ok && data.success) {
        setIsPurgeModalOpen(false);
        alert({
          title: isId ? "Pembersihan Sukses" : "Purge Completed",
          message: data.message,
          type: "success",
        });
        fetchAuditLogs();
      } else {
        throw new Error(data.error || "Gagal membersihkan log audit.");
      }
    } catch (err: any) {
      alert({
        title: isId ? "Gagal Membersihkan" : "Purge Failed",
        message: err.message || "Terjadi kesalahan saat pembersihan log.",
        type: "danger",
      });
    } finally {
      setIsPurging(false);
    }
  };

  // Color mapping for Action Badges
  const getActionBadge = (action: string) => {
    switch (action.toUpperCase()) {
      case "CREATE":
      case "APPROVE_USER":
        return {
          bg: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
          dot: "bg-emerald-500",
        };
      case "UPDATE":
      case "UPDATE_ROLE":
        return {
          bg: "bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20",
          dot: "bg-blue-500",
        };
      case "DELETE":
      case "REJECT_USER":
        return {
          bg: "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20",
          dot: "bg-red-500",
        };
      case "LOGIN":
      case "LOGOUT":
        return {
          bg: "bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border-cyan-500/20",
          dot: "bg-cyan-500",
        };
      case "PURGE_LOGS":
      case "SETTINGS_CHANGE":
      case "EXPORT_DATA":
        return {
          bg: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          dot: "bg-amber-500",
        };
      default:
        return {
          bg: "bg-neutral-500/10 text-neutral-600 dark:text-neutral-400 border-neutral-500/20",
          dot: "bg-neutral-500",
        };
    }
  };

  return (
    <div className="space-y-6">
      {/* 1. Header Banner & Quick Controls (Primary Green Banner) */}
      <div className="bg-[#0AB600] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-sm">
        <div className="flex-1 min-w-0">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
            {isId
              ? "Audit Trail & Kepatuhan Keamanan"
              : "Audit Trail & Security Compliance"}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {isId
              ? "Audit Trail & Log Aktivitas Admin"
              : "Admin Activity Log & Audit Trail"}
          </h2>
          <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
            {isId
              ? "Pencatatan riwayat perubahan data (siapa yang mengubah/menghapus proyek riset, tanggal edit, dan IP address) di dashboard admin untuk kepatuhan keamanan data."
              : "Comprehensive logging of data mutations, research project changes, timestamps, and IP addresses in the admin dashboard for data security and compliance."}
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {/* Export to Excel */}
          <button
            type="button"
            onClick={() => handleExport("xlsx")}
            title="Ekspor ke Excel (.xlsx)"
            className="px-4 py-2.5 rounded-2xl text-xs font-black bg-white hover:bg-neutral-100 text-[#0AB600] flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
          >
            <FontAwesomeIcon
              icon={faFileExcel}
              className="w-3.5 h-3.5 text-[#0AB600]"
            />
            <span>Excel</span>
          </button>

          {/* Export to CSV */}
          <button
            type="button"
            onClick={() => handleExport("csv")}
            title="Ekspor ke CSV (.csv)"
            className="px-3.5 py-2.5 rounded-2xl text-xs font-bold bg-black/25 hover:bg-black/40 text-white border border-white/20 flex items-center gap-1.5 transition-all cursor-pointer backdrop-blur-md active:scale-95"
          >
            <FontAwesomeIcon icon={faFileCsv} className="w-3.5 h-3.5" />
            <span>CSV</span>
          </button>

          {/* Purge Retention Button */}
          <button
            type="button"
            onClick={() => setIsPurgeModalOpen(true)}
            title={
              isId
                ? "Kebijakan Retensi & Pembersihan Log"
                : "Retention Policy & Purge"
            }
            className="px-4 py-2.5 rounded-2xl text-xs font-bold bg-red-600/90 hover:bg-red-600 text-white border border-white/20 flex items-center gap-2 transition-all cursor-pointer shadow-sm hover:scale-[1.02] active:scale-95"
          >
            <FontAwesomeIcon icon={faTrashCan} className="w-3.5 h-3.5" />
            <span>{isId ? "Pembersihan Log" : "Purge Logs"}</span>
          </button>
        </div>
      </div>

      {/* 2. Telemetry Metric Stats Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3.5">
        {/* Metric 1: Total 24h */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{isId ? "Aktivitas 24 Jam" : "24h Activity"}</span>
            <FontAwesomeIcon
              icon={faClockRotateLeft}
              className="w-3.5 h-3.5 text-[#0AB600]"
            />
          </div>
          <div className="text-2xl font-black text-neutral-900 dark:text-white font-mono">
            {stats.total24h.toLocaleString()}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600] animate-pulse"></span>
            <span>{isId ? "Log mutasi terkini" : "Recent mutations"}</span>
          </div>
        </div>

        {/* Metric 2: Modifications */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{isId ? "Perubahan Data" : "Data Updates"}</span>
            <FontAwesomeIcon
              icon={faCodeCompare}
              className="w-3.5 h-3.5 text-blue-500"
            />
          </div>
          <div className="text-2xl font-black text-blue-600 dark:text-blue-400 font-mono">
            {stats.totalModifications.toLocaleString()}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            <span>{isId ? "Pembaruan entri" : "Records modified"}</span>
          </div>
        </div>

        {/* Metric 3: Deletions */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{isId ? "Penghapusan" : "Deletions"}</span>
            <FontAwesomeIcon
              icon={faTrashCan}
              className="w-3.5 h-3.5 text-red-500"
            />
          </div>
          <div className="text-2xl font-black text-red-600 dark:text-red-400 font-mono">
            {stats.totalDeletions.toLocaleString()}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            <span>{isId ? "Entri dihapus permanen" : "Entries removed"}</span>
          </div>
        </div>

        {/* Metric 4: Active Admins */}
        <div className="p-4 rounded-2xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{isId ? "Admin / Aktor" : "Active Admins"}</span>
            <FontAwesomeIcon
              icon={faUserShield}
              className="w-3.5 h-3.5 text-cyan-500"
            />
          </div>
          <div className="text-2xl font-black text-cyan-600 dark:text-cyan-400 font-mono">
            {stats.uniqueAdmins.toLocaleString()}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            <span>
              {isId ? "Operator terotentikasi" : "Authenticated actors"}
            </span>
          </div>
        </div>

        {/* Metric 5: Total Logs */}
        <div className="col-span-2 lg:col-span-1 p-4 rounded-2xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs">
          <div className="flex items-center justify-between text-xs text-neutral-500 dark:text-neutral-400 mb-2">
            <span>{isId ? "Total Riwayat" : "Total Audit Trail"}</span>
            <FontAwesomeIcon
              icon={faServer}
              className="w-3.5 h-3.5 text-[#0AB600]"
            />
          </div>
          <div className="text-2xl font-black text-neutral-900 dark:text-white font-mono">
            {totalCount.toLocaleString()}
          </div>
          <div className="text-[10px] text-neutral-500 mt-1">
            <span>
              {isId ? "Tercatat di PostgreSQL" : "Stored in PostgreSQL"}
            </span>
          </div>
        </div>
      </div>

      {/* 3. Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row flex-wrap items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 min-w-[240px] w-full sm:w-auto">
          <input
            type="text"
            placeholder={
              isId
                ? "Cari nama, email, judul, IP..."
                : "Search actor, email, title, IP..."
            }
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setPage(1);
            }}
            className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
          />
          <FontAwesomeIcon
            icon={faSearch}
            className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2"
          />
          {searchTerm && (
            <button
              onClick={() => {
                setSearchTerm("");
                setPage(1);
              }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#000000]/40 dark:text-[#FFFFFF]/40 hover:text-[#000000] dark:hover:text-white cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Action Filter */}
        <CustomSelect
          value={selectedAction}
          onChange={(val) => {
            setSelectedAction(val);
            setPage(1);
          }}
          icon={faFilter}
          options={[
            {
              value: "ALL",
              label: isId ? "Semua Tipe Aksi" : "All Action Types",
            },
            { value: "CREATE", label: "CREATE (Tambah Data)" },
            { value: "UPDATE", label: "UPDATE (Perubahan Data)" },
            { value: "DELETE", label: "DELETE (Penghapusan)" },
            { value: "LOGIN", label: "LOGIN (Sesi Autentikasi)" },
            { value: "APPROVE_USER", label: "APPROVE_USER (Persetujuan Akun)" },
            { value: "UPDATE_ROLE", label: "UPDATE_ROLE (Ubah Hak Akses)" },
            { value: "SETTINGS_CHANGE", label: "SETTINGS_CHANGE (Pengaturan)" },
            { value: "PURGE_LOGS", label: "PURGE_LOGS (Pembersihan Log)" },
          ]}
        />

        {/* Resource Filter */}
        <CustomSelect
          value={selectedResource}
          onChange={(val) => {
            setSelectedResource(val);
            setPage(1);
          }}
          icon={faLayerGroup}
          options={[
            {
              value: "ALL",
              label: isId ? "Semua Entitas Target" : "All Target Entities",
            },
            {
              value: "RESEARCH_PROJECT",
              label: isId ? "Proyek Riset (Research)" : "Research Projects",
            },
            {
              value: "PUBLICATION",
              label: isId ? "Publikasi Scopus" : "Publications",
            },
            {
              value: "USER",
              label: isId ? "Tata Kelola Pengguna" : "Users Management",
            },
            {
              value: "COLLABORATION_PROPOSAL",
              label: isId ? "Proposal Kerjasama" : "Proposals",
            },
            {
              value: "NEWS",
              label: isId ? "Warta & Berita" : "News & Articles",
            },
            {
              value: "EVENT",
              label: isId ? "Program & Workshop" : "Events & Programs",
            },
            {
              value: "TEAM_MEMBER",
              label: isId ? "Dewan Peneliti (Team)" : "Team Members",
            },
            {
              value: "PARTNER",
              label: isId ? "Mitra Industri (Partner)" : "Industry Partners",
            },
            {
              value: "SITE_SETTING",
              label: isId ? "Konfigurasi Portal" : "Site Settings",
            },
            {
              value: "AUTH",
              label: isId ? "Keamanan Sesi (Auth)" : "Auth & Sessions",
            },
          ]}
        />

        {/* Date Preset Filter */}
        <CustomSelect
          value={dateRangePreset}
          onChange={(val) => {
            setDateRangePreset(val);
            setPage(1);
          }}
          icon={faCalendarDays}
          options={[
            { value: "ALL", label: isId ? "Semua Periode Waktu" : "All Time" },
            {
              value: "TODAY",
              label: isId ? "Hari Ini (24 Jam)" : "Today (24 Hours)",
            },
            { value: "7DAYS", label: isId ? "7 Hari Terakhir" : "Last 7 Days" },
            {
              value: "30DAYS",
              label: isId ? "30 Hari Terakhir" : "Last 30 Days",
            },
          ]}
        />
      </div>

      {/* 4. Main Audit Logs Table */}
      <div className="rounded-3xl bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 shadow-xs overflow-hidden">
        <div className="p-4 border-b border-black/10 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xs font-bold text-neutral-900 dark:text-white">
              {isId ? "Daftar Rekam Audit" : "Audit Records List"}
            </span>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-white/10 font-mono text-neutral-600 dark:text-neutral-400">
              {totalCount} {isId ? "entri ditemukan" : "entries found"}
            </span>
          </div>

          {/* Limit selector */}
          <div className="flex items-center gap-2 text-xs text-neutral-500">
            <span>{isId ? "Baris:" : "Rows:"}</span>
            <CustomSelect
              value={limit}
              onChange={(val) => {
                setLimit(Number(val));
                setPage(1);
              }}
              className="w-24"
              options={[
                { value: 10, label: "10" },
                { value: 15, label: "15" },
                { value: 25, label: "25" },
                { value: 50, label: "50" },
              ]}
            />
          </div>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="border-b border-black/10 dark:border-white/10 bg-neutral-50/50 dark:bg-white/[0.02] text-neutral-500 dark:text-neutral-400 uppercase tracking-wider text-[10px] font-bold">
                <th className="py-3.5 px-4">
                  {isId ? "Waktu & Tanggal" : "Timestamp"}
                </th>
                <th className="py-3.5 px-4">
                  {isId ? "Aktor / Admin" : "Actor / Admin"}
                </th>
                <th className="py-3.5 px-4">
                  {isId ? "Aksi Mutasi" : "Action"}
                </th>
                <th className="py-3.5 px-4">
                  {isId ? "Entitas Target" : "Target Entity"}
                </th>
                <th className="py-3.5 px-4">
                  {isId ? "IP & Perangkat" : "IP & Client"}
                </th>
                <th className="py-3.5 px-4 text-center">
                  {isId ? "Diff / Rincian" : "Diff / Details"}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-black/5 dark:divide-white/5">
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="animate-pulse">
                    <td className="py-4 px-4">
                      <div className="h-4 bg-neutral-200 dark:bg-white/10 rounded w-28"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-4 bg-neutral-200 dark:bg-white/10 rounded w-36"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-5 bg-neutral-200 dark:bg-white/10 rounded-full w-20"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-4 bg-neutral-200 dark:bg-white/10 rounded w-48"></div>
                    </td>
                    <td className="py-4 px-4">
                      <div className="h-4 bg-neutral-200 dark:bg-white/10 rounded w-24"></div>
                    </td>
                    <td className="py-4 px-4 text-center">
                      <div className="h-6 bg-neutral-200 dark:bg-white/10 rounded-lg w-16 mx-auto"></div>
                    </td>
                  </tr>
                ))
              ) : logs.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="py-12 text-center text-neutral-500"
                  >
                    <div className="flex flex-col items-center justify-center gap-2">
                      <FontAwesomeIcon
                        icon={faListCheck}
                        className="w-8 h-8 text-neutral-400 opacity-50"
                      />
                      <p className="font-semibold">
                        {isId
                          ? "Tidak ada riwayat log audit yang sesuai."
                          : "No matching audit logs found."}
                      </p>
                      <p className="text-[11px] text-neutral-400">
                        {isId
                          ? "Coba sesuaikan kata kunci pencarian atau filter Anda."
                          : "Try adjusting your search terms or filters."}
                      </p>
                    </div>
                  </td>
                </tr>
              ) : (
                logs.map((log) => {
                  const badge = getActionBadge(log.action);
                  let meta: any = {};
                  try {
                    if (log.metadata) meta = JSON.parse(log.metadata);
                  } catch (e) {}

                  const hasDiff = Boolean(log.diffChanges);
                  const isDeviceMobile = meta.device === "Mobile";

                  return (
                    <tr
                      key={log.id}
                      className="hover:bg-neutral-50/70 dark:hover:bg-white/[0.02] transition-colors"
                    >
                      {/* Timestamp */}
                      <td className="py-3.5 px-4 font-mono text-[11px]">
                        <div className="font-bold text-neutral-900 dark:text-white">
                          {new Date(log.createdAt).toLocaleTimeString("id-ID", {
                            hour: "2-digit",
                            minute: "2-digit",
                            second: "2-digit",
                          })}{" "}
                          WIB
                        </div>
                        <div className="text-[10px] text-neutral-500">
                          {new Date(log.createdAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </div>
                      </td>

                      {/* Actor */}
                      <td className="py-3.5 px-4">
                        <div className="flex items-center gap-2">
                          <div className="w-7 h-7 rounded-full bg-[#0AB600]/15 text-[#0AB600] font-black flex items-center justify-center text-[10px] shrink-0 uppercase border border-[#0AB600]/25">
                            {log.userName ? log.userName.charAt(0) : "A"}
                          </div>
                          <div className="min-w-0">
                            <div className="font-bold text-neutral-900 dark:text-white truncate max-w-[140px]">
                              {log.userName || "Admin Lab"}
                            </div>
                            <div
                              className="text-[10px] text-neutral-500 truncate max-w-[140px]"
                              title={log.userEmail || ""}
                            >
                              {log.userEmail || "-"}
                            </div>
                          </div>
                        </div>
                      </td>

                      {/* Action Badge */}
                      <td className="py-3.5 px-4">
                        <div
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold border ${badge.bg}`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${badge.dot}`}
                          ></span>
                          <span>{log.action}</span>
                        </div>
                      </td>

                      {/* Target Resource */}
                      <td className="py-3.5 px-4">
                        <div className="min-w-0 max-w-[260px]">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="text-[9px] uppercase font-mono px-1.5 py-0.2 rounded bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-400 font-bold">
                              {log.resourceType}
                            </span>
                            {log.resourceId && (
                              <span className="text-[9px] font-mono text-neutral-400 truncate max-w-[80px]">
                                #{log.resourceId.slice(-6)}
                              </span>
                            )}
                          </div>
                          <div
                            className="font-semibold text-neutral-900 dark:text-white truncate text-xs"
                            title={log.resourceTitle || log.description}
                          >
                            {log.resourceTitle || log.description}
                          </div>
                        </div>
                      </td>

                      {/* Client IP & Device */}
                      <td className="py-3.5 px-4 text-[11px] font-mono">
                        <div className="flex items-center gap-1 text-neutral-900 dark:text-neutral-200">
                          <span>{log.ipAddress || "127.0.0.1"}</span>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(log.ipAddress || "", `ip-${log.id}`)
                            }
                            title={isId ? "Salin IP" : "Copy IP"}
                            className="text-neutral-400 hover:text-neutral-600 dark:hover:text-white transition-colors cursor-pointer"
                          >
                            <FontAwesomeIcon
                              icon={
                                copiedKey === `ip-${log.id}` ? faCheck : faCopy
                              }
                              className={`w-2.5 h-2.5 ${copiedKey === `ip-${log.id}` ? "text-[#0AB600]" : ""}`}
                            />
                          </button>
                        </div>
                        <div className="text-[10px] text-neutral-500 flex items-center gap-1">
                          <FontAwesomeIcon
                            icon={isDeviceMobile ? faMobileScreen : faLaptop}
                            className="w-2.5 h-2.5"
                          />
                          <span className="truncate max-w-[120px]">
                            {meta.browser || "Browser"} • {meta.os || "OS"}
                          </span>
                        </div>
                      </td>

                      {/* Actions / View Details */}
                      <td className="py-3.5 px-4 text-center">
                        <button
                          type="button"
                          onClick={() => setSelectedLogForDetail(log)}
                          title={
                            isId
                              ? "Lihat Komparasi Diff & Metadata"
                              : "View Diff & Metadata"
                          }
                          className={`px-2.5 py-1.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                            hasDiff
                              ? "bg-[#0AB600]/10 hover:bg-[#0AB600]/20 text-[#0AB600] border border-[#0AB600]/25"
                              : "bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 text-neutral-700 dark:text-neutral-300"
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={hasDiff ? faCodeCompare : faEye}
                            className="w-3 h-3"
                          />
                          <span>
                            {hasDiff ? "Diff" : isId ? "Detail" : "View"}
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* 5. Pagination Footer */}
        <div className="p-4 border-t border-black/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div>
            {isId ? "Menampilkan" : "Showing"}{" "}
            <span className="font-bold text-neutral-900 dark:text-white">
              {logs.length > 0 ? (page - 1) * limit + 1 : 0}
            </span>{" "}
            -{" "}
            <span className="font-bold text-neutral-900 dark:text-white">
              {Math.min(page * limit, totalCount)}
            </span>{" "}
            {isId ? "dari" : "of"}{" "}
            <span className="font-bold text-neutral-900 dark:text-white">
              {totalCount}
            </span>{" "}
            {isId ? "entri" : "records"}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page <= 1 || isLoading}
              className="px-3 py-1.5 rounded-xl bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed font-bold transition-colors cursor-pointer"
            >
              <FontAwesomeIcon
                icon={faChevronLeft}
                className="w-2.5 h-2.5 mr-1"
              />
              <span>{isId ? "Sebelumnya" : "Prev"}</span>
            </button>

            <span className="px-3 py-1.5 rounded-xl bg-[#0AB600]/10 text-[#0AB600] font-bold font-mono">
              {page} / {totalPages}
            </span>

            <button
              type="button"
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page >= totalPages || isLoading}
              className="px-3 py-1.5 rounded-xl bg-neutral-100 dark:bg-white/5 hover:bg-neutral-200 dark:hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed font-bold transition-colors cursor-pointer"
            >
              <span>{isId ? "Berikutnya" : "Next"}</span>
              <FontAwesomeIcon
                icon={faChevronRight}
                className="w-2.5 h-2.5 ml-1"
              />
            </button>
          </div>
        </div>
      </div>

      {/* 6. Deep Diff & Detail Inspection Modal */}
      <AnimatePresence>
        {selectedLogForDetail && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="w-full max-w-4xl max-h-[90vh] flex flex-col rounded-3xl bg-white dark:bg-[#151515] border border-black/10 dark:border-white/10 shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between bg-neutral-50/50 dark:bg-white/[0.02]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/15 text-[#0AB600] flex items-center justify-center">
                    <FontAwesomeIcon icon={faCodeCompare} className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base sm:text-lg font-black text-neutral-900 dark:text-white flex items-center gap-2">
                      <span>
                        {isId
                          ? "Detail Audit & Komparasi Perubahan"
                          : "Audit Record & Change Diff"}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${getActionBadge(selectedLogForDetail.action).bg}`}
                      >
                        {selectedLogForDetail.action}
                      </span>
                    </h3>
                    <p className="text-xs text-neutral-500 font-mono">
                      Log ID: {selectedLogForDetail.id} •{" "}
                      {new Date(selectedLogForDetail.createdAt).toLocaleString(
                        "id-ID",
                      )}{" "}
                      WIB
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedLogForDetail(null)}
                  className="w-8 h-8 rounded-full bg-neutral-100 dark:bg-white/10 text-neutral-500 hover:text-neutral-900 dark:hover:text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="flex-1 p-5 overflow-y-auto space-y-5 text-xs">
                {/* General Info Card */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 rounded-2xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5">
                  <div>
                    <div className="text-[10px] uppercase font-bold text-neutral-400 mb-0.5">
                      {isId ? "Operator Admin" : "Admin Actor"}
                    </div>
                    <div className="font-bold text-neutral-900 dark:text-white truncate">
                      {selectedLogForDetail.userName || "Admin"}
                    </div>
                    <div className="text-[10px] text-neutral-500 truncate">
                      {selectedLogForDetail.userEmail || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-neutral-400 mb-0.5">
                      {isId ? "Entitas Target" : "Target Entity"}
                    </div>
                    <div className="font-bold text-neutral-900 dark:text-white">
                      {selectedLogForDetail.resourceType}
                    </div>
                    <div className="text-[10px] text-neutral-500 truncate">
                      {selectedLogForDetail.resourceTitle || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-neutral-400 mb-0.5">
                      {isId ? "IP Address & Klien" : "IP & Client"}
                    </div>
                    <div className="font-mono font-bold text-neutral-900 dark:text-white">
                      {selectedLogForDetail.ipAddress || "127.0.0.1"}
                    </div>
                    <div className="text-[10px] text-neutral-500 truncate">
                      {selectedLogForDetail.userAgent || "-"}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] uppercase font-bold text-neutral-400 mb-0.5">
                      {isId ? "Status Integritas" : "Integrity Status"}
                    </div>
                    <div className="inline-flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                      <FontAwesomeIcon
                        icon={faCircleCheck}
                        className="w-3 h-3"
                      />
                      <span>{selectedLogForDetail.status} (Verified)</span>
                    </div>
                  </div>
                </div>

                {/* Description Banner */}
                <div className="p-3.5 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/20 text-[#0AB600] font-medium flex items-center gap-2">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="w-4 h-4 shrink-0"
                  />
                  <span>{selectedLogForDetail.description}</span>
                </div>

                {/* Diff Comparison Table */}
                <div>
                  <h4 className="font-black text-neutral-900 dark:text-white mb-2.5 flex items-center gap-2">
                    <FontAwesomeIcon
                      icon={faCodeCompare}
                      className="text-[#0AB600]"
                    />
                    <span>
                      {isId
                        ? "Matriks Perubahan Bidang Data (Diff Side-by-Side)"
                        : "Field-Level Change Matrix (Diff)"}
                    </span>
                  </h4>

                  {(() => {
                    let diffObject: Record<
                      string,
                      { old: any; new: any }
                    > | null = null;
                    try {
                      if (selectedLogForDetail.diffChanges) {
                        diffObject = JSON.parse(
                          selectedLogForDetail.diffChanges,
                        );
                      }
                    } catch (e) {}

                    if (!diffObject || Object.keys(diffObject).length === 0) {
                      return (
                        <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center text-neutral-500">
                          {isId
                            ? "Tidak ada perbandingan diff langsung (Aksi berupa pembuatan awal, login, atau entri tidak memiliki mutasi komparatif)."
                            : "No comparative diff available (Action is creation, login, or has no prior state)."}
                        </div>
                      );
                    }

                    return (
                      <div className="rounded-2xl border border-black/10 dark:border-white/10 overflow-hidden">
                        <table className="w-full text-left text-xs">
                          <thead>
                            <tr className="bg-neutral-100 dark:bg-white/10 text-neutral-600 dark:text-neutral-300 font-bold">
                              <th className="py-2.5 px-3.5 w-1/4">
                                {isId ? "Nama Kolom / Properti" : "Field Name"}
                              </th>
                              <th className="py-2.5 px-3.5 w-3/8 bg-red-500/10 text-red-600 dark:text-red-400">
                                {isId
                                  ? "Nilai Sebelumnya (Before)"
                                  : "Previous Value"}
                              </th>
                              <th className="py-2.5 px-3.5 w-3/8 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                                {isId ? "Nilai Baru (After)" : "New Value"}
                              </th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-black/5 dark:divide-white/5 font-mono text-[11px]">
                            {Object.entries(diffObject).map(
                              ([field, { old: oldVal, new: newVal }]) => (
                                <tr
                                  key={field}
                                  className="hover:bg-neutral-50 dark:hover:bg-white/[0.02]"
                                >
                                  <td className="py-2.5 px-3.5 font-bold text-neutral-900 dark:text-white bg-neutral-50/50 dark:bg-white/[0.01]">
                                    {field}
                                  </td>
                                  <td className="py-2.5 px-3.5 bg-red-500/5 text-red-600 dark:text-red-300 break-all">
                                    {oldVal === null || oldVal === undefined ? (
                                      <span className="opacity-50 italic">
                                        null
                                      </span>
                                    ) : typeof oldVal === "object" ? (
                                      JSON.stringify(oldVal, null, 1)
                                    ) : (
                                      String(oldVal)
                                    )}
                                  </td>
                                  <td className="py-2.5 px-3.5 bg-emerald-500/5 text-emerald-600 dark:text-emerald-300 break-all font-semibold">
                                    {newVal === null || newVal === undefined ? (
                                      <span className="opacity-50 italic">
                                        null
                                      </span>
                                    ) : typeof newVal === "object" ? (
                                      JSON.stringify(newVal, null, 1)
                                    ) : (
                                      String(newVal)
                                    )}
                                  </td>
                                </tr>
                              ),
                            )}
                          </tbody>
                        </table>
                      </div>
                    );
                  })()}
                </div>

                {/* Raw Metadata JSON */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-black text-neutral-900 dark:text-white flex items-center gap-2">
                      <FontAwesomeIcon
                        icon={faFileCode}
                        className="text-neutral-500"
                      />
                      <span>
                        {isId
                          ? "Metadata & Telemetri Mentah (JSON)"
                          : "Raw Metadata & Telemetry (JSON)"}
                      </span>
                    </h4>
                    <button
                      type="button"
                      onClick={() =>
                        handleCopy(
                          JSON.stringify(selectedLogForDetail, null, 2),
                          "modal-raw-json",
                        )
                      }
                      className="text-xs font-bold text-[#0AB600] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <FontAwesomeIcon
                        icon={copiedKey === "modal-raw-json" ? faCheck : faCopy}
                      />
                      <span>
                        {copiedKey === "modal-raw-json"
                          ? isId
                            ? "Tersalin!"
                            : "Copied!"
                          : isId
                            ? "Salin JSON"
                            : "Copy JSON"}
                      </span>
                    </button>
                  </div>
                  <pre className="p-3.5 rounded-2xl bg-neutral-900 text-neutral-100 font-mono text-[10px] overflow-x-auto max-h-40 border border-neutral-800">
                    {JSON.stringify(selectedLogForDetail, null, 2)}
                  </pre>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-4 border-t border-black/10 dark:border-white/10 flex items-center justify-between bg-neutral-50/50 dark:bg-white/[0.02]">
                <div className="text-[11px] text-neutral-500 flex items-center gap-1.5">
                  <FontAwesomeIcon
                    icon={faShieldHalved}
                    className="text-[#0AB600]"
                  />
                  <span>
                    {isId
                      ? "Log ini dienkripsi & disimpan secara immutable di DB."
                      : "This log is recorded immutably in DB."}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedLogForDetail(null)}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0AB600] hover:bg-[#166000] text-white transition-all cursor-pointer shadow-xs"
                >
                  {isId ? "Tutup" : "Close"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. Retention Policy Purge Modal */}
      <AnimatePresence>
        {isPurgeModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-xs">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151515] border border-black/10 dark:border-white/10 shadow-2xl p-6 space-y-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center">
                  <FontAwesomeIcon icon={faTrashCan} className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-neutral-900 dark:text-white">
                    {isId
                      ? "Pembersihan Kebijakan Retensi Log"
                      : "Log Retention Policy Purge"}
                  </h3>
                  <p className="text-xs text-neutral-500">
                    {isId
                      ? "Hapus riwayat log audit yang melampaui batas retensi."
                      : "Purge audit records exceeding retention threshold."}
                  </p>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-neutral-700 dark:text-neutral-300">
                  {isId
                    ? "Pilih Batas Waktu Retensi:"
                    : "Select Retention Threshold:"}
                </label>
                <CustomSelect
                  value={purgeRetentionDays}
                  onChange={(val) => setPurgeRetentionDays(Number(val))}
                  options={[
                    {
                      value: 30,
                      label: isId
                        ? "Hapus Log Lebih dari 30 Hari"
                        : "Older than 30 Days",
                    },
                    {
                      value: 90,
                      label: isId
                        ? "Hapus Log Lebih dari 90 Hari (3 Bulan)"
                        : "Older than 90 Days (3 Months)",
                    },
                    {
                      value: 180,
                      label: isId
                        ? "Hapus Log Lebih dari 180 Hari (6 Bulan - Rekomendasi)"
                        : "Older than 180 Days (6 Months - Recommended)",
                    },
                    {
                      value: 365,
                      label: isId
                        ? "Hapus Log Lebih dari 365 Hari (1 Tahun)"
                        : "Older than 365 Days (1 Year)",
                    },
                  ]}
                />
              </div>

              <div className="p-3 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-700 dark:text-amber-400 text-xs flex items-start gap-2">
                <FontAwesomeIcon
                  icon={faTriangleExclamation}
                  className="w-4 h-4 mt-0.5 shrink-0"
                />
                <span>
                  {isId
                    ? "Tindakan ini tidak dapat dibatalkan. Tindakan pembersihan ini sendiri akan dicatat ke dalam audit trail."
                    : "This action cannot be undone. The purge operation itself will be logged into the audit trail."}
                </span>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPurgeModalOpen(false)}
                  disabled={isPurging}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-neutral-100 dark:bg-white/10 text-neutral-700 dark:text-neutral-300 hover:bg-neutral-200 dark:hover:bg-white/20 transition-colors cursor-pointer"
                >
                  {isId ? "Batal" : "Cancel"}
                </button>
                <button
                  type="button"
                  onClick={handlePurgeLogs}
                  disabled={isPurging}
                  className="px-4 py-2 rounded-xl text-xs font-bold bg-red-600 hover:bg-red-700 text-white transition-all flex items-center gap-2 cursor-pointer"
                >
                  {isPurging && (
                    <FontAwesomeIcon
                      icon={faRotateRight}
                      className="w-3 h-3 animate-spin"
                    />
                  )}
                  <span>{isId ? "Konfirmasi Hapus" : "Confirm Purge"}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
