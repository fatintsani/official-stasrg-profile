"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faCalendarDays,
  faUserTie,
  faShareNodes,
  faCheck,
  faSpinner,
  faNewspaper,
  faRobot,
  faHandshake,
  faFlask,
  faClock,
  faBuilding,
  faQuoteLeft,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface NewsArticleDetail {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  author: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
  relatedArticles?: NewsArticleDetail[];
}

export default function NewsDetailPage() {
  const { slug } = useParams() as { slug: string };
  const router = useRouter();
  const { language } = useLanguage();
  const isId = language !== "en";

  const [article, setArticle] = useState<NewsArticleDetail | null>(null);
  const [relatedArticles, setRelatedArticles] = useState<NewsArticleDetail[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);

  useEffect(() => {
    let isMounted = true;
    const fetchArticle = async () => {
      try {
        const res = await fetch(`/api/news/${slug}`);
        const data = await res.json();

        if (isMounted && res.ok && data.success && data.data) {
          setArticle(data.data);
          if (data.data.relatedArticles && data.data.relatedArticles.length > 0) {
            setRelatedArticles(data.data.relatedArticles);
          } else {
            // Fallback fetch all news
            const allRes = await fetch("/api/news");
            const allData = await allRes.json();
            if (allData.success && allData.data) {
              setRelatedArticles(
                allData.data
                  .filter((a: NewsArticleDetail) => a.slug !== slug && a.id !== slug)
                  .slice(0, 3)
              );
            }
          }
        } else if (isMounted) {
          setArticle(null);
        }
      } catch (err) {
        console.error("Fetch News Article Error:", err);
        if (isMounted) setArticle(null);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    if (slug) {
      fetchArticle();
    }

    return () => {
      isMounted = false;
    };
  }, [slug]);

  const handleShareLink = () => {
    if (typeof window !== "undefined") {
      navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    }
  };

  const handleAskNara = () => {
    if (typeof window !== "undefined" && article) {
      window.dispatchEvent(
        new CustomEvent("open-nara-chat", {
          detail: {
            prompt: isId
              ? `Halo NARA, tolong rangkum dan jelaskan pokok informasi dari berita rilis "${article.title}"!`
              : `Hello NARA, please summarize and explain the key points of the news article "${article.title}"!`,
            mode: "general",
          },
        })
      );
    }
  };

  if (isLoading) {
    return (
      <div className="w-full min-h-[70vh] flex flex-col items-center justify-center pt-32 pb-24 bg-white dark:bg-[#000000]">
        <LoadingTemplate
          title={isId ? "Memuat Naskah Rilis Berita..." : "Loading News Article..."}
          subtitle={isId ? "Mengambil isi publikasi artikel dan dokumentasi CoE STAS-RG" : "Fetching article content and media"}
        />
      </div>
    );
  }

  if (!article) {
    return (
      <div className="w-full pt-32 pb-24 max-w-5xl mx-auto px-4 sm:px-6">
        <EmptyState
          title={isId ? "Berita Tidak Ditemukan" : "News Article Not Found"}
          message={
            isId
              ? "Naskah artikel berita yang Anda tuju tidak ditemukan atau telah dipindahkan."
              : "The requested news article could not be found or has been moved."
          }
        />
        <div className="text-center mt-6">
          <Link
            href="/news"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0AB600] text-white font-bold text-xs hover:bg-[#166000] transition-colors cursor-pointer"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
            <span>{isId ? "Kembali ke Berita & Rilis" : "Back to News & Releases"}</span>
          </Link>
        </div>
      </div>
    );
  }

  const coverImg = article.coverImage || "/assets/images/event/18082025.png";
  const formattedDate = article.publishedAt || article.createdAt;

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Breadcrumb & Navigation */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
            <Link href="/" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Beranda" : "Home"}
            </Link>
            <span>/</span>
            <Link href="/news" className="hover:text-[#0AB600] transition-colors">
              {isId ? "Kabar & Berita" : "News & Updates"}
            </Link>
            <span>/</span>
            <span className="text-[#0AB600] font-bold truncate max-w-xs sm:max-w-md">
              {article.title}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleShareLink}
              className="btn-card-outline"
            >
              <FontAwesomeIcon icon={copiedLink ? faCheck : faShareNodes} className="w-3 h-3 text-[#0AB600]" />
              <span>{copiedLink ? (isId ? "Tersalin!" : "Copied!") : (isId ? "Bagikan" : "Share")}</span>
            </button>
            <Link
              href="/news"
              className="btn-card-outline"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-3 h-3" />
              <span>{isId ? "Kembali ke Berita" : "Back to News"}</span>
            </Link>
          </div>
        </div>

        {/* Hero Article Header Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] bg-slate-900 text-white p-8 sm:p-12 lg:p-14 border border-slate-800 overflow-hidden mb-12"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/15 pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-extrabold uppercase tracking-wider">
                <FontAwesomeIcon icon={faNewspaper} className="w-3 h-3" />
                <span>{article.category}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faCalendarDays} className="text-[#0AB600]" />
                <span>
                  {formattedDate.includes("-")
                    ? new Date(formattedDate).toLocaleDateString(isId ? "id-ID" : "en-US", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })
                    : formattedDate}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-800 border border-slate-700 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faUserTie} className="text-[#0AB600]" />
                <span>{article.author}</span>
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-5xl font-extrabold tracking-tight text-white leading-tight">
              {article.title}
            </h1>

            {article.titleEn && (
              <p className="text-sm sm:text-base font-medium text-slate-400 italic">
                {article.titleEn}
              </p>
            )}

            {article.excerpt?.includes("<") ? (
              <div
                className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal pt-2 prose prose-invert max-w-none [&>p]:mb-0"
                dangerouslySetInnerHTML={{ __html: article.excerpt }}
              />
            ) : (
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-normal pt-2">
                {article.excerpt}
              </p>
            )}

            <div className="pt-4 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleAskNara}
                className="btn-soft-primary-2xl px-5 py-3 text-xs sm:text-sm"
              >
                <FontAwesomeIcon icon={faRobot} className="w-4 h-4" />
                <span>{isId ? "Tanya NARA AI tentang Berita Ini" : "Ask NARA AI About This Story"}</span>
              </button>

              <Link
                href="/research"
                className="btn-soft-dark-2xl px-5 py-3 text-xs sm:text-sm"
              >
                <FontAwesomeIcon icon={faFlask} className="w-4 h-4 text-[#0AB600]" />
                <span>{isId ? "Eksplorasi Proyek Riset" : "Explore Research Projects"}</span>
              </Link>
            </div>
          </div>
        </motion.div>

        {/* 2-Column Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-16">
          
          {/* Main 8-Columns Article Story */}
          <div className="lg:col-span-8 space-y-8">
            
            {/* Featured Image */}
            <div className="relative w-full aspect-16/9 sm:h-[420px] rounded-3xl overflow-hidden bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
              <img
                src={coverImg}
                alt={article.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 px-3 py-1 rounded-full bg-black/70 text-white text-[10px] font-semibold backdrop-blur-xs border border-white/20">
                {isId ? "Dokumentasi Humas & Riset CoE STAS-RG" : "CoE STAS-RG PR & Research Documentation"}
              </div>
            </div>

            {/* Excerpt Highlight Box */}
            <div className="p-6 sm:p-8 rounded-3xl bg-slate-50 dark:bg-slate-900/60 border-l-4 border-[#0AB600] border-y border-r border-slate-200 dark:border-slate-800 relative">
              <FontAwesomeIcon icon={faQuoteLeft} className="w-6 h-6 text-[#0AB600]/40 absolute top-4 right-6" />
              {article.excerpt?.includes("<") ? (
                <div
                  className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed italic rich-text-content"
                  dangerouslySetInnerHTML={{ __html: article.excerpt }}
                />
              ) : (
                <p className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-200 leading-relaxed italic">
                  "{article.excerpt}"
                </p>
              )}
            </div>

            {/* Full Story Content Body */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 space-y-5 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {article.content?.includes("<") ? (
                <div
                  className="rich-text-content space-y-4 font-sans text-slate-700 dark:text-slate-300"
                  dangerouslySetInnerHTML={{ __html: article.content }}
                />
              ) : (
                <div className="space-y-4 whitespace-pre-wrap font-sans">
                  {article.content}
                </div>
              )}

              {/* Editorial Stamp */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-[#0AB600] text-white flex items-center justify-center font-bold text-xs">
                    S
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white">{isId ? "Redaksi Humas CoE STAS-RG" : "CoE STAS-RG PR Editorial"}</span>
                    <p className="text-[10px]">Fakultas Ilmu Terapan, Universitas Telkom</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShareLink}
                    className="px-3 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-[#0AB600] hover:text-white text-slate-700 dark:text-slate-200 font-bold transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                  >
                    <FontAwesomeIcon icon={faShareNodes} className="mr-1.5" />
                    <span>{isId ? "Bagikan Berita" : "Share Article"}</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Context Banner: Related Research */}
            <div className="p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-[#0AB600] to-[#166000] text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="text-base sm:text-lg font-bold">
                  {isId ? "Tertarik dengan Riset & Prototipe Terkait?" : "Interested in Related Prototypes?"}
                </h3>
                <p className="text-xs sm:text-sm text-white/90 mt-1 max-w-lg">
                  {isId
                    ? "Jelajahi spesifikasi teknis lengkap, sensorik, dan data pengujian prototipe inovasi di katalog riset kami."
                    : "Explore technical specs, sensors, and field-testing data in our applied research catalog."}
                </p>
              </div>

              <Link
                href="/research"
                className="px-5 py-3 rounded-2xl bg-white text-[#0AB600] hover:bg-slate-100 font-bold text-xs sm:text-sm transition-all shrink-0 active:scale-95"
              >
                <span>{isId ? "Buka Katalog Riset" : "View Research"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="ml-1.5" />
              </Link>
            </div>

          </div>

          {/* Sidebar 4-Columns */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Factsheet Box */}
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-slate-900 dark:text-white mb-4 flex items-center gap-2 pb-3 border-b border-slate-100 dark:border-slate-800">
                <FontAwesomeIcon icon={faClock} className="text-[#0AB600]" />
                <span>{isId ? "Informasi Rilis" : "Release Overview"}</span>
              </h3>

              <div className="space-y-3.5 text-xs">
                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Kategori Topik" : "Topic"}</p>
                  <p className="font-bold text-[#0AB600] mt-0.5">{article.category}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Tanggal Rilis" : "Date"}</p>
                  <p className="font-bold text-slate-900 dark:text-white mt-0.5">
                    {formattedDate.includes("-")
                      ? new Date(formattedDate).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })
                      : formattedDate}
                  </p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Penulis / Sumber" : "Author / Source"}</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 mt-0.5">{article.author}</p>
                </div>

                <div>
                  <p className="text-[10px] text-slate-400 uppercase font-bold">{isId ? "Institusi Penerbit" : "Institution"}</p>
                  <p className="font-medium text-slate-700 dark:text-slate-300 mt-0.5">CoE STAS-RG, Telkom University</p>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-100 dark:border-slate-800">
                <Link
                  href="/contact"
                  className="w-full py-3 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
                >
                  <FontAwesomeIcon icon={faHandshake} />
                  <span>{isId ? "Hubungi Kami" : "Contact Us"}</span>
                </Link>
              </div>
            </div>
          </div>

        </div>

        {/* Related News Articles Section */}
        {relatedArticles.length > 0 && (
          <div className="pt-12 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0AB600]">
                  {isId ? "RILIS BERITA LAINNYA" : "OTHER NEWS & STORIES"}
                </span>
                <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-1">
                  {isId ? "Kabar & Perkembangan Lapangan Terbaru" : "Latest Updates & Field Reports"}
                </h3>
              </div>
              <Link
                href="/news"
                className="text-xs font-bold text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1"
              >
                <span>{isId ? "Lihat Semua Berita" : "View All News"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((rel) => {
                const relImg = rel.coverImage || "/assets/images/event/18082025.png";
                const relDate = rel.publishedAt || rel.createdAt;
                return (
                  <Link
                    key={rel.id || rel.slug}
                    href={`/news/${rel.slug || rel.id}`}
                    className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between group hover:-translate-y-1"
                  >
                    <div>
                      <div className="h-44 bg-slate-100 dark:bg-slate-800 relative overflow-hidden">
                        <img
                          src={relImg}
                          alt={rel.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-white/90 dark:bg-slate-900/90 text-[#0AB600] text-[10px] font-bold border border-slate-200 dark:border-slate-700">
                          {rel.category}
                        </span>
                      </div>
                      <div className="p-5">
                        <p className="text-[10px] font-semibold text-slate-400 mb-1.5 flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faCalendarDays} className="text-[#0AB600]" />
                          <span>
                            {relDate && relDate.includes("-")
                              ? new Date(relDate).toLocaleDateString("id-ID", {
                                  day: "numeric",
                                  month: "short",
                                  year: "numeric",
                                })
                              : relDate}
                          </span>
                        </p>
                        <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 group-hover:text-[#0AB600] transition-colors mb-2">
                          {rel.title}
                        </h4>
                        <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                          {rel.excerpt}
                        </p>
                      </div>
                    </div>
                    <div className="px-5 py-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-[#0AB600]">
                      <span>{isId ? "Baca Selengkapnya" : "Read Full Story"}</span>
                      <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
