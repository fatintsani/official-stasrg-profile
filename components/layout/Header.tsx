"use client";
import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBars,
  faXmark,
  faHandshake,
  faUser,
  faRightFromBracket,
  faFlask,
  faChevronDown,
  faTableColumns,
} from "@fortawesome/free-solid-svg-icons";
import ThemeToggle from "./ThemeToggle";
import LanguageToggle from "./LanguageToggle";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";

export default function Header() {
  const { t, language } = useLanguage();
  const isId = language === "id";
  const { user, isAuthenticated, logout } = useAuth();
  const { confirm } = useModal();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);
  const [isMobileMoreOpen, setIsMobileMoreOpen] = useState(false);
  const pathname = usePathname();
  const userMenuRef = useRef<HTMLDivElement>(null);
  const moreMenuRef = useRef<HTMLDivElement>(null);

  const handleLogout = async () => {
    setIsUserMenuOpen(false);
    setIsOpen(false);
    const isConfirmed = await confirm({
      title: "Konfirmasi Keluar",
      message: "Apakah Anda yakin ingin keluar dari sesi akun portal STAS-RG?",
      type: "warning",
      confirmText: "Ya, Keluar",
      cancelText: "Batal",
    });
    if (isConfirmed) {
      logout();
    }
  };

  const primaryNavLinks = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.projects || (isId ? "Proyek" : "Projects"), href: "/projects" },
    { label: t.nav.research, href: "/research" },
    { label: t.nav.publications, href: "/publications" },
  ];

  const moreDropdownLinks = [
    {
      label: t.nav.news,
      desc: "Warta, siaran pers, & pengumuman",
      href: "/news",
      iconImg: "/assets/images/icon/nav_icon/berita.png",
    },
    {
      label: t.nav.events || "Program Lab",
      desc: "Program unggulan, kolokium & workshop",
      href: "/programs",
      iconImg: "/assets/images/icon/nav_icon/kegiatan.png",
    },
  ];

  const isMoreActive = moreDropdownLinks.some((item) => pathname.startsWith(item.href));

  const isHomePage = pathname === "/";
  const isTransparentHero = isHomePage && !isScrolled;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    const handleClickOutside = (event: MouseEvent) => {
      if (userMenuRef.current && !userMenuRef.current.contains(event.target as Node)) {
        setIsUserMenuOpen(false);
      }
      if (moreMenuRef.current && !moreMenuRef.current.contains(event.target as Node)) {
        setIsMoreMenuOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isTransparentHero
          ? "bg-transparent border-b border-transparent py-4 text-white"
          : "bg-white/95 dark:bg-[#000000]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3 text-slate-900 dark:text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/assets/images/stas.png"
            width={125}
            height={28}
            alt="STAS-RG Logo"
            priority
            className={`object-contain transition-all duration-200 ${
              isTransparentHero ? "brightness-0 invert" : "dark:brightness-110"
            }`}
          />
        </Link>

        {/* Desktop Nav Items */}
        <nav
          className={`hidden lg:flex items-center px-4 py-1.5 rounded-full transition-all duration-200 ${
            isTransparentHero
              ? "bg-black/20 backdrop-blur-md border border-white/25 space-x-1 xl:space-x-1.5"
              : "bg-slate-100/70 dark:bg-slate-800/50 border border-slate-200/80 dark:border-slate-700/80 space-x-1 xl:space-x-1.5"
          }`}
        >
          {primaryNavLinks.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative px-3 py-1.5 text-xs xl:text-[13px] font-medium rounded-full transition-all duration-150 ${
                  isActive
                    ? isTransparentHero
                      ? "text-[#0AB600] font-bold bg-white border border-white"
                      : "text-[#0AB600] dark:text-[#0AB600] font-bold bg-white dark:bg-slate-900 border border-[#0AB600]/30"
                    : isTransparentHero
                    ? "text-white/90 hover:text-white hover:bg-white/20"
                    : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800"
                }`}
              >
                <span>{item.label}</span>
              </Link>
            );
          })}

          {/* 'Lainnya' Dropdown Menu */}
          <div
            className="relative"
            ref={moreMenuRef}
            onMouseEnter={() => setIsMoreMenuOpen(true)}
            onMouseLeave={() => setIsMoreMenuOpen(false)}
          >
            <button
              onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
              className={`relative flex items-center gap-1.5 px-3 py-1.5 text-xs xl:text-[13px] font-medium rounded-full transition-all duration-150 cursor-pointer ${
                isMoreActive
                  ? isTransparentHero
                    ? "text-[#0AB600] font-bold bg-white border border-white"
                    : "text-[#0AB600] dark:text-[#0AB600] font-bold bg-white dark:bg-slate-900 border border-[#0AB600]/30"
                  : isTransparentHero
                  ? "text-white/90 hover:text-white hover:bg-white/20"
                  : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800"
              }`}
            >
              <span>{t.nav.more || "Lainnya"}</span>
              <FontAwesomeIcon
                icon={faChevronDown}
                className={`w-2.5 h-2.5 transition-transform duration-200 ${
                  isMoreMenuOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence>
              {isMoreMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.96 }}
                  transition={{ duration: 0.15 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 pt-2 w-64 z-50"
                >
                  <div className="bg-white dark:bg-[#000000] rounded-2xl border border-slate-200 dark:border-slate-800 p-2 text-slate-900 dark:text-white">
                    {moreDropdownLinks.map((item) => {
                      const isActive = pathname.startsWith(item.href);
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          onClick={() => setIsMoreMenuOpen(false)}
                          className={`flex items-start gap-3 p-2.5 rounded-xl transition-colors ${
                            isActive
                              ? "bg-slate-100 dark:bg-slate-900 text-[#0AB600]"
                              : "hover:bg-slate-50 dark:hover:bg-slate-800/60 text-slate-700 dark:text-slate-200"
                          }`}
                        >
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 p-1.5 transition-colors ${
                              isActive
                                ? "bg-[#0AB600]/10 dark:bg-[#0AB600]/20 border border-[#0AB600]/30"
                                : "bg-slate-100 dark:bg-slate-800 border border-slate-200/60 dark:border-slate-700/60"
                            }`}
                          >
                            <Image
                              src={item.iconImg}
                              alt={item.label}
                              width={24}
                              height={24}
                              className="w-full h-full object-contain"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-bold leading-snug">{item.label}</p>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                              {item.desc}
                            </p>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Contact Nav Link */}
          <Link
            href="/contact"
            className={`relative px-3 py-1.5 text-xs xl:text-[13px] font-medium rounded-full transition-all duration-150 ${
              pathname === "/contact"
                ? isTransparentHero
                  ? "text-[#0AB600] font-bold bg-white border border-white"
                  : "text-[#0AB600] dark:text-[#0AB600] font-bold bg-white dark:bg-slate-900 border border-[#0AB600]/30"
                : isTransparentHero
                ? "text-white/90 hover:text-white hover:bg-white/20"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-slate-800"
            }`}
          >
            <span>{t.nav.contact}</span>
          </Link>
        </nav>

        {/* Right Tools: Flags + Theme Toggle + Login/User Dropdown */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2">
            <LanguageToggle isLightOnHero={isTransparentHero} />
            <ThemeToggle isLightOnHero={isTransparentHero} />
          </div>

          {isAuthenticated && user ? (
            <div className="relative" ref={userMenuRef}>
              <button
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                className={`flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-full transition-all cursor-pointer ${
                  isTransparentHero
                    ? "bg-black/20 border border-white/30 text-white hover:border-white"
                    : "bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-[#0AB600]"
                }`}
              >
                <div className="w-6 h-6 rounded-full bg-[#0AB600] text-white flex items-center justify-center text-[10px] font-bold overflow-hidden">
                  {user.avatar ? (
                    <Image
                      src={user.avatar}
                      alt={user.name}
                      width={24}
                      height={24}
                      unoptimized
                      className="object-cover w-full h-full"
                    />
                  ) : (
                    <span>{user.name.charAt(0)}</span>
                  )}
                </div>
                <span className="text-xs font-bold max-w-[100px] truncate">
                  {user.name.split(" ")[0]}
                </span>
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`w-2.5 h-2.5 opacity-70 transition-transform ${
                    isUserMenuOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              <AnimatePresence>
                {isUserMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.95 }}
                    transition={{ duration: 0.15 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800 p-2 z-50 overflow-hidden text-slate-900 dark:text-white"
                  >
                    <div className="p-2.5 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                      <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                        {user.name}
                      </p>
                      <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                        {user.email}
                      </p>
                    </div>

                    <Link
                      href="/dashboard"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition-colors mb-0.5"
                    >
                      <FontAwesomeIcon icon={faTableColumns} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>Dashboard</span>
                    </Link>

                    <Link
                      href="/dashboard/admin?tab=account"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition-colors mb-0.5"
                    >
                      <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{t.auth.profile.title}</span>
                    </Link>

                    <Link
                      href="/research"
                      onClick={() => setIsUserMenuOpen(false)}
                      className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60 rounded-xl transition-colors"
                    >
                      <FontAwesomeIcon icon={faFlask} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{isId ? "Portal Riset" : "Research Portal"}</span>
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors mt-1 border-t border-slate-100 dark:border-slate-800/80 text-left cursor-pointer"
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
                      <span>{t.auth.profile.logoutBtn}</span>
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <Link
              href="/login"
              className={isTransparentHero ? "btn-soft-dark text-xs !py-2 !px-4.5" : "btn-soft-primary text-xs !py-2 !px-4.5"}
            >
              <span>{t.nav.loginPortal || t.nav.login || "Masuk Portal"}</span>
              <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {/* Mobile Menu Toggle & Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <LanguageToggle isLightOnHero={isTransparentHero} />
          <ThemeToggle isLightOnHero={isTransparentHero} />
          <button
            onClick={() => setIsOpen(!isOpen)}
            className={`p-2 rounded-xl transition-colors ${
              isTransparentHero
                ? "border border-white/30 text-white hover:bg-white/20"
                : "border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
            }`}
            aria-label="Toggle Navigation"
          >
            <FontAwesomeIcon icon={isOpen ? faXmark : faBars} className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white dark:bg-[#000000] border-b border-slate-200 dark:border-slate-800 px-6 py-6 overflow-hidden text-slate-900 dark:text-white"
          >
            <div className="flex flex-col space-y-1.5">
              {primaryNavLinks.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setIsOpen(false)}
                    className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                      isActive
                        ? "text-[#0AB600] bg-[#FFFFFF] dark:bg-[#166000]"
                        : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />}
                  </Link>
                );
              })}

              {/* Mobile 'Lainnya' Accordion */}
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => setIsMobileMoreOpen(!isMobileMoreOpen)}
                  className={`w-full py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between cursor-pointer ${
                    isMoreActive
                      ? "text-[#0AB600] bg-slate-50 dark:bg-slate-900"
                      : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span>{t.nav.more || "Lainnya"}</span>
                  </span>
                  <FontAwesomeIcon
                    icon={faChevronDown}
                    className={`w-2.5 h-2.5 transition-transform duration-200 ${
                      isMobileMoreOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isMobileMoreOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.15 }}
                      className="pl-3 pr-1 py-1 space-y-1 overflow-hidden"
                    >
                      {moreDropdownLinks.map((subItem) => {
                        const isSubActive = pathname.startsWith(subItem.href);
                        return (
                          <Link
                            key={subItem.href}
                            href={subItem.href}
                            onClick={() => setIsOpen(false)}
                            className={`py-2 px-3 rounded-lg text-xs font-medium transition-colors flex items-center gap-2.5 ${
                              isSubActive
                                ? "text-[#0AB600] font-bold bg-[#FFFFFF] dark:bg-[#166000]"
                                : "text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                            }`}
                          >
                            <div className="w-5 h-5 flex items-center justify-center shrink-0">
                              <Image
                                src={subItem.iconImg}
                                alt={subItem.label}
                                width={20}
                                height={20}
                                className="w-full h-full object-contain"
                              />
                            </div>
                            <span>{subItem.label}</span>
                          </Link>
                        );
                      })}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Mobile Contact Link */}
              <Link
                href="/contact"
                onClick={() => setIsOpen(false)}
                className={`py-2.5 px-3 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                  pathname === "/contact"
                    ? "text-[#0AB600] font-bold bg-[#FFFFFF] dark:bg-[#166000]"
                    : "text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800/60"
                }`}
              >
                <span>{t.nav.contact}</span>
                {pathname === "/contact" && <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />}
              </Link>

              <div className="pt-4 mt-2 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3">
                {isAuthenticated && user ? (
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                      <div className="w-8 h-8 rounded-full bg-[#0AB600] text-white flex items-center justify-center font-bold text-xs">
                        {user.name.charAt(0)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-slate-900 dark:text-white truncate">
                          {user.name}
                        </p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">
                          {user.email}
                        </p>
                      </div>
                    </div>
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="w-full text-center py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl inline-flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-700/60"
                    >
                      <FontAwesomeIcon icon={faTableColumns} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>Dashboard</span>
                    </Link>
                    <Link
                      href="/dashboard/admin?tab=account"
                      onClick={() => setIsOpen(false)}
                      className="w-full text-center py-2.5 text-xs font-semibold text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800/80 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl inline-flex items-center justify-center gap-2 border border-slate-200/80 dark:border-slate-700/60"
                    >
                      <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
                      <span>{t.auth.profile.title}</span>
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full text-center py-2.5 text-xs font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-950/30 hover:bg-red-100 dark:hover:bg-red-900/40 rounded-xl inline-flex items-center justify-center gap-2 border border-red-200/80 dark:border-red-900/60 cursor-pointer transition-colors"
                    >
                      <FontAwesomeIcon icon={faRightFromBracket} className="w-3.5 h-3.5" />
                      <span>{t.auth.profile.logoutBtn}</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    href="/login"
                    onClick={() => setIsOpen(false)}
                    className="w-full btn-soft-primary py-3 text-xs"
                  >
                    <span>{t.nav.loginPortal || t.nav.login || "Masuk Portal"}</span>
                    <FontAwesomeIcon icon={faUser} className="w-3.5 h-3.5" />
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}