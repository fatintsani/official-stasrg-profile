"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot,
  faEnvelope,
  faClock,
  faPaperPlane,
  faCircleCheck,
  faArrowUpRightFromSquare,
  faPhone,
  faComments,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

export default function ContactPage() {
  const { t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    institution: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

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
              <FontAwesomeIcon icon={faComments} className="w-3 h-3" />
              <span>{t.contactPage.tag}</span>
            </div>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-4 leading-tight">
              {t.contactPage.title}
            </h1>

            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-6 max-w-2xl font-normal">
              {t.contactPage.description}
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-slate-300 text-xs font-semibold">
                <FontAwesomeIcon icon={faEnvelope} className="text-[#0AB600]" />
                <span>Respon Resmi Laboratorium 1-2 Hari Kerja</span>
              </span>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Contact Info Column */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] md:rounded-tl-[56px] p-8 border border-slate-200 dark:border-slate-800">
              <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6 tracking-tight">
                {t.contactPage.hqTitle}
              </h2>

              <div className="space-y-6 text-xs sm:text-sm text-slate-600 dark:text-slate-400">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] dark:bg-[#166000] text-[#0AB600] flex items-center justify-center flex-shrink-0 border border-[#0AB600]/40">
                    <FontAwesomeIcon icon={faLocationDot} className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">{t.contactPage.addressLabel}</h3>
                    <p className="leading-relaxed whitespace-pre-line">
                      {t.contactPage.addressLines}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] dark:bg-[#166000] text-[#0AB600] flex items-center justify-center flex-shrink-0 border border-[#0AB600]/40">
                    <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">{t.contactPage.emailLabel}</h3>
                    <p>stasrg@telkomuniversity.ac.id</p>
                    <p>tri.brotoharsono@telkomuniversity.ac.id</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-[#FFFFFF] dark:bg-[#166000] text-[#0AB600] flex items-center justify-center flex-shrink-0 border border-[#0AB600]/40">
                    <FontAwesomeIcon icon={faClock} className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white mb-1">{t.contactPage.hoursLabel}</h3>
                    <p>{t.contactPage.hoursTime}</p>
                    <p className="text-xs text-slate-400 dark:text-slate-500">{t.contactPage.hoursSub}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Map Link Card */}
            <div className="bg-[#0AB600] text-white rounded-3xl md:rounded-[36px] md:rounded-bl-[56px] p-8 border border-[#0AB600] relative overflow-hidden">
              <h3 className="text-lg font-bold mb-2 text-white">{t.contactPage.visitTitle}</h3>
              <p className="text-white/90 text-xs leading-relaxed mb-6 font-normal">
                {t.contactPage.visitDesc}
              </p>
              <a
                href="https://maps.google.com/?q=Telkom+University+Bandung"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white hover:bg-slate-100 text-[#0AB600] font-bold text-xs px-5 py-3 rounded-full transition-all hover:scale-105 active:scale-95 cursor-pointer"
              >
                <span>{t.contactPage.mapBtn}</span>
                <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-[#0AB600]" />
              </a>
            </div>
          </motion.div>

          {/* Form Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-7"
          >
            <div className="bg-white dark:bg-[#000000] rounded-3xl md:rounded-[36px] md:rounded-tr-[56px] p-8 sm:p-10 border border-slate-200 dark:border-slate-800">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">
                {t.contactPage.formTitle}
              </h2>
              <p className="text-slate-500 dark:text-slate-400 text-xs sm:text-sm mb-8">
                {t.contactPage.formDesc}
              </p>

              {submitted ? (
                <div className="bg-[#FFFFFF] dark:bg-[#166000] border border-[#0AB600]/40 rounded-2xl p-8 text-center">
                  <div className="w-12 h-12 bg-[#0AB600] text-white rounded-full flex items-center justify-center mx-auto mb-4">
                    <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold text-[#166000] dark:text-[#0AB600] mb-2">
                    {t.contactPage.formSubmittedTitle}
                  </h3>
                  <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm mb-6 leading-relaxed">
                    {t.contactPage.formSubmittedDesc} <strong>{formData.email}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", institution: "", subject: "", message: "" });
                    }}
                    className="text-xs font-bold text-[#0AB600] hover:underline"
                  >
                    {t.contactPage.formResendBtn}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        {t.contactPage.nameLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder={t.contactPage.namePlaceholder}
                        className="w-full px-4 py-3 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0AB600] text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        {t.contactPage.emailInputLabel}
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder={t.contactPage.emailPlaceholder}
                        className="w-full px-4 py-3 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0AB600] text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        {t.contactPage.instLabel}
                      </label>
                      <input
                        type="text"
                        value={formData.institution}
                        onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                        placeholder={t.contactPage.instPlaceholder}
                        className="w-full px-4 py-3 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0AB600] text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                        {t.contactPage.subjectLabel}
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        placeholder={t.contactPage.subjectPlaceholder}
                        className="w-full px-4 py-3 rounded-full border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0AB600] text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      {t.contactPage.messageLabel}
                    </label>
                    <textarea
                      rows={5}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder={t.contactPage.messagePlaceholder}
                      className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:border-[#0AB600] text-xs sm:text-sm bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 placeholder-slate-400 dark:placeholder-slate-500"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    className="btn-pill-primary w-full py-3.5 rounded-full font-bold text-xs sm:text-sm text-white bg-[#0AB600] hover:bg-[#166000] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>{t.contactPage.submitBtn}</span>
                    <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
