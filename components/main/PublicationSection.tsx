"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faAward,
  faBookBookmark,
  faQuoteRight,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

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

export default function PublicationSection() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [publications, setPublications] = useState<PublicationItem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const loadPubs = async () => {
      try {
        const res = await fetch("/api/publications");
        const data = await res.json();
        if (isMounted && res.ok && data.success && data.data?.length > 0) {
          setPublications(data.data.slice(0, 5));
        } else if (isMounted) {
          setPublications([]);
        }
      } catch {
        if (isMounted) setPublications([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };
    loadPubs();
    return () => {
      isMounted = false;
    };
  }, []);

  // Auto-play timer
  useEffect(() => {
    if (publications.length <= 1 || isPaused) return;
    const timer = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % publications.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [publications.length, isPaused]);

  const handleNext = () => {
    if (publications.length === 0) return;
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % publications.length);
  };

  const handlePrev = () => {
    if (publications.length === 0) return;
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + publications.length) % publications.length);
  };

  const handleSelect = (idx: number) => {
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  const currentPub = publications[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.35 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.98,
      transition: {
        x: { type: "spring" as const, stiffness: 300, damping: 30 },
        opacity: { duration: 0.25 },
      },
    }),
  };

  return (
    <section
      id="publications"
      className="w-full py-16 sm:py-20 scroll-mt-24 bg-white dark:bg-[#000000] transition-colors border-b border-slate-200/80 dark:border-slate-800/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{t.publicationSection.tag}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-3">
            {t.publicationSection.title}
          </h2>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
            {t.publicationSection.description}
          </p>
        </motion.div>

        {/* Slider Area */}
        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat publikasi ilmiah..." : "Loading scientific publications..."}
          </div>
        ) : publications.length === 0 ? (
          <div className="mb-12">
            <EmptyState
              title={isId ? "Belum Ada Publikasi Unggulan" : "No Featured Publications"}
              message={isId ? "Belum ada publikasi ilmiah yang terdaftar di database saat ini." : "No scientific publications are registered in the database at this time."}
            />
          </div>
        ) : (
          <div
            className="max-w-4xl mx-auto mb-14"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
          >
            {/* Carousel Main Card with Framer Motion Transition */}
            <div className="relative min-h-[360px] sm:min-h-[330px]">
              <AnimatePresence custom={direction} mode="wait">
                {currentPub && (
                  <motion.div
                    key={currentPub.id || currentIndex}
                    custom={direction}
                    variants={slideVariants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    className="bg-slate-50/70 dark:bg-slate-900/40 rounded-3xl md:rounded-[40px] md:rounded-tr-[72px] md:rounded-bl-[72px] p-7 sm:p-10 lg:p-12 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-colors relative overflow-hidden shadow-xs"
                  >
                    {/* Background Quote Watermark */}
                    <div className="absolute top-6 right-8 text-slate-200/60 dark:text-slate-800/40 pointer-events-none select-none">
                      <FontAwesomeIcon icon={faQuoteRight} className="w-16 h-16 sm:w-20 sm:h-20" />
                    </div>

                    <div className="relative z-10">
                      {/* Top Badges & Year */}
                      <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                        <div className="inline-flex items-center gap-2 bg-[#FFFFFF] dark:bg-[#166000] text-[#0AB600] text-xs font-bold px-3.5 py-1.5 rounded-full border border-[#0AB600]/40 shadow-xs">
                          <FontAwesomeIcon icon={faAward} className="w-3.5 h-3.5" />
                          <span>{currentPub.type}</span>
                        </div>

                        <span className="text-xs font-semibold text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                          {t.publicationSection.yearPrefix} {currentPub.year}
                        </span>
                      </div>

                      {/* Title */}
                      <Link href={`/publications/${currentPub.id}`} className="group inline-block">
                        <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors cursor-pointer line-clamp-2">
                          {currentPub.title}
                        </h3>
                      </Link>

                      {/* Authors */}
                      <p className="text-xs sm:text-sm font-semibold text-[#0AB600] mb-2 flex items-center gap-2">
                        <FontAwesomeIcon icon={faBookBookmark} className="w-3 h-3 text-slate-400 shrink-0" />
                        <span className="line-clamp-1">{currentPub.authors}</span>
                      </p>

                      {/* Venue */}
                      <p className="text-xs text-slate-500 dark:text-slate-400 italic mb-4 line-clamp-1">
                        {t.publicationSection.publishedInPrefix} {currentPub.venue}
                      </p>

                      {/* Abstract */}
                      {currentPub.abstract && (
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6 line-clamp-3 font-normal">
                          {currentPub.abstract}
                        </p>
                      )}

                      {/* Footer Actions */}
                      <div className="pt-5 border-t border-slate-200/70 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
                        <span className="text-slate-400 dark:text-slate-500 font-mono text-[11px]">
                          DOI: {currentPub.doi || "-"}
                        </span>
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/publications/${currentPub.id}`}
                            className="btn-card-primary"
                          >
                            <span>{isId ? "Detail Publikasi" : "Publication Details"}</span>
                            <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                          </Link>

                          <Link
                            href="/publications"
                            className="inline-flex items-center gap-1.5 font-bold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
                          >
                            <span>{t.publicationSection.viewArchiveBtn}</span>
                            <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Slider Dot Indicators Centered */}
            <div className="flex items-center justify-center gap-2.5 mt-6">
              {publications.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleSelect(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    currentIndex === idx
                      ? "w-8 h-2.5 bg-[#0AB600]"
                      : "w-2.5 h-2.5 bg-slate-300 dark:bg-slate-700 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        {/* View All Button */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="text-center"
        >
          <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.96 }} className="inline-block">
            <Link
              href="/publications"
              className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-[#0AB600] hover:bg-[#166000] text-white transition-all shadow-xs"
            >
              <span>{t.publicationSection.browseAllBtn}</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
