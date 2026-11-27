"use client";
import React, { useState, useEffect, useRef, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHouse,
  faArrowRightFromBracket,
  faBarsStaggered,
  faXmark,
  faShieldHalved,
  faGraduationCap,
  faFlask,
  faLock,
  faCode,
  faUser,
  faArrowRight,
  faSpinner,
  faGlobe,
  faCircleCheck,
  faCircleInfo,
  faChevronDown,
  faSearch,
  faBell,
  faFingerprint,
  faSliders,
  faUsersGear,
} from "@fortawesome/free-solid-svg-icons";
import { useAuth, UserRole, getDashboardPath } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import ThemeToggle from "@/components/layout/ThemeToggle";
import LanguageToggle from "@/components/layout/LanguageToggle";
import NotificationDropdown from "@/components/dashboard/NotificationDropdown";
import ErrorDisplay from "@/components/elements/ErrorDisplay";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";
import { AdminFullDashboardSkeleton } from "@/components/dashboard/admin/AdminSkeletons";

export interface NavItem {
  id: string;
  label: string;
  icon: any;
  badge?: string | number;
}

interface DashboardLayoutProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
  currentRoleTitle: string;
  navItems: NavItem[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  headerTitle?: string;
  headerSubtitle?: string;
  researchList?: any[];
  publicationsList?: any[];
  proposalsList?: any[];
  eventsList?: any[];
  newsList?: any[];
  teamList?: any[];
  partnersList?: any[];
  usersList?: any[];
  onSelectItem?: (type: string, item: any, navTab?: string) => void;
}

// Safe substring match helper to prevent runtime crashes on arrays, numbers, objects
function safeMatch(value: any, query: string): boolean {
  if (!value || !query) return false;
  const q = query.toLowerCase();
  if (typeof value === "string") {
    return value.toLowerCase().includes(q);
  }
  if (typeof value === "number") {
    return String(value).toLowerCase().includes(q);
  }
  if (Array.isArray(value)) {
    return value.some((item) => {
      if (typeof item === "string") return item.toLowerCase().includes(q);
      if (typeof item === "number") return String(item).toLowerCase().includes(q);
      if (item && typeof item === "object") {
        return Object.values(item).some((v) => safeMatch(v, q));
      }
      return false;
    });
  }
  if (typeof value === "object") {
    return Object.values(value).some((v) => safeMatch(v, q));
  }
  return false;
}

