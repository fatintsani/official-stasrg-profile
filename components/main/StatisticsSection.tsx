"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

const statImages = [
  "/assets/images/icon/statistik/prototipe.png",
  "/assets/images/icon/statistik/publikasi.png",
  "/assets/images/icon/statistik/mitra.png",
  "/assets/images/icon/statistik/karya.png",
];

const statLinks = ["/research", "/publications", "/about", "/about"];

interface StatData {
  tag?: string;
  title?: string;
  description?: string;
  items: { number: string; label: string; sub: string }[];
}

export default function StatisticsSection() {
  const { t, language } = useLanguage();
  const [dbStats, setDbStats] = useState<StatData | null>(null);

  useEffect(() => {
    const loadStats = async () => {
      try {
        const res = await fetch("/api/site-settings/stats");
        const data = await res.json();
        if (res.ok && data.success && data.data?.items?.length > 0) {
          setDbStats(data.data);
        }
      } catch {
        // fallback
      }
    };
    loadStats();
  }, []);

  const tag = (language === "id" && dbStats?.tag) || t.stats.tag || "INOVASI UNGGULAN";
  const title = (language === "id" && dbStats?.title) || t.stats.title || "Proyek Riset & Sistem Terapan";
  const description = (language === "id" && dbStats?.description) || t.stats.description || "Temukan prototipe vokasi berdampak tinggi kami yang menghubungkan rekayasa sensor, edge computing, dan aplikasi pertahanan.";
  const items = (language === "id" && dbStats?.items?.length) ? dbStats.items : t.stats.items;

  return (
    <section className="w-full py-16 sm:py-20 bg-slate-50 dark:bg-[#050505] transition-colors border-y border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-12 sm:mb-16"
        >
          <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 bg-[#0AB600]/10 dark:bg-[#0AB600]/20 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-4">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{tag}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4">
            {title}
          </h2>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto">
            {description}
          </p>
        </motion.div>

        {/* 4 Feature Columns with #0AB600 and zero drop shadows */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.1 }}
              whileHover={{ y: -5 }}
              className="flex flex-col justify-between p-6 sm:p-7 rounded-2xl sm:rounded-[24px] bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] dark:hover:border-[#0AB600] transition-all group"
            >
              <div>
                {/* Custom PNG Icon + Metric Counter */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-14 h-14 sm:w-16 sm:h-16 relative flex items-center justify-start select-none">
                    <Image
                      src={statImages[idx] || statImages[0]}
                      alt={item.label}
                      width={64}
                      height={64}
                      className="w-full h-full object-contain group-hover:scale-108 transition-transform duration-300"
                    />
                  </div>
                  <span className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                    {item.number}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1.5 leading-snug group-hover:text-[#0AB600] transition-colors">
                  {item.label}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.sub}
                </p>
              </div>

              <Link
                href={statLinks[idx] || "/research"}
                className="pt-4 mt-5 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 group-hover:text-[#0AB600] transition-colors cursor-pointer"
              >
                <span>{t.stats.learnMore || "Pelajari Detail"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
