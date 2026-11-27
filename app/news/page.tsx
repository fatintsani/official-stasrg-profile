"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarDays,
  faArrowRight,
  faSpinner,
  faNewspaper,
  faClock,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  author: string;
  createdAt: string;
}

export default function NewsPage() {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [articles, setArticles] = useState<NewsItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadNews = async () => {
      try {
        const res = await fetch("/api/news");
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setArticles(data.data);
        } else {
          setArticles([]);
        }
      } catch {
        setArticles([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadNews();
  }, []);

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contemporary Asymmetric Rounded Hero Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 sm:p-12 lg:p-16 border border-slate-800 overflow-hidden mb-12"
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
              <FontAwesomeIcon icon={faNewspaper} className="w-3 h-3" />
              <span>{t.newsPage.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {t.newsPage.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {t.newsPage.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faClock} className="text-[#0AB600]" />
                <span>{isId ? "Rilis Berita Riset Terkini" : "Latest Research News Releases"}</span>
              </span>
            </div>
          </div>
        </motion.div>

        {isLoading ? (
          <div className="py-12">
            <LoadingTemplate
              title={isId ? "Memuat Berita & Artikel..." : "Loading News & Articles..."}
              subtitle={isId ? "Mengambil rilis publikasi dan dokumentasi kegiatan CoE STAS-RG" : "Fetching activity releases and documentation"}
            />
          </div>
        ) : articles.length === 0 ? (
          <div className="mb-16">
            <EmptyState
              title={isId ? "Belum Ada Berita" : "No News Found"}
              message={isId ? "Belum ada data berita atau artikel yang terdaftar di database saat ini." : "No news articles found in the database at this time."}
            />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto mb-16">
            {articles.map((article, idx) => (
              <motion.article
                key={article.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{ y: -6 }}
                className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] md:rounded-tr-[56px] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group"
              >
                <div>
                  <Link href={`/news/${article.slug || article.id}`} className="block">
                    <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800">
                      <img
                        src={article.coverImage || "/assets/images/event/18082025.png"}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                      <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 text-[#0AB600] text-xs font-bold px-3 py-1 rounded-full border border-slate-200 dark:border-slate-700">
                        {article.category}
                      </div>
                    </div>

                    <div className="p-7">
                      <div className="flex items-center gap-2 text-xs font-semibold text-slate-400 dark:text-slate-500 mb-2.5">
                        <FontAwesomeIcon icon={faCalendarDays} className="w-3.5 h-3.5 text-[#0AB600]" />
                        <span>
                          {article.createdAt.includes("-")
                            ? new Date(article.createdAt).toLocaleDateString(isId ? "id-ID" : "en-US", { day: "numeric", month: "long", year: "numeric" })
                            : article.createdAt}
                        </span>
                      </div>

                      <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-3 leading-snug group-hover:text-[#0AB600] transition-colors line-clamp-2">
                        {article.title}
                      </h2>

                      {article.excerpt?.includes("<") ? (
                        <div
                          className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 prose prose-xs dark:prose-invert max-w-none [&>p]:mb-0"
                          dangerouslySetInnerHTML={{ __html: article.excerpt }}
                        />
                      ) : (
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                          {article.excerpt}
                        </p>
                      )}
                    </div>
                  </Link>
                </div>

                <div className="px-7 py-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/30">
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    {isId ? "Oleh:" : "By:"} <strong className="text-slate-700 dark:text-slate-300">{article.author}</strong>
                  </span>

                  <Link
                    href={`/news/${article.slug || article.id}`}
                    className="btn-card-primary"
                  >
                    <span>{t.newsPage.readMoreBtn}</span>
                    <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
                  </Link>
                </div>
              </motion.article>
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
              alt="STAS News Inquiries"
              width={90}
              height={90}
              className="w-full h-full object-contain mx-auto"
            />
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            {t.newsPage.ctaTitle}
          </h2>
          <p className="text-white/90 text-xs sm:text-sm max-w-xl mx-auto mb-8 leading-relaxed font-normal">
            {t.newsPage.ctaDesc}
          </p>
          <Link
            href="/contact"
            className="btn-soft-light-pill inline-flex items-center gap-2 px-7 py-3.5 text-xs sm:text-sm"
          >
            <span>{t.newsPage.ctaBtn}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3 text-[#0AB600]" />
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
