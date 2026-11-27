"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faFloppyDisk,
  faNewspaper,
  faImage,
  faSpinner,
  faCheckCircle,
  faGlobe,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import CustomSelect from "@/components/elements/CustomSelect";
import ImageUploadInput from "@/components/elements/ImageUploadInput";
import RichTextEditor from "@/components/elements/RichTextEditor";
import Checkbox from "@/components/ui/Checkbox";

interface NewsFormViewProps {
  form: {
    title: string;
    titleEn: string;
    category: string;
    excerpt: string;
    content: string;
    coverImage: string;
    author: string;
    isPublished: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
}

export default function NewsFormView({
  form,
  setForm,
  onSave,
  onCancel,
  isSaving,
  isEditing,
}: NewsFormViewProps) {
  const { language } = useLanguage();
  const isId = language !== "en";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 shadow-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="w-11 h-11 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600] hover:text-white dark:hover:bg-[#0AB600] text-[#000000] dark:text-[#FFFFFF] transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
            title={isId ? "Kembali ke Daftar Berita" : "Back to News List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isEditing ? (isId ? "Mode Edit Artikel" : "Edit Article Mode") : (isId ? "Tulis Berita Baru" : "New Article")}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                {isId ? "Pusat Informasi & Humas Lab" : "Lab Information & PR Center"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {isEditing
                ? `${isId ? "Edit Berita" : "Edit Article"}: ${form.title || (isId ? "Artikel" : "Article")}`
                : isId ? "Tulis & Terbitkan Berita Baru" : "Write & Publish New Article"}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
          >
            {isId ? "Batal" : "Cancel"}
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSaving ? (
              <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3.5 h-3.5" />
            ) : (
              <FontAwesomeIcon icon={faFloppyDisk} className="w-3.5 h-3.5" />
            )}
            <span>{isEditing ? (isId ? "Simpan Perubahan" : "Save Changes") : (isId ? "Terbitkan Berita" : "Publish Article")}</span>
          </button>
        </div>
      </div>

      {/* Main Form Formats */}
      <form onSubmit={onSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Core Titles, Excerpt, Rich Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card 1: Judul & Ringkasan */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "1. Judul & Ringkasan Berita" : "1. News Title & Excerpt"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Headline artikel, versi dwibahasa, dan cuplikan pengantar" : "Article headline, bilingual versions, and introductory excerpt"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Judul Berita (Indonesia)" : "News Title (Indonesian)"} <span className="text-[#0AB600]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder={isId ? "Contoh: Kunjungan Delegasi PT Pindad ke Laboratorium STAS-RG" : "e.g. PT Pindad Delegation Visits STAS-RG Laboratory"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Judul Berita (English)" : "News Title (English)"}
                  </label>
                  <input
                    type="text"
                    value={form.titleEn}
                    onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    placeholder={isId ? "Contoh: Delegation of PT Pindad Visits STAS-RG Laboratory" : "e.g. Delegation of PT Pindad Visits STAS-RG Laboratory"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Ringkasan / Excerpt Berita" : "News Summary / Excerpt"}
                  required
                  value={form.excerpt}
                  onChange={(val: string) => setForm({ ...form, excerpt: val })}
                  placeholder={isId ? "Ringkasan 1-2 kalimat pengantar yang akan tampil pada kartu pratinjau berita di beranda..." : "A 1-2 sentence introductory excerpt that appears on homepage news preview cards..."}
                  minHeight="120px"
                  helperText={isId ? "Format ringkasan pengantar dengan penekanan teks tebal atau miring" : "Format introductory summary with bold or italic emphasis"}
                />
              </div>
            </div>

            {/* Card 2: Konten Lengkap Berita (RichTextEditor) */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faGlobe} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "2. Naskah Lengkap Berita & Dokumentasi" : "2. Full News Article & Documentation"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Format artikel lengkap dengan teks tebal, miring, list, kutipan, dan link" : "Format full article with bold, italic, lists, quotes, and links"}
                  </p>
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Isi Lengkap Artikel / Berita" : "Full Article / News Content"}
                  value={form.content}
                  onChange={(val) => setForm({ ...form, content: val })}
                  placeholder={isId ? "Tuliskan isi berita, liputan acara, wawancara, dan rincian kegiatan laboratorium..." : "Write news content, event coverage, interviews, and lab activity details..."}
                  minHeight="320px"
                />
              </div>
            </div>
          </div>

          {/* Right Column (1 Col): Cover Media, Metadata, Status */}
          <div className="space-y-6">
            {/* Card: Kategori & Penulis */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faNewspaper} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Kategori & Pengarang" : "Category & Author"}
                </h3>
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Kategori Berita" : "News Category"}
                  value={form.category}
                  onChange={(val) => setForm({ ...form, category: val })}
                  options={[
                    isId ? "Kerjasama" : "Partnership",
                    isId ? "Riset & Prestasi" : "Research & Achievements",
                    isId ? "Kunjungan" : "Visits",
                    isId ? "Kegiatan Lab" : "Lab Activities",
                    isId ? "Seminar & Workshop" : "Seminars & Workshops",
                    isId ? "Opini & Pengumuman" : "Opinions & Announcements",
                  ]}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Nama Penulis / Redaksi" : "Author / Editorial Team"}
                </label>
                <input
                  type="text"
                  value={form.author}
                  onChange={(e) => setForm({ ...form, author: e.target.value })}
                  placeholder={isId ? "Humas STAS-RG / Tim Redaksi" : "STAS-RG Public Relations / Editorial Team"}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div className="pt-3 border-t border-black/5 dark:border-white/5">
                <Checkbox
                  id="isPublishedCheck"
                  checked={form.isPublished}
                  onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
                  label={isId ? "Langsung Publikasikan ke Portal Berita" : "Publish directly to news portal"}
                  size="md"
                />
              </div>
            </div>

            {/* Card: Cover Banner */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faImage} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Gambar Sampul (Cover Banner)" : "Cover Image Banner"}
                </h3>
              </div>

              <ImageUploadInput
                label={isId ? "Unggah Foto Utama Berita" : "Upload Main News Photo"}
                value={form.coverImage}
                onChange={(url) => setForm({ ...form, coverImage: url })}
                helperText={isId ? "Rekomendasi rasio 16:9 landscape" : "Recommended 16:9 landscape ratio"}
              />
            </div>

            {/* Bottom Actions Sticky Card */}
            <div className="bg-[#0AB600]/5 border border-[#0AB600]/20 rounded-3xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                {isId
                  ? "Berita yang berstatus dipublikasikan akan langsung muncul di Beranda dan Halaman Berita STAS-RG."
                  : "Published news articles will immediately appear on the STAS-RG Homepage and News Page."}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-3 px-4 bg-[#0AB600] hover:bg-[#166000] text-white rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <FontAwesomeIcon icon={faSpinner} className="animate-spin w-4 h-4" />
                  ) : (
                    <FontAwesomeIcon icon={faFloppyDisk} className="w-4 h-4" />
                  )}
                  <span>{isEditing ? (isId ? "Simpan Perubahan Berita" : "Save Article Changes") : (isId ? "Terbitkan Berita Baru" : "Publish New Article")}</span>
                </button>
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full py-2.5 px-4 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 rounded-2xl text-xs font-bold transition-all cursor-pointer text-center"
                >
                  {isId ? "Batal & Kembali" : "Cancel & Return"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
