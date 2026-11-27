"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faEnvelope,
  faPhone,
  faArrowRight,
  faArrowUpRightFromSquare,
} from "@fortawesome/free-solid-svg-icons";
import { faInstagram, faLinkedin, faYoutube } from "@fortawesome/free-brands-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="w-full bg-slate-50 dark:bg-slate-950 text-slate-600 dark:text-slate-300 border-t border-slate-200 dark:border-slate-800 rounded-t-[36px] sm:rounded-t-[48px] lg:rounded-t-[56px] pt-16 pb-12 transition-colors overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Grid: Brand info + 3 Link columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-200 dark:border-slate-800/80">
          
          {/* Brand Info (2 Columns) */}
          <div className="lg:col-span-2 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/assets/images/stas.png"
                width={130}
                height={28}
                alt="STAS-RG Logo"
                className="object-contain transition-all duration-200 dark:brightness-0 dark:invert"
              />
            </Link>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed max-w-sm pt-2">
              {t.footer.desc}
            </p>

            <div className="pt-2 space-y-2.5 text-xs text-slate-600 dark:text-slate-400">
              <div className="flex items-start gap-2.5">
                <FontAwesomeIcon icon={faLocationDot} className="w-3.5 h-3.5 text-[#0AB600] flex-shrink-0 mt-0.5" />
                <span className="whitespace-pre-line">
                  {t.footer.addressLines}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={faEnvelope} className="w-3.5 h-3.5 text-[#0AB600] flex-shrink-0" />
                <a href="mailto:stasrg@telkomuniversity.ac.id" className="hover:text-slate-900 dark:hover:text-white transition-colors">
                  stasrg@telkomuniversity.ac.id
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5 text-[#0AB600] flex-shrink-0" />
                <span>+62 (22) 756-4108</span>
              </div>
            </div>
          </div>

          {/* Column 1: Research Projects */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t.footer.researchFocusTitle}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/research#smart-mannequin" className="hover:text-[#0AB600] transition-colors inline-block">
                  Smart Mannequin (PT Pindad)
                </Link>
              </li>
              <li>
                <Link href="/research#weapon-rack" className="hover:text-[#0AB600] transition-colors inline-block">
                  Automation Weapon Rack
                </Link>
              </li>
              <li>
                <Link href="/research#intellimice" className="hover:text-[#0AB600] transition-colors inline-block">
                  Intellimice Classifier
                </Link>
              </li>
              <li>
                <Link href="/research#crowded-detection" className="hover:text-[#0AB600] transition-colors inline-block">
                  Crowded Detection System
                </Link>
              </li>
              <li>
                <Link href="/research#intercropping" className="hover:text-[#0AB600] transition-colors inline-block">
                  Intercropping Tech
                </Link>
              </li>
              <li>
                <Link href="/research#smart-vest" className="hover:text-[#0AB600] transition-colors inline-block">
                  Smart Tactical Vest
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t.footer.quickNavTitle}
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/about" className="hover:text-[#0AB600] transition-colors inline-block">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link href="/projects" className="hover:text-[#0AB600] transition-colors inline-block font-semibold text-[#0AB600]">
                  {t.nav.projects || "STAS Projects"}
                </Link>
              </li>
              <li>
                <Link href="/research" className="hover:text-[#0AB600] transition-colors inline-block">
                  {t.nav.research}
                </Link>
              </li>
              <li>
                <Link href="/publications" className="hover:text-[#0AB600] transition-colors inline-block">
                  {t.nav.publications}
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-[#0AB600] transition-colors inline-block">
                  {t.nav.news}
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-[#0AB600] transition-colors inline-block">
                  {t.nav.events}
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Connect & Social */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900 dark:text-white mb-4">
              {t.footer.connectTitle}
            </h4>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              {t.footer.connectDesc}
            </p>
            <div className="flex gap-2.5 mb-6">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-[#0AB600] hover:border-[#0AB600] transition-colors"
                aria-label="Instagram"
              >
                <FontAwesomeIcon icon={faInstagram} className="w-4 h-4" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-[#0AB600] hover:border-[#0AB600] transition-colors"
                aria-label="LinkedIn"
              >
                <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-white hover:bg-[#0AB600] hover:border-[#0AB600] transition-colors"
                aria-label="YouTube"
              >
                <FontAwesomeIcon icon={faYoutube} className="w-4 h-4" />
              </a>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0AB600] hover:underline"
            >
              <span>{t.footer.contactCoord}</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-500 dark:text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} Center of Excellence STAS-RG, Telkom University. {t.footer.rights}</p>
          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-[#0AB600] dark:hover:text-[#0AB600] transition-colors font-medium">
              {t.footer.privacy}
            </Link>
            <Link href="/terms" className="hover:text-[#0AB600] dark:hover:text-[#0AB600] transition-colors font-medium">
              {t.footer.terms}
            </Link>
            <button
              type="button"
              onClick={() => {
                if (typeof window !== "undefined") {
                  window.dispatchEvent(new CustomEvent("open-cookie-settings"));
                }
              }}
              className="hover:text-[#0AB600] dark:hover:text-[#0AB600] transition-colors font-medium cursor-pointer"
            >
              {t.footer.cookieSettings}
            </button>
            <a
              href="https://telkomuniversity.ac.id"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-800 dark:hover:text-slate-300 transition-colors font-medium"
            >
              <span>{t.footer.telkomUniv}</span>
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.footer>
  );
}
