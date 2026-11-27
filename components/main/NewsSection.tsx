"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faCalendarDay } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  coverImage?: string | null;
  author: string;
  createdAt: string;
}

export default function NewsSection() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [news, setNews] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await fetch("/api/news");
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setNews(data.data.slice(0, 2));
        } else {
          setNews([]);
        }
      } catch {
        setNews([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadNews();
  }, []);

  return (
    <section id="news" className="w-full py-16 sm:py-20 scroll-mt-24 bg-slate-50 dark:bg-[#050505] transition-colors border-y border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{t.newsSection.tag}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-3">
            {t.newsSection.title}
          </h2>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
            {t.newsSection.description}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="py-16 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat data berita & artikel..." : "Loading news & articles..."}
          </div>
        ) : news.length === 0 ? (
          <div className="mb-12">
            <EmptyState
              title={isId ? "Belum Ada Berita Riset" : "No Research News"}
              message={isId ? "Belum ada berita atau artikel riset yang terdaftar di database saat ini." : "No news or research articles are registered in the database at this time."}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
            {news.map((article, idx) => (
              <motion.div
                key={article.id}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] md:rounded-tr-[56px] md:rounded-bl-[56px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group shadow-xs hover:shadow-lg hover:shadow-[#0AB600]/10"
              >
                <div>
                  <Link href={`/news/${article.slug || article.id}`} className="block">
                    <div className="relative h-60 w-full bg-slate-100 dark:bg-slate-900 overflow-hidden border-b border-slate-100 dark:border-slate-800">
                      <img
                        src={article.coverImage || "/assets/images/event/18082025.png"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute top-3 left-3 bg-white/95 dark:bg-slate-900/95 text-[#0AB600] text-[11px] font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-[11px] font-semibold text-slate-400 dark:text-slate-500 mb-2">
                        <FontAwesomeIcon icon={faCalendarDay} className="w-3 h-3 text-[#0AB600]" />
                        <span>
                          {article.createdAt.includes("-")
                            ? new Date(article.createdAt).toLocaleDateString(isId ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric" })
                            : article.createdAt}
                        </span>
                      </div>
                      <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors line-clamp-2">
                        {article.title}
                      </h3>
                      {article.excerpt?.includes("<") ? (
                        <div
                          className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 prose prose-xs dark:prose-invert max-w-none [&>p]:mb-0"
                          dangerouslySetInnerHTML={{ __html: article.excerpt }}
                        />
                      ) : (
                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>

                <div className="px-6 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-end bg-slate-50/50 dark:bg-slate-900/30">
                  <Link
                    href={`/news/${article.slug || article.id}`}
                    className="btn-card-primary"
                  >
                    <span>{t.newsSection.readFullBtn}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                  </Link>
                </div>
              </motion.div>
            ))}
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
              href="/news"
              className="btn-pill-primary inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-sm bg-[#0AB600] hover:bg-[#166000] text-white transition-all"
            >
              <span>{t.newsSection.exploreAllBtn}</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3.5 h-3.5" />
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
