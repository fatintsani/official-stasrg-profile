"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAward,
  faArrowUpRightFromSquare,
  faArrowRight,
  faSpinner,
  faBookOpen,
  faFileLines,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface PublicationItem {
  id: string;
  title: string;
  authors: string;
  year: number;
  type: string;
  venue: string;
  doi?: string | null;
  link?: string | null;
  citations?: number;
  abstract?: string | null;
}

export default function PublicationsPage() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [publications, setPublications] = useState<PublicationItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPubs = async () => {
      try {
        const res = await fetch("/api/publications");
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setPublications(data.data);
        } else {
          setPublications([]);
        }
      } catch {
        setPublications([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadPubs();
  }, []);

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contemporary Asymmetric Rounded Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 sm:p-12 lg:p-16 border border-slate-800 overflow-hidden mb-14"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/15 pointer-events-none" />

          <div className="relative z-10 max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-4">
              <FontAwesomeIcon icon={faBookOpen} className="w-3 h-3" />
              <span>{t.publicationsPage.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {t.publicationsPage.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {t.publicationsPage.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                <span>{publications.length} {isId ? "Karya Ilmiah Terindeks" : "Indexed Publications"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faFileLines} className="text-[#0AB600]" />
                <span>Scopus Q1/Q2 & SINTA 1</span>
              </span>
            </div>
          </div>
        </motion.div>

        {isLoading ? (
          <div className="py-12">
            <LoadingTemplate
              title={isId ? "Memuat Publikasi Ilmiah..." : "Loading Publications..."}
              subtitle={isId ? "Mengambil indeks artikel Scopus dan IEEE dari database" : "Fetching Scopus and IEEE publications from database"}
            />
          </div>
        ) : publications.length === 0 ? (
          <div className="mb-16">
            <EmptyState
              title={isId ? "Belum Ada Publikasi Ilmiah" : "No Publications Found"}
              message={isId ? "Belum ada data publikasi ilmiah yang terdaftar di database saat ini." : "No publication records currently found in the database."}
            />
          </div>
        ) : (
          <div className="max-w-5xl mx-auto space-y-6 mb-16">
            {publications.map((pub, idx) => (
              <motion.div
                key={pub.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] md:rounded-tr-[56px] p-7 sm:p-8 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-colors flex flex-col justify-between group"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 bg-[#FFFFFF] dark:bg-[#166000] text-[#0AB600] text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#0AB600]/40">
                      <FontAwesomeIcon icon={faAward} className="w-3.5 h-3.5" />
                      <span>{pub.type}</span>
                    </div>
                    <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                      {t.publicationsPage.yearPrefix} {pub.year}
                    </span>
                  </div>

                  <Link href={`/publications/${pub.id}`}>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors cursor-pointer">
                      {pub.title}
                    </h3>
                  </Link>

                  <p className="text-xs sm:text-sm font-semibold text-[#0AB600] mb-2">
                    {pub.authors}
                  </p>

                  <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-4">
                    {t.publicationsPage.publishedInPrefix} {pub.venue}
                  </p>

                  {pub.abstract && (
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 line-clamp-3">
                      {pub.abstract.replace(/<[^>]*>?/gm, "").trim()}
                    </p>
                  )}
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800/80 flex flex-wrap items-center justify-between gap-4 text-xs">
                  <span className="text-slate-400 dark:text-slate-500 font-mono">DOI: {pub.doi || "-"}</span>
                  
                  <div className="flex items-center gap-3">
                    <Link
                      href={`/publications/${pub.id}`}
                      className="btn-card-primary"
                    >
                      <span>{isId ? "Detail Publikasi" : "Publication Detail"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                    </Link>

                    {pub.link && (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-card-outline"
                      >
                        <span>{t.publicationsPage.viewDoiBtn}</span>
                        <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-2.5 h-2.5" />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}

        {/* Bottom CTA Card (Asymmetric Container) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="bg-[#0AB600] rounded-3xl md:rounded-[44px] md:rounded-tl-[72px] md:rounded-br-[72px] p-8 sm:p-12 border border-[#0AB600] text-center w-full relative overflow-hidden"
        >
          <div className="w-20 h-20 mx-auto mb-4">
            <Image
              src="/assets/images/icon/profile_cs.png"
              alt="STAS Publications Inquiries"
              width={90}
              height={90}
              className="w-full h-full object-contain mx-auto"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.publicationsPage.ctaTitle}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            {t.publicationsPage.ctaDesc}
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-xs sm:text-sm bg-white hover:bg-slate-100 text-[#0AB600] transition-all hover:scale-105 active:scale-95 cursor-pointer"
          >
            <span>{t.publicationsPage.ctaBtn}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-[#0AB600]" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