export default function DashboardLayout({
  children,
  allowedRoles,
  currentRoleTitle,
  navItems,
  activeTab,
  onTabChange,
  headerTitle,
  headerSubtitle,
  researchList = [],
  publicationsList = [],
  proposalsList = [],
  eventsList = [],
  newsList = [],
  teamList = [],
  partnersList = [],
  usersList = [],
  onSelectItem,
}: DashboardLayoutProps) {
  const { user, isAuthenticated, isLoading, logout } = useAuth();
  const { confirm } = useModal();
  const router = useRouter();
  const pathname = usePathname();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedSearchCategory, setSelectedSearchCategory] = useState<string>("ALL");
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileMenuRef.current && !profileMenuRef.current.contains(event.target as Node)) {
        setIsProfileMenuOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Keyboard shortcut listener for global search (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        const searchInput = document.getElementById("admin-global-search");
        if (searchInput) searchInput.focus();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLogout = async () => {
    setIsProfileMenuOpen(false);
    const isConfirmed = await confirm({
      title: "Konfirmasi Keluar",
      message: "Apakah Anda yakin ingin keluar dari sesi akun dasbor STAS-RG?",
      type: "warning",
      confirmText: "Ya, Keluar",
      cancelText: "Batal",
    });
    if (isConfirmed) {
      logout();
      router.push("/login");
    }
  };

  // Group nav items according to design_admin.md specifications
  const groupedNavItems = useMemo(() => {
    const groups: { [key: string]: NavItem[] } = {
      "MENU UTAMA": [],
      "KONTEN & PROGRAM": [],
      "PENGATURAN & AKUN": [],
    };

    navItems.forEach((item) => {
      if (["metrics", "analytics", "research", "projects", "publications"].includes(item.id)) {
        groups["MENU UTAMA"].push(item);
      } else if (["news", "events", "partners", "settings"].includes(item.id)) {
        groups["KONTEN & PROGRAM"].push(item);
      } else if (["users", "account", "audit"].includes(item.id)) {
        groups["PENGATURAN & AKUN"].push(item);
      } else {
        if (!groups["LAINNYA"]) groups["LAINNYA"] = [];
        groups["LAINNYA"].push(item);
      }
    });

    return groups;
  }, [navItems]);

  // Filtered navigation items if user types in search
  const isSearching = searchQuery.trim().length > 0;
  const filteredNavItems = useMemo(() => {
    if (!isSearching) return [];
    const q = searchQuery.toLowerCase();
    return navItems.filter((i) => i.label.toLowerCase().includes(q));
  }, [navItems, searchQuery, isSearching]);



  // Helper for role badge icon & styling strictly within brand palette
  const getRoleBadge = (role: string) => {
    if (role.includes("Admin") || user?.isAdmin) {
      return {
        icon: faShieldHalved,
        label: "Admin Lab",
        bg: "bg-[#0AB600]/15 text-[#0AB600] border-[#0AB600]/30",
      };
    }
    return {
      icon: faUser,
      label: "Anggota / User",
      bg: "bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70 border-black/10 dark:border-white/10",
    };
  };

    // =================== LIVE OMNISEARCH DATABASE INDEXING ===================
  const liveSearchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    const results: {
      id: string;
      type: "research" | "publication" | "proposal" | "event" | "news" | "team" | "partner" | "user" | "nav";
      title: string;
      subtitle?: string;
      badge?: string;
      badgeColor?: string;
      tag?: string;
      rawItem?: any;
      navTab?: string;
    }[] = [];

    // 1. Navigation items
    navItems.forEach((nav) => {
      if (safeMatch(nav.label, q) || safeMatch(nav.id, q)) {
        results.push({
          id: `nav-${nav.id}`,
          type: "nav",
          title: nav.label,
          subtitle: `Buka Modul: ${nav.label}`,
          badge: "Menu",
          badgeColor: "bg-black/10 dark:bg-white/10 text-[#000000]/80 dark:text-[#FFFFFF]/80",
          navTab: nav.id,
        });
      }
    });

    // 2. Research Projects
    researchList.forEach((r) => {
      if (
        safeMatch(r.title, q) ||
        safeMatch(r.titleEn, q) ||
        safeMatch(r.category, q) ||
        safeMatch(r.partner, q) ||
        safeMatch(r.leadAuthor, q) ||
        safeMatch(r.description, q) ||
        safeMatch(r.specs, q) ||
        safeMatch(r.tags, q) ||
        safeMatch(r.standards, q) ||
        safeMatch(r.trl, q) ||
        safeMatch(r.teamMembers, q)
      ) {
        results.push({
          id: `res-${r.id}`,
          type: "research",
          title: r.title || "Proyek Riset",
          subtitle: `${r.category || "Riset"} • Lead: ${r.leadAuthor || "STAS-RG"}${r.partner ? ` • Mitra: ${r.partner}` : ""}`,
          badge: r.trl || "TRL 4",
          badgeColor: "bg-[#0AB600]/10 text-[#0AB600]",
          tag: r.featured ? "Unggulan" : undefined,
          rawItem: r,
          navTab: "research",
        });
      }
    });

    // 3. Publications
    publicationsList.forEach((p) => {
      if (
        safeMatch(p.title, q) ||
        safeMatch(p.authors, q) ||
        safeMatch(p.publisher, q) ||
        safeMatch(p.doi, q) ||
        safeMatch(p.indexation, q) ||
        safeMatch(p.type, q) ||
        safeMatch(p.venue, q) ||
        safeMatch(p.year, q)
      ) {
        results.push({
          id: `pub-${p.id}`,
          type: "publication",
          title: p.title || "Publikasi Ilmiah",
          subtitle: `${p.authors || "Tim Peneliti"} • ${p.publisher || p.venue || "Jurnal"} (${p.year || "-"})`,
          badge: p.indexation || "Scopus",
          badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
          rawItem: p,
          navTab: "publications",
        });
      }
    });

    // 4. Proposals
    proposalsList.forEach((prop) => {
      if (
        safeMatch(prop.trackingCode, q) ||
        safeMatch(prop.fullName, q) ||
        safeMatch(prop.applicantName, q) ||
        safeMatch(prop.institution, q) ||
        safeMatch(prop.organization, q) ||
        safeMatch(prop.email, q) ||
        safeMatch(prop.topic, q) ||
        safeMatch(prop.title, q) ||
        safeMatch(prop.status, q) ||
        safeMatch(prop.type, q) ||
        safeMatch(prop.phone, q)
      ) {
        results.push({
          id: `prop-${prop.id}`,
          type: "proposal",
          title: prop.topic || prop.title || `Pengajuan dari ${prop.fullName || prop.applicantName || "Mitra"}`,
          subtitle: `${prop.fullName || prop.applicantName || "Pemohon"} • ${prop.institution || prop.organization || "Instansi"} • ${prop.trackingCode || ""}`,
          badge: prop.status === "APPROVED" ? "Disetujui" : prop.status === "REJECTED" ? "Ditolak" : "Review",
          badgeColor: prop.status === "APPROVED" ? "bg-[#0AB600]/10 text-[#0AB600]" : prop.status === "REJECTED" ? "bg-red-500/10 text-red-600" : "bg-amber-500/10 text-amber-600",
          rawItem: prop,
          navTab: "proposals",
        });
      }
    });

    // 5. Events / Programs
    eventsList.forEach((ev) => {
      if (
        safeMatch(ev.title, q) ||
        safeMatch(ev.category, q) ||
        safeMatch(ev.speaker, q) ||
        safeMatch(ev.description, q) ||
        safeMatch(ev.status, q) ||
        safeMatch(ev.location, q)
      ) {
        results.push({
          id: `ev-${ev.id}`,
          type: "event",
          title: ev.title || "Program Lab",
          subtitle: `${ev.category || "Program"} • Lead/Speaker: ${ev.speaker || "STAS-RG"}`,
          badge: ev.status === "OPEN" ? "Aktif" : "Selesai",
          badgeColor: "bg-[#0AB600]/10 text-[#0AB600]",
          rawItem: ev,
          navTab: "events",
        });
      }
    });

    // 6. News & Articles
    newsList.forEach((n) => {
      if (
        safeMatch(n.title, q) ||
        safeMatch(n.excerpt, q) ||
        safeMatch(n.content, q) ||
        safeMatch(n.category, q) ||
        safeMatch(n.author, q) ||
        safeMatch(n.slug, q)
      ) {
        results.push({
          id: `news-${n.id}`,
          type: "news",
          title: n.title || "Berita Lab",
          subtitle: `${n.author || "Redaksi"} • Kategori: ${n.category || "Wawasan"}`,
          badge: n.isPublished ? "Terbit" : "Draf",
          badgeColor: n.isPublished ? "bg-[#0AB600]/10 text-[#0AB600]" : "bg-black/10 dark:bg-white/10 text-[#000000]/60",
          rawItem: n,
          navTab: "news",
        });
      }
    });

    // 7. Team Members
    teamList.forEach((t) => {
      if (
        safeMatch(t.name, q) ||
        safeMatch(t.role, q) ||
        safeMatch(t.bio, q) ||
        safeMatch(t.category, q) ||
        safeMatch(t.email, q) ||
        safeMatch(t.expertise, q) ||
        safeMatch(t.education, q) ||
        safeMatch(t.awards, q)
      ) {
        results.push({
          id: `team-${t.id}`,
          type: "team",
          title: t.name || "Anggota Tim",
          subtitle: `${t.role || "Peneliti"} • ${t.category || "Peneliti"}`,
          badge: t.category || "Tim",
          badgeColor: "bg-purple-500/10 text-purple-600 dark:text-purple-400",
          rawItem: t,
          navTab: "team",
        });
      }
    });

    // 8. Partners
    partnersList.forEach((part) => {
      if (
        safeMatch(part.name, q) ||
        safeMatch(part.category, q) ||
        safeMatch(part.partnershipType, q) ||
        safeMatch(part.description, q)
      ) {
        results.push({
          id: `part-${part.id}`,
          type: "partner",
          title: part.name || "Mitra",
          subtitle: `${part.category || "Mitra"} • ${part.partnershipType || "Strategis"}`,
          badge: part.category || "Mitra",
          badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
          rawItem: part,
          navTab: "partners",
        });
      }
    });

    // 9. Users
    usersList.forEach((u) => {
      if (
        safeMatch(u.name, q) ||
        safeMatch(u.username, q) ||
        safeMatch(u.email, q) ||
        safeMatch(u.role, q) ||
        safeMatch(u.nimNip, q) ||
        safeMatch(u.institution, q) ||
        safeMatch(u.phone, q)
      ) {
        results.push({
          id: `user-${u.id}`,
          type: "user",
          title: u.name || "Pengguna",
          subtitle: `${u.email} • ${u.role}${u.institution ? ` • ${u.institution}` : ""}`,
          badge: u.isApproved ? "Aktif" : "Pending",
          badgeColor: u.isApproved ? "bg-[#0AB600]/10 text-[#0AB600]" : "bg-amber-500/10 text-amber-600",
          rawItem: u,
          navTab: "users",
        });
      }
    });

    return results;
  }, [
    searchQuery,
    researchList,
    publicationsList,
    proposalsList,
    eventsList,
    newsList,
    teamList,
    partnersList,
    usersList,
    navItems,
  ]);

  const filteredLiveResults = useMemo(() => {
    if (selectedSearchCategory === "ALL") return liveSearchResults;
    return liveSearchResults.filter((r) => r.type === selectedSearchCategory);
  }, [liveSearchResults, selectedSearchCategory]);

  const liveCategoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: liveSearchResults.length,
      research: 0,
      publication: 0,
      proposal: 0,
      event: 0,
      news: 0,
      team: 0,
      partner: 0,
      user: 0,
      nav: 0,
    };
    liveSearchResults.forEach((r) => {
      if (counts[r.type] !== undefined) counts[r.type]++;
    });
    return counts;
  }, [liveSearchResults]);

  const handleSelectLiveItem = (type: string, rawItem: any, navTab?: string) => {
    if (onSelectItem) {
      onSelectItem(type, rawItem, navTab);
    } else if (navTab) {
      onTabChange(navTab);
    }
    setSearchQuery("");
    setIsSearchFocused(false);
  };

    const roleStyle = getRoleBadge(user?.role || "");

  // 1. Loading State (Full Dashboard Skeleton)
  if (isLoading) {
    return <AdminFullDashboardSkeleton />;
  }

  // 2. Unauthenticated Guard (Error 401)
  if (!isAuthenticated || !user) {
    return <ErrorDisplay code="401" showHeaderFooter />;
  }

  // 3. Role Protection Guard (Error 403)
  const isRoleAllowed = allowedRoles.includes(user.role);

  if (!isRoleAllowed) {
    const correctPath = getDashboardPath(user.role);

    return (
      <ErrorDisplay
        code="403"
        showHeaderFooter
        description={`Halaman ini khusus untuk ${currentRoleTitle}. Akun Anda saat ini terdaftar sebagai ${user.role}.`}
        actionButtons={
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <Link
              href={correctPath}
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm shadow-[#0AB600]/20"
            >
              <span>Buka Dasbor Saya ({user.role})</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-bold text-slate-800 dark:text-slate-200 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all hover:scale-105 active:scale-95 border border-slate-200 dark:border-slate-800 cursor-pointer"
            >
              <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5" />
              <span>Kembali ke Beranda</span>
            </Link>
          </div>
        }
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] transition-colors selection:bg-[#0AB600]/20 selection:text-[#0AB600] font-sans">
      {/* Mobile Sidebar Overlay Backdrop */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-xs lg:hidden"
        />
      )}

      {/* Main Screen Layout Container */}
      <div className="flex-1 flex min-h-screen">
        {/* ========================================================= */}
        {/* 1. SIDEBAR NAVIGATION (280px Fixed, Flat Border, Zero Shadow) */}
        {/* ========================================================= */}
        <aside
          className={`fixed top-0 bottom-0 left-0 z-50 w-72 bg-[#FFFFFF] dark:bg-[#000000] border-r border-black/10 dark:border-white/10 flex flex-col justify-between overflow-hidden transition-transform duration-300 lg:translate-x-0 ${
            isSidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          <div className="overflow-y-auto flex-1 no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden flex flex-col">
            {/* Brand Header */}
            <div className="p-5 border-b border-black/10 dark:border-white/10 flex items-center justify-between shrink-0">
              <Link href="/" className="flex items-center gap-3">
                <Image
                  src="/assets/images/stas.png"
                  width={116}
                  height={28}
                  alt="STAS-RG Logo"
                  className="object-contain dark:brightness-110"
                />
              </Link>
              <button
                onClick={() => setIsSidebarOpen(false)}
                className="lg:hidden p-2 text-[#000000]/50 hover:text-[#000000] dark:text-[#FFFFFF]/50 dark:hover:text-[#FFFFFF] rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                title="Tutup Menu"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>

            {/* Nav Items List: Categorized & Grouped */}
            <div className="p-4 space-y-4 flex-1">
              {isSearching ? (
                /* Search Results View in Sidebar */
                <div className="space-y-1">
                  <div className="flex items-center justify-between px-3 py-1">
                    <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#000000]/60 dark:text-[#FFFFFF]/60">
                      Hasil Pencarian
                    </p>
                    <button
                      onClick={() => setSearchQuery("")}
                      className="text-[10px] font-bold text-[#0AB600] hover:underline cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                  {filteredNavItems.length === 0 ? (
                    <div className="p-4 text-center text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                      Modul tidak ditemukan
                    </div>
                  ) : (
                    filteredNavItems.map((item) => {
                      const isActive = activeTab === item.id;
                      return (
                        <button
                          key={item.id}
                          onClick={() => {
                            onTabChange(item.id);
                            setIsSidebarOpen(false);
                            setSearchQuery("");
                          }}
                          className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                            isActive
                              ? "bg-[#0AB600] text-[#FFFFFF] font-bold"
                              : "text-[#000000]/85 dark:text-[#FFFFFF]/85 hover:bg-black/5 dark:hover:bg-white/5"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <FontAwesomeIcon
                              icon={item.icon}
                              className={`w-4 h-4 ${isActive ? "text-[#FFFFFF]" : "text-[#0AB600]"}`}
                            />
                            <span>{item.label}</span>
                          </div>
                        </button>
                      );
                    })
                  )}
                </div>
              ) : (
                /* Standard Grouped Navigation View */
                Object.entries(groupedNavItems).map(([groupTitle, items]) => {
                  if (items.length === 0) return null;
                  return (
                    <div key={groupTitle} className="space-y-1">
                      <p className="text-[10px] font-extrabold uppercase tracking-widest text-[#000000]/60 dark:text-[#FFFFFF]/60 px-3 py-1">
                        {groupTitle}
                      </p>
                      {items.map((item) => {
                        const isActive = activeTab === item.id;
                        return (
                          <button
                            key={item.id}
                            onClick={() => {
                              onTabChange(item.id);
                              setIsSidebarOpen(false);
                            }}
                            className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all cursor-pointer ${
                              isActive
                                ? "bg-[#0AB600] text-[#FFFFFF] font-bold"
                                : "text-[#000000]/85 dark:text-[#FFFFFF]/85 hover:bg-black/5 dark:hover:bg-white/5 hover:text-[#000000] dark:hover:text-[#FFFFFF]"
                            }`}
                          >
                            <div className="flex items-center gap-3 min-w-0">
                              <FontAwesomeIcon
                                icon={item.icon}
                                className={`w-4 h-4 shrink-0 ${
                                  isActive
                                    ? "text-[#FFFFFF]"
                                    : "text-[#000000]/60 dark:text-[#FFFFFF]/60"
                                }`}
                              />
                              <span className="truncate">{item.label}</span>
                            </div>

                            {item.badge && (
                              <span
                                className={`px-2 py-0.5 text-[10px] font-bold rounded-full shrink-0 ${
                                  isActive
                                    ? "bg-white/20 text-white"
                                    : "bg-[#0AB600]/15 text-[#0AB600] border border-[#0AB600]/30"
                                }`}
                              >
                                {item.badge}
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  );
                })
              )}
            </div>
          </div>

          {/* User Profile Card at Bottom of Sidebar (Flat Border, Zero Shadow) */}
          <div className="p-4 border-t border-black/10 dark:border-white/10 shrink-0 bg-black/[0.01] dark:bg-white/[0.01]">
            <button
              type="button"
              onClick={() => {
                onTabChange("account");
                setIsSidebarOpen(false);
              }}
              className="w-full flex items-center gap-3 p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 hover:border-[#0AB600]/50 transition-colors group cursor-pointer text-left"
            >
              <div className="w-9 h-9 rounded-2xl bg-[#0AB600] text-white flex items-center justify-center font-bold text-xs shrink-0 overflow-hidden border border-white/20">
                {user.avatar ? (
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={36}
                    height={36}
                    unoptimized
                    className="object-cover w-full h-full"
                  />
                ) : (
                  <span>{user.name.charAt(0).toUpperCase()}</span>
                )}
              </div>
              <div className="min-w-0 flex-1">
                <h4 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] truncate group-hover:text-[#0AB600] transition-colors">
                  {user.name}
                </h4>
                <div
                  className={`inline-flex items-center gap-1 px-2 py-0.5 mt-0.5 rounded-full text-[9px] font-bold border ${roleStyle.bg}`}
                >
                  <FontAwesomeIcon icon={roleStyle.icon} className="w-2 h-2" />
                  <span className="truncate">{roleStyle.label}</span>
                </div>
              </div>
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0 lg:pl-72">
          {/* ========================================================= */}
          {/* 2. TOPBAR HEADER (Sticky 64px, Flat Border, TailAdmin)    */}
          {/* ========================================================= */}
          <header className="sticky top-0 z-30 h-16 bg-[#FFFFFF]/90 dark:bg-[#000000]/90 backdrop-blur-md border-b border-black/10 dark:border-white/10 px-4 sm:px-6 lg:px-8 flex items-center justify-between transition-colors">
            {/* Left: Mobile Toggle & Global Search Command Bar */}
            <div className="flex items-center gap-3 min-w-0 flex-1 max-w-xl">
              <button
                onClick={() => setIsSidebarOpen(true)}
                className="lg:hidden p-2 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl border border-black/10 dark:border-white/10 transition-colors cursor-pointer shrink-0"
                title="Buka Menu"
              >
                <FontAwesomeIcon icon={faBarsStaggered} className="w-4 h-4" />
              </button>

              {/* Global Omnisearch Bar with Live Floating Results Dropdown */}
              <div ref={searchContainerRef} className="relative w-full max-w-sm sm:max-w-md">
                <div className="relative">
                  <FontAwesomeIcon
                    icon={faSearch}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#0AB600]"
                  />
                  <input
                    id="admin-global-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setIsSearchFocused(true);
                    }}
                    onFocus={() => setIsSearchFocused(true)}
                    placeholder="Cari semua data riset, proposal, user... (⌘K)"
                    className="w-full pl-9 pr-16 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/50 dark:placeholder:text-[#FFFFFF]/50 focus:outline-none focus:border-[#0AB600] transition-all"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setIsSearchFocused(false);
                      }}
                      className="absolute right-9 top-1/2 -translate-y-1/2 p-1 text-[#000000]/40 dark:text-[#FFFFFF]/40 hover:text-[#000000] dark:hover:text-white cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faXmark} className="w-3 h-3" />
                    </button>
                  )}
                  <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[9px] font-bold font-mono bg-black/10 dark:bg-white/10 text-[#000000]/60 dark:text-[#FFFFFF]/60 rounded-md border border-black/10 dark:border-white/10 hidden sm:inline-block pointer-events-none">
                    ⌘K
                  </kbd>
                </div>

                {/* Floating Results Dropdown Panel */}
                {isSearchFocused && searchQuery.trim().length > 0 && (
                  <div className="absolute left-0 top-full mt-2 w-[calc(100vw-2rem)] sm:w-[540px] md:w-[600px] max-h-[480px] bg-white dark:bg-[#000000] border border-black/10 dark:border-white/15 rounded-3xl shadow-2xl z-50 overflow-hidden flex flex-col animate-in fade-in slide-in-from-top-2 duration-150">
                    {/* Category Filter Chips */}
                    <div className="flex items-center gap-1.5 p-2.5 px-3.5 border-b border-black/5 dark:border-white/5 overflow-x-auto no-scrollbar bg-black/[0.02] dark:bg-white/[0.02]">
                      {[
                        { id: "ALL", label: "Semua", count: liveCategoryCounts.ALL },
                        { id: "research", label: "Riset", count: liveCategoryCounts.research },
                        { id: "publication", label: "Publikasi", count: liveCategoryCounts.publication },
                        { id: "proposal", label: "Kerjasama", count: liveCategoryCounts.proposal },
                        { id: "event", label: "Program", count: liveCategoryCounts.event },
                        { id: "news", label: "Berita", count: liveCategoryCounts.news },
                        { id: "team", label: "Tim", count: liveCategoryCounts.team },
                        { id: "partner", label: "Mitra", count: liveCategoryCounts.partner },
                        { id: "user", label: "User", count: liveCategoryCounts.user },
                        { id: "nav", label: "Menu", count: liveCategoryCounts.nav },
                      ].map((cat) => (
                        <button
                          key={cat.id}
                          type="button"
                          onClick={() => setSelectedSearchCategory(cat.id)}
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[11px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                            selectedSearchCategory === cat.id
                              ? "bg-[#0AB600] text-white shadow-xs"
                              : "bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/10 dark:hover:bg-white/10"
                          }`}
                        >
                          <span>{cat.label}</span>
                          <span className="text-[9px] opacity-75">({cat.count})</span>
                        </button>
                      ))}
                    </div>

                    {/* Results List */}
                    <div className="flex-1 overflow-y-auto p-3 space-y-1.5 max-h-[350px]">
                      {filteredLiveResults.length === 0 ? (
                        <div className="text-center py-8 space-y-1 text-xs text-[#000000]/50 dark:text-[#FFFFFF]/50">
                          <p className="font-bold">Tidak ada data yang cocok dengan &ldquo;{searchQuery}&rdquo;</p>
                          <p className="text-[11px]">Cari judul riset, nama mitra, nama peneliti, atau email.</p>
                        </div>
                      ) : (
                        filteredLiveResults.map((item) => (
                          <div
                            key={item.id}
                            onClick={() => handleSelectLiveItem(item.type, item.rawItem, item.navTab)}
                            className="p-3 rounded-2xl hover:bg-[#0AB600]/10 dark:hover:bg-[#0AB600]/15 transition-all cursor-pointer flex items-center justify-between gap-3 group border border-transparent hover:border-[#0AB600]/30"
                          >
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 mb-0.5">
                                {item.badge && (
                                  <span className={`text-[9px] font-extrabold px-2 py-0.2 rounded-full ${item.badgeColor || "bg-[#0AB600]/10 text-[#0AB600]"}`}>
                                    {item.badge}
                                  </span>
                                )}
                                {item.tag && (
                                  <span className="text-[9px] font-bold px-2 py-0.2 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                    {item.tag}
                                  </span>
                                )}
                              </div>
                              <h5 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] truncate group-hover:text-[#0AB600] transition-colors">
                                {item.title}
                              </h5>
                              {item.subtitle && (
                                <p className="text-[10px] text-[#000000]/60 dark:text-[#FFFFFF]/60 truncate">
                                  {item.subtitle}
                                </p>
                              )}
                            </div>

                            <span className="text-[11px] font-bold text-[#0AB600] shrink-0 opacity-0 group-hover:opacity-100 transition-opacity">
                              Buka &rarr;
                            </span>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Footer Info */}
                    <div className="p-2.5 px-4 border-t border-black/5 dark:border-white/5 bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
                      <span>Ditemukan {filteredLiveResults.length} hasil</span>
                      <span>Klik untuk membuka modul</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Right: Public Web Link, Theme, Language, Notification Bell, User Capsule */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 hover:border-[#0AB600] transition-colors cursor-pointer"
                title="Buka Website Publik"
              >
                <FontAwesomeIcon icon={faGlobe} className="w-3 h-3 text-[#0AB600]" />
                <span className="hidden md:inline">Portal Publik</span>
              </Link>

              <ThemeToggle />
              <LanguageToggle />

              {/* Functional Notification Center Dropdown */}
              <NotificationDropdown onTabChange={onTabChange} />

              <div className="h-5 w-px bg-black/10 dark:bg-white/10 mx-0.5" />

              {/* Profile Capsule Dropdown Trigger */}
              <div className="relative" ref={profileMenuRef}>
                <button
                  onClick={() => setIsProfileMenuOpen(!isProfileMenuOpen)}
                  className="flex items-center gap-2 pl-1.5 pr-2.5 sm:pl-2 sm:pr-3 py-1 rounded-full border border-black/10 dark:border-white/10 bg-black/5 dark:bg-white/5 hover:border-[#0AB600]/50 transition-all cursor-pointer"
                  title="Menu Profil Akun"
                >
                  <div className="w-7 h-7 rounded-full bg-[#0AB600] text-white flex items-center justify-center font-bold text-[10px] overflow-hidden shrink-0 border border-white/20">
                    {user.avatar ? (
                      <Image
                        src={user.avatar}
                        alt={user.name}
                        width={28}
                        height={28}
                        unoptimized
                        className="object-cover w-full h-full"
                      />
                    ) : (
                      <span>{user.name.charAt(0).toUpperCase()}</span>
                    )}
                  </div>
                  <span className="hidden sm:inline-block text-xs font-bold text-[#000000] dark:text-[#FFFFFF] max-w-[110px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                    <FontAwesomeIcon
                      icon={faChevronDown}
                      className={`w-2.5 h-2.5 text-[#000000]/40 dark:text-[#FFFFFF]/40 transition-transform duration-200 ${
                        isProfileMenuOpen ? "rotate-180 text-[#000000] dark:text-[#FFFFFF]" : ""
                      }`}
                    />
                </button>

                {/* Dropdown Menu (Flat border, zero drop shadow) */}
                <AnimatePresence>
                  {isProfileMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-64 rounded-3xl bg-[#FFFFFF] dark:bg-[#000000] border border-black/10 dark:border-white/10 p-2 z-50 overflow-hidden shadow-none"
                    >
                      {/* User Info Header */}
                      <div className="p-3 border-b border-black/10 dark:border-white/10 mb-1">
                        <p className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] truncate">
                          {user.name}
                        </p>
                        <p className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 truncate mb-1.5">
                          {user.email}
                        </p>
                        <div
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[9px] font-bold border ${roleStyle.bg}`}
                        >
                          <FontAwesomeIcon icon={roleStyle.icon} className="w-2 h-2" />
                          <span className="truncate">{roleStyle.label}</span>
                        </div>
                      </div>

                      {/* Menu Items */}
                      <button
                        type="button"
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          onTabChange("account");
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors text-left cursor-pointer"
                      >
                        <FontAwesomeIcon icon={faFingerprint} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                        <span>Profil & Keamanan Passkey</span>
                      </button>

                      <Link
                        href="/"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors"
                      >
                        <FontAwesomeIcon icon={faHouse} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                        <span>Halaman Beranda Lab</span>
                      </Link>

                      <Link
                        href="/research"
                        onClick={() => setIsProfileMenuOpen(false)}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl transition-colors"
                      >
                        <FontAwesomeIcon icon={faFlask} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                        <span>Katalog Riset Terapan</span>
                      </Link>

                      <button
                        onClick={() => {
                          setIsProfileMenuOpen(false);
                          handleLogout();
                        }}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-500/10 rounded-2xl transition-colors mt-1 border-t border-black/10 dark:border-white/10 text-left cursor-pointer"
                      >
                        <FontAwesomeIcon icon={faArrowRightFromBracket} className="w-3.5 h-3.5" />
                        <span>Keluar Akun (Logout)</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </header>

          {/* ========================================================= */}
          {/* 3. MAIN DASHBOARD CONTENT (Flat & Responsive)            */}
          {/* ========================================================= */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {children}
          </main>

          {/* ========================================================= */}
          {/* 4. DASHBOARD FOOTER (Flat Border, Live System Heartbeat)  */}
          {/* ========================================================= */}
          <footer className="border-t border-black/10 dark:border-white/10 bg-[#FFFFFF]/60 dark:bg-[#000000]/60 px-4 sm:px-6 lg:px-8 py-4 transition-colors">
            <div className="max-w-7xl mx-auto flex items-center justify-center sm:justify-between text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
              <span>© 2026 Center of Excellence STAS-RG • Fakultas Ilmu Terapan, Telkom University</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}

