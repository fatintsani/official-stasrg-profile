"use client";

import React, { useState, useEffect, useRef, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faHandshake,
  faUserClock,
  faCalendarCheck,
  faCheckDouble,
  faCheck,
  faCircle,
  faSpinner,
  faArrowRight,
  faInbox,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";

export interface NotificationItem {
  id: string;
  category: "proposal" | "user" | "event" | "system";
  title: string;
  description: string;
  timestamp: string;
  targetTab: string;
  status?: string;
  meta?: Record<string, any>;
}

interface NotificationDropdownProps {
  onTabChange: (tabId: string) => void;
}

function formatRelativeTime(isoString: string): string {
  try {
    const now = new Date();
    const date = new Date(isoString);
    const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);

    if (diffInSeconds < 60) return "Baru saja";
    const diffInMinutes = Math.floor(diffInSeconds / 60);
    if (diffInMinutes < 60) return `${diffInMinutes} mnt lalu`;
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} jam lalu`;
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} hari lalu`;

    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
    });
  } catch {
    return "Baru saja";
  }
}

export default function NotificationDropdown({ onTabChange }: NotificationDropdownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const [isLoading, setIsLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<"all" | "proposal" | "user" | "event">("all");
  const [onlyUnread, setOnlyUnread] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Load read notifications from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem("stas_read_notification_ids");
      if (saved) {
        setReadIds(new Set(JSON.parse(saved)));
      }
    } catch {
      // ignore
    }
  }, []);

  // Save read notifications to localStorage
  const saveReadIds = (newSet: Set<string>) => {
    setReadIds(newSet);
    try {
      localStorage.setItem("stas_read_notification_ids", JSON.stringify(Array.from(newSet)));
    } catch {
      // ignore
    }
  };

  const fetchNotifications = async () => {
    try {
      setIsLoading(true);
      const res = await fetch("/api/admin/notifications");
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data?.notifications) {
          setNotifications(json.data.notifications);
        }
      }
    } catch (err) {
      console.error("Failed to load notifications:", err);
    } finally {
      setIsLoading(false);
    }
  };

  // Initial fetch and polling every 45s
  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 45000);
    return () => clearInterval(interval);
  }, []);

  // Click outside listener
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen]);

  // Unread count
  const unreadCount = useMemo(() => {
    return notifications.filter((n) => !readIds.has(n.id)).length;
  }, [notifications, readIds]);

  // Filtered notifications
  const filteredNotifications = useMemo(() => {
    return notifications.filter((n) => {
      if (activeCategory !== "all" && n.category !== activeCategory) return false;
      if (onlyUnread && readIds.has(n.id)) return false;
      return true;
    });
  }, [notifications, activeCategory, onlyUnread, readIds]);

  const handleItemClick = (item: NotificationItem) => {
    // Mark as read
    if (!readIds.has(item.id)) {
      const next = new Set(readIds);
      next.add(item.id);
      saveReadIds(next);
    }
    setIsOpen(false);
    onTabChange(item.targetTab);
  };

  const handleMarkAllAsRead = () => {
    const next = new Set(readIds);
    notifications.forEach((n) => next.add(n.id));
    saveReadIds(next);
  };

  const getCategoryConfig = (category: string) => {
    switch (category) {
      case "proposal":
        return {
          icon: faHandshake,
          label: "Proposal",
          badgeColor: "bg-emerald-500/10 text-[#0AB600] border-emerald-500/20",
          iconColor: "text-[#0AB600] bg-[#0AB600]/10",
        };
      case "user":
        return {
          icon: faUserClock,
          label: "Persetujuan Akun",
          badgeColor: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
          iconColor: "text-amber-500 bg-amber-500/10",
        };
      case "event":
        return {
          icon: faCalendarCheck,
          label: "Program Lab",
          badgeColor: "bg-sky-500/10 text-sky-600 dark:text-sky-400 border-sky-500/20",
          iconColor: "text-sky-500 bg-sky-500/10",
        };
      default:
        return {
          icon: faBell,
          label: "Sistem",
          badgeColor: "bg-slate-500/10 text-slate-600 dark:text-slate-400 border-slate-500/20",
          iconColor: "text-slate-500 bg-slate-500/10",
        };
    }
  };

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Bell Trigger Button */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className={`relative p-2 rounded-full transition-all cursor-pointer flex items-center justify-center ${
          isOpen
            ? "text-[#0AB600] bg-[#0AB600]/10"
            : "text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:text-[#0AB600] dark:hover:text-[#0AB600] hover:bg-black/5 dark:hover:bg-white/5"
        }`}
        title="Pusat Pemberitahuan Sistem"
        aria-label="Notifikasi"
      >
        <FontAwesomeIcon icon={faBell} className="w-4 h-4" />

        {/* Dynamic Unread Badge */}
        {unreadCount > 0 ? (
          <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 bg-[#0AB600] text-white text-[10px] font-black rounded-full flex items-center justify-center ring-2 ring-white dark:ring-black animate-pulse">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        ) : (
          <span className="sr-only">Tidak ada notifikasi baru</span>
        )}
      </button>

      {/* Notification Dropdown Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 mt-2 w-[340px] sm:w-[420px] rounded-3xl bg-[#FFFFFF] dark:bg-[#000000] border border-black/10 dark:border-white/10 p-0 z-50 overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="p-4 border-b border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center text-xs font-bold">
                  <FontAwesomeIcon icon={faBell} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                    Notifikasi Sistem
                  </h4>
                  <p className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                    {unreadCount > 0
                      ? `${unreadCount} pemberitahuan belum dibaca`
                      : "Semua pemberitahuan telah dibaca"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={fetchNotifications}
                  disabled={isLoading}
                  className="p-1.5 text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:text-[#0AB600] dark:hover:text-[#0AB600] rounded-lg transition-colors cursor-pointer"
                  title="Segarkan Notifikasi"
                >
                  <FontAwesomeIcon
                    icon={isLoading ? faSpinner : faRotateRight}
                    className={`w-3.5 h-3.5 ${isLoading ? "animate-spin text-[#0AB600]" : ""}`}
                  />
                </button>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={handleMarkAllAsRead}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl text-[10px] font-bold text-[#0AB600] bg-[#0AB600]/10 hover:bg-[#0AB600]/20 transition-all cursor-pointer"
                    title="Tandai semua sudah dibaca"
                  >
                    <FontAwesomeIcon icon={faCheckDouble} className="w-2.5 h-2.5" />
                    <span>Baca Semua</span>
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter Pills */}
            <div className="px-4 py-2 border-b border-black/5 dark:border-white/5 flex items-center gap-1.5 overflow-x-auto text-[11px] font-bold no-scrollbar bg-black/[0.01] dark:bg-white/[0.01]">
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer text-[10px] ${
                  activeCategory === "all"
                    ? "bg-[#0AB600] text-white"
                    : "text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Semua ({notifications.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("proposal")}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer text-[10px] ${
                  activeCategory === "proposal"
                    ? "bg-[#0AB600] text-white"
                    : "text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Proposal
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("user")}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer text-[10px] ${
                  activeCategory === "user"
                    ? "bg-[#0AB600] text-white"
                    : "text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                User Baru
              </button>
              <button
                type="button"
                onClick={() => setActiveCategory("event")}
                className={`px-2.5 py-1 rounded-full whitespace-nowrap transition-all cursor-pointer text-[10px] ${
                  activeCategory === "event"
                    ? "bg-[#0AB600] text-white"
                    : "text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:bg-black/5 dark:hover:bg-white/5"
                }`}
              >
                Program Lab
              </button>

              <div className="ml-auto flex items-center">
                <button
                  type="button"
                  onClick={() => setOnlyUnread(!onlyUnread)}
                  className={`px-2 py-0.5 rounded-full text-[9px] font-bold border transition-all cursor-pointer ${
                    onlyUnread
                      ? "bg-[#0AB600]/15 text-[#0AB600] border-[#0AB600]"
                      : "text-[#000000]/40 dark:text-[#FFFFFF]/40 border-black/10 dark:border-white/10"
                  }`}
                >
                  Belum Dibaca
                </button>
              </div>
            </div>

            {/* Notification Items List */}
            <div className="max-h-[340px] overflow-y-auto divide-y divide-black/5 dark:divide-white/5">
              {filteredNotifications.length === 0 ? (
                <div className="p-8 text-center flex flex-col items-center justify-center">
                  <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center text-xl text-[#000000]/30 dark:text-[#FFFFFF]/30 mb-3">
                    <FontAwesomeIcon icon={faInbox} />
                  </div>
                  <p className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] mb-1">
                    Tidak Ada Notifikasi
                  </p>
                  <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 max-w-[220px]">
                    {onlyUnread
                      ? "Semua notifikasi dalam kategori ini sudah Anda baca."
                      : "Belum ada aktivitas notifikasi terbaru yang tercatat."}
                  </p>
                </div>
              ) : (
                filteredNotifications.map((item) => {
                  const isRead = readIds.has(item.id);
                  const config = getCategoryConfig(item.category);

                  return (
                    <div
                      key={item.id}
                      onClick={() => handleItemClick(item)}
                      className={`p-3.5 flex items-start gap-3 transition-colors cursor-pointer group relative ${
                        isRead
                          ? "bg-transparent hover:bg-black/[0.02] dark:hover:bg-white/[0.02]"
                          : "bg-[#0AB600]/[0.03] dark:bg-[#0AB600]/[0.05] hover:bg-[#0AB600]/[0.08] dark:hover:bg-[#0AB600]/[0.1]"
                      }`}
                    >
                      {/* Unread Indicator Bar */}
                      {!isRead && (
                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#0AB600] rounded-r-full" />
                      )}

                      {/* Icon */}
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-xs mt-0.5 ${config.iconColor}`}
                      >
                        <FontAwesomeIcon icon={config.icon} />
                      </div>

                      {/* Content */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span
                            className={`inline-flex items-center px-1.5 py-0.5 rounded-md text-[9px] font-bold border ${config.badgeColor}`}
                          >
                            {config.label}
                          </span>
                          <span className="text-[10px] text-[#000000]/40 dark:text-[#FFFFFF]/40 font-medium whitespace-nowrap">
                            {formatRelativeTime(item.timestamp)}
                          </span>
                        </div>

                        <h5
                          className={`text-xs font-bold leading-snug truncate ${
                            isRead
                              ? "text-[#000000]/80 dark:text-[#FFFFFF]/80"
                              : "text-[#000000] dark:text-[#FFFFFF]"
                          }`}
                        >
                          {item.title}
                        </h5>

                        <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 line-clamp-2 mt-0.5 leading-relaxed">
                          {item.description}
                        </p>
                      </div>

                      {/* Arrow indicator on hover */}
                      <div className="opacity-0 group-hover:opacity-100 transition-opacity self-center text-xs text-[#0AB600] shrink-0">
                        <FontAwesomeIcon icon={faArrowRight} />
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer */}
            <div className="p-3 border-t border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.02] flex items-center justify-between text-[11px]">
              <span className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                Sistem Notifikasi STAS-RG
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onTabChange("proposals");
                }}
                className="font-bold text-[#0AB600] hover:underline cursor-pointer flex items-center gap-1 text-[11px]"
              >
                <span>Lihat Proposal</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
