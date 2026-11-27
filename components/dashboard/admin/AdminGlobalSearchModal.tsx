"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faSearch,
  faXmark,
  faFlask,
  faBookOpen,
  faHandshake,
  faCalendarDays,
  faNewspaper,
  faUserGroup,
  faBuilding,
  faUsers,
  faSliders,
  faArrowRight,
  faLayerGroup,
  faAward,
  faShieldHalved,
  faEnvelope,
  faFingerprint,
} from "@fortawesome/free-solid-svg-icons";

export interface SearchDataItem {
  id: string;
  type:
    | "research"
    | "publication"
    | "event"
    | "news"
    | "partner"
    | "user"
    | "nav";
  title: string;
  subtitle?: string;
  badge?: string;
  badgeColor?: string;
  tag?: string;
  rawItem?: any;
  navTab?: string;
}

interface AdminGlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  researchList: any[];
  publicationsList: any[];
  eventsList: any[];
  newsList: any[];
  partnersList: any[];
  usersList: any[];
  navItems: { id: string; label: string; icon: any }[];
  onSelectItem: (type: string, item: any, navTab?: string) => void;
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

export default function AdminGlobalSearchModal({
  isOpen,
  onClose,
  researchList,
  publicationsList,
  eventsList,
  newsList,
  partnersList,
  usersList,
  navItems,
  onSelectItem,
}: AdminGlobalSearchModalProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setQuery("");
      setSelectedCategory("ALL");
    }
  }, [isOpen]);

  // Global Keyboard listener for Escape & Shortcut
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

    // Build searchable index across all database entities
  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    const results: SearchDataItem[] = [];

    // 1. Navigation items
    navItems.forEach((nav) => {
      if (!q || safeMatch(nav.label, q) || safeMatch(nav.id, q)) {
        results.push({
          id: `nav-${nav.id}`,
          type: "nav",
          title: nav.label,
          subtitle: `Buka Halaman Modul: ${nav.label}`,
          badge: "Menu Admin",
          badgeColor: "bg-black/10 dark:bg-white/10 text-[#000000]/80 dark:text-[#FFFFFF]/80",
          navTab: nav.id,
        });
      }
    });

    // 2. Research Projects
    researchList.forEach((r) => {
      const match =
        !q ||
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
        safeMatch(r.teamMembers, q);

      if (match) {
        results.push({
          id: `res-${r.id}`,
          type: "research",
          title: r.title || "Proyek Riset",
          subtitle: `${r.category || "Riset"} • Lead: ${r.leadAuthor || "STAS-RG"}${
            r.partner ? ` • Mitra: ${r.partner}` : ""
          }`,
          badge: r.trl || "TRL 4",
          badgeColor: "bg-[#0AB600]/10 text-[#0AB600]",
          tag: r.featured ? "Unggulan Beranda" : undefined,
          rawItem: r,
          navTab: "research",
        });
      }
    });

    // 3. Publications
    publicationsList.forEach((p) => {
      const match =
        !q ||
        safeMatch(p.title, q) ||
        safeMatch(p.authors, q) ||
        safeMatch(p.publisher, q) ||
        safeMatch(p.doi, q) ||
        safeMatch(p.indexation, q) ||
        safeMatch(p.type, q) ||
        safeMatch(p.venue, q) ||
        safeMatch(p.year, q);

      if (match) {
        results.push({
          id: `pub-${p.id}`,
          type: "publication",
          title: p.title || "Publikasi Ilmiah",
          subtitle: `${p.authors || "Peneliti"} • ${p.publisher || p.venue || "Jurnal"} (${p.year || "-"})`,
          badge: p.indexation || "Scopus",
          badgeColor: "bg-blue-500/10 text-blue-600 dark:text-blue-400",
          rawItem: p,
          navTab: "publications",
        });
      }
    });

    // 4. Programs / Events
    eventsList.forEach((ev) => {
      const match =
        !q ||
        safeMatch(ev.title, q) ||
        safeMatch(ev.category, q) ||
        safeMatch(ev.speaker, q) ||
        safeMatch(ev.description, q) ||
        safeMatch(ev.location, q) ||
        safeMatch(ev.status, q);

      if (match) {
        results.push({
          id: `ev-${ev.id}`,
          type: "event",
          title: ev.title || "Program Lab",
          subtitle: `Kategori: ${ev.category || "Program"} • Pembicara/Lead: ${ev.speaker || "STAS-RG"}`,
          badge: ev.status === "OPEN" ? "Aktif" : "Selesai",
          badgeColor: "bg-[#0AB600]/10 text-[#0AB600]",
          rawItem: ev,
          navTab: "events",
        });
      }
    });

    // 5. News & Articles
    newsList.forEach((n) => {
      const match =
        !q ||
        safeMatch(n.title, q) ||
        safeMatch(n.excerpt, q) ||
        safeMatch(n.content, q) ||
        safeMatch(n.category, q) ||
        safeMatch(n.author, q) ||
        safeMatch(n.slug, q);

      if (match) {
        results.push({
          id: `news-${n.id}`,
          type: "news",
          title: n.title || "Berita Lab",
          subtitle: `Penulis: ${n.author || "Redaksi"} • Kategori: ${n.category || "Wawasan"}`,
          badge: n.isPublished ? "Terbit" : "Draf",
          badgeColor: n.isPublished
            ? "bg-[#0AB600]/10 text-[#0AB600]"
            : "bg-black/10 dark:bg-white/10 text-[#000000]/60",
          rawItem: n,
          navTab: "news",
        });
      }
    });

    // 6. Partners
    partnersList.forEach((part) => {
      const match =
        !q ||
        safeMatch(part.name, q) ||
        safeMatch(part.category, q) ||
        safeMatch(part.partnershipType, q) ||
        safeMatch(part.description, q);

      if (match) {
        results.push({
          id: `part-${part.id}`,
          type: "partner",
          title: part.name || "Mitra",
          subtitle: `Kategori: ${part.category || "Mitra"} • Tipe: ${part.partnershipType || "Strategis"}`,
          badge: part.category || "Mitra",
          badgeColor: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
          rawItem: part,
          navTab: "partners",
        });
      }
    });

    // 7. Users
    usersList.forEach((u) => {
      const match =
        !q ||
        safeMatch(u.name, q) ||
        safeMatch(u.username, q) ||
        safeMatch(u.email, q) ||
        safeMatch(u.role, q) ||
        safeMatch(u.nimNip, q) ||
        safeMatch(u.institution, q) ||
        safeMatch(u.phone, q);

      if (match) {
        results.push({
          id: `user-${u.id}`,
          type: "user",
          title: u.name || "Pengguna",
          subtitle: `${u.email} • ${u.role}${u.institution ? ` • ${u.institution}` : ""}`,
          badge: u.isApproved ? "Aktif" : "Pending",
          badgeColor: u.isApproved
            ? "bg-[#0AB600]/10 text-[#0AB600]"
            : "bg-amber-500/10 text-amber-600 dark:text-amber-400",
          rawItem: u,
          navTab: "users",
        });
      }
    });

    return results;
  }, [
    query,
    researchList,
    publicationsList,
    eventsList,
    newsList,
    partnersList,
    usersList,
    navItems,
  ]);

  // Filter by category
  const filteredResults = useMemo(() => {
    if (selectedCategory === "ALL") return searchResults;
    return searchResults.filter((r) => r.type === selectedCategory);
  }, [searchResults, selectedCategory]);

  // Counts per category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {
      ALL: searchResults.length,
      research: 0,
      publication: 0,
      event: 0,
      news: 0,
      partner: 0,
      user: 0,
      nav: 0,
    };
    searchResults.forEach((r) => {
      if (counts[r.type] !== undefined) counts[r.type]++;
    });
    return counts;
  }, [searchResults]);

  if (!isOpen) return null;

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "research":
        return faFlask;
      case "publication":
        return faBookOpen;
      case "event":
        return faCalendarDays;
      case "news":
        return faNewspaper;
      case "partner":
        return faBuilding;
      case "user":
        return faUsers;
      default:
        return faShieldHalved;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4 pb-6 overflow-y-auto">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/70 dark:bg-black/85 backdrop-blur-md transition-opacity animate-in fade-in"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-3xl rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/15 shadow-2xl overflow-hidden z-10 flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
        {/* Search Header Bar */}
        <div className="relative p-4 sm:p-5 border-b border-black/10 dark:border-white/10 flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center shrink-0">
            <FontAwesomeIcon icon={faSearch} className="w-4 h-4" />
          </div>

          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari riset, publikasi, berita, program, mitra, pengguna... (Ctrl+K)"
            className="flex-1 bg-transparent text-sm sm:text-base font-bold text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 focus:outline-none"
          />

          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              className="p-2 text-[#000000]/40 dark:text-[#FFFFFF]/40 hover:text-[#000000] dark:hover:text-white cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
            </button>
          )}

          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1.5 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 transition-all cursor-pointer"
          >
            ESC
          </button>
        </div>

        {/* Category Pills Filter */}
        <div className="flex items-center gap-1.5 p-3 px-4 sm:px-5 border-b border-black/5 dark:border-white/5 overflow-x-auto no-scrollbar bg-black/[0.02] dark:bg-white/[0.02]">
          {[
            { id: "ALL", label: "Semua Data", count: categoryCounts.ALL },
            { id: "research", label: "Riset", count: categoryCounts.research },
            { id: "publication", label: "Publikasi", count: categoryCounts.publication },
            { id: "event", label: "Program", count: categoryCounts.event },
            { id: "news", label: "Berita", count: categoryCounts.news },
            { id: "partner", label: "Mitra", count: categoryCounts.partner },
            { id: "user", label: "Pengguna", count: categoryCounts.user },
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                selectedCategory === cat.id
                  ? "bg-[#0AB600] text-white shadow-xs"
                  : "bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/10 dark:hover:bg-white/10"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-md ${
                  selectedCategory === cat.id
                    ? "bg-black/20 text-white"
                    : "bg-black/10 dark:bg-white/10 text-[#000000]/60 dark:text-[#FFFFFF]/60"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-2.5">
          {filteredResults.length === 0 ? (
            <div className="text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 text-[#000000]/30 dark:text-[#FFFFFF]/30 flex items-center justify-center mx-auto">
                <FontAwesomeIcon icon={faSearch} className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60">
                Tidak ada data yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
              </p>
              <p className="text-[11px] text-[#000000]/40 dark:text-[#FFFFFF]/40">
                Coba gunakan kata kunci lain seperti judul riset, nama mitra, atau kode tracking.
              </p>
            </div>
          ) : (
            filteredResults.map((item) => {
              const icon = getTypeIcon(item.type);
              return (
                <div
                  key={item.id}
                  onClick={() => {
                    onSelectItem(item.type, item.rawItem, item.navTab);
                    onClose();
                  }}
                  className="p-3.5 sm:p-4 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600]/10 dark:hover:bg-[#0AB600]/15 border border-transparent hover:border-[#0AB600]/40 transition-all cursor-pointer flex items-center justify-between gap-4 group"
                >
                  <div className="flex items-center gap-3.5 min-w-0 flex-1">
                    <div className="w-9 h-9 rounded-2xl bg-white dark:bg-black text-[#0AB600] flex items-center justify-center shrink-0 border border-black/10 dark:border-white/10 group-hover:scale-105 transition-transform">
                      <FontAwesomeIcon icon={icon} className="w-4 h-4" />
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        {item.badge && (
                          <span
                            className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                              item.badgeColor || "bg-[#0AB600]/10 text-[#0AB600]"
                            }`}
                          >
                            {item.badge}
                          </span>
                        )}
                        {item.tag && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            {item.tag}
                          </span>
                        )}
                      </div>
                      <h4 className="text-xs sm:text-sm font-bold text-[#000000] dark:text-[#FFFFFF] truncate group-hover:text-[#0AB600] transition-colors">
                        {item.title}
                      </h4>
                      {item.subtitle && (
                        <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="hidden sm:inline-block text-[11px] font-bold text-[#0AB600] opacity-0 group-hover:opacity-100 transition-opacity">
                      Buka &rarr;
                    </span>
                    <FontAwesomeIcon
                      icon={faArrowRight}
                      className="w-3.5 h-3.5 text-[#0AB600] group-hover:translate-x-1 transition-transform"
                    />
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer info */}
        <div className="p-3 px-5 border-t border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
          <span>Menampilkan {filteredResults.length} dari {searchResults.length} entitas database</span>
          <span className="hidden sm:inline">Tekan <kbd className="px-1.5 py-0.5 rounded bg-black/10 dark:bg-white/10 text-[9px] font-mono">ESC</kbd> untuk menutup</span>
        </div>
      </div>
    </div>
  );
}
