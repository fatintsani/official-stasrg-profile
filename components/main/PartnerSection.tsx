"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { useLanguage } from "@/context/LanguageContext";
import EmptyState from "@/components/elements/EmptyState";

interface PartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  websiteUrl?: string | null;
  description?: string | null;
}

const partnerLogos: Record<string, string> = {
  "PT Pindad": "/assets/images/partners/collegue_pindad.png",
  "PT. Pindad (Persero)": "/assets/images/partners/collegue_pindad.png",
  "PT Bio Farma": "/assets/images/partners/collegue_biofarma.png",
  "PT Transtrack": "/assets/images/partners/collegue_transtrack.png",
  "Bandung Techno Park": "/assets/images/partners/collegue_btp.png",
  "PT Asyst": "/assets/images/partners/collegue_asycs.png",
};

export default function PartnerSection({ bgClassName }: { bgClassName?: string } = {}) {
  const { t, language } = useLanguage();
  const isId = language !== "en";
  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const loadPartners = async () => {
      try {
        const res = await fetch("/api/partners");
        const data = await res.json();
        if (res.ok && data.success && data.data) {
          setPartners(data.data);
        } else {
          setPartners([]);
        }
      } catch {
        setPartners([]);
      } finally {
        setIsLoading(false);
      }
    };
    loadPartners();
  }, []);

  return (
    <section id="partners" className={bgClassName || "w-full py-16 sm:py-20 scroll-mt-24 bg-white dark:bg-[#000000] transition-colors border-b border-slate-200/80 dark:border-slate-800/80"}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600]" />
            <span>{t.partners.tag}</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight mt-3 mb-3">
            {t.partners.title}
          </h2>
          <p className="max-w-xl mx-auto text-slate-600 dark:text-slate-400 text-xs sm:text-sm leading-relaxed">
            {t.partners.description}
          </p>
        </motion.div>

        {isLoading ? (
          <div className="py-12 text-center text-slate-400 text-xs font-semibold">
            {isId ? "Memuat mitra strategis..." : "Loading strategic partners..."}
          </div>
        ) : partners.length === 0 ? (
          <div className="max-w-5xl mx-auto">
            <EmptyState
              title={isId ? "Belum Ada Mitra Kerjasama" : "No Partner Data"}
              message={isId ? "Belum ada data mitra industri yang terdaftar di database saat ini." : "No industrial partners are registered in the database at this time."}
            />
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-4 sm:gap-6 max-w-5xl mx-auto">
            {partners.map((item, idx) => (
              <motion.div
                key={item.id || idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="bg-white dark:bg-[#000000] rounded-2xl p-6 border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col items-center justify-center text-center group cursor-pointer shadow-xs"
              >
                <div className="h-14 flex items-center justify-center mb-3.5">
                  <img
                    src={item.logoUrl || partnerLogos[item.name] || "/assets/images/partners/collegue_pindad.png"}
                    alt={item.name}
                    className="max-h-12 max-w-[130px] object-contain group-hover:scale-105 transition-transform duration-200"
                  />
                </div>
                <h4 className="text-xs font-bold text-slate-900 dark:text-white mb-1 line-clamp-1">{item.name}</h4>
                <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-tight line-clamp-1">{item.category}</p>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
