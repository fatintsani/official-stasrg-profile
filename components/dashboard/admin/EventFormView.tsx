"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faFloppyDisk,
  faFlask,
  faUserTie,
  faImage,
  faSpinner,
  faBookOpen,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import CustomSelect from "@/components/elements/CustomSelect";
import ImageUploadInput from "@/components/elements/ImageUploadInput";
import RichTextEditor from "@/components/elements/RichTextEditor";

interface EventFormViewProps {
  form: {
    title: string;
    category: string;
    description: string;
    speaker: string;
    documentationUrl: string;
    image: string;
    status: string;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
}

export default function EventFormView({
  form,
  setForm,
  onSave,
  onCancel,
  isSaving,
  isEditing,
}: EventFormViewProps) {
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
            title={isId ? "Kembali ke Daftar Program" : "Back to Programs List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isEditing ? (isId ? "Mode Edit Program" : "Edit Program Mode") : (isId ? "Program Inisiatif Baru" : "New Lab Initiative")}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                {isId ? "Pusat Manajemen Inisiatif & Program Lab" : "Lab Initiatives & Programs Center"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {isEditing
                ? `${isId ? "Edit Program" : "Edit Program"}: ${form.title || (isId ? "Inisiatif" : "Initiative")}`
                : isId ? "Tambah Inisiatif / Program Lab Baru" : "Add New Lab Initiative / Program"}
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
            <span>{isEditing ? (isId ? "Simpan Perubahan" : "Save Changes") : (isId ? "Publikasikan Program" : "Publish Program")}</span>
          </button>
        </div>
      </div>

      {/* Main Form Formats */}
      <form onSubmit={onSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Basic Info & Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card: Informasi Utama Program */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "1. Informasi & Deskripsi Inisiatif" : "1. Initiative Information & Description"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Nama kegiatan/inisiatif riset, kategori, penanggung jawab, dan ikhtisar program" : "Research activity/initiative name, category, person in charge, and program overview"}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Nama / Judul Program" : "Program Name / Title"} <span className="text-[#0AB600]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder={isId ? "Contoh: Open Mind: Sesi Curah Pendapat & Riset Terapan" : "e.g. Open Mind: Applied Research & Ideation Session"}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomSelect
                    label={isId ? "Kategori Program" : "Program Category"}
                    value={form.category}
                    onChange={(val) => setForm({ ...form, category: val })}
                    options={[
                      "Open Mind",
                      isId ? "Kolokium Riset" : "Research Colloquium",
                      isId ? "Workshop Teknis" : "Technical Workshop",
                      "Mentoring & Fellowship",
                      isId ? "Inisiatif Riset" : "Research Initiative",
                      isId ? "Kuliah Tamu" : "Guest Lecture",
                    ]}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Inisiator / Pengampu / Mentor" : "Initiator / Instructor / Mentor"}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={form.speaker}
                      onChange={(e) => setForm({ ...form, speaker: e.target.value })}
                      placeholder={isId ? "Contoh: Dr. Heroe Wijanto & Tim Riset" : "e.g. Dr. Heroe Wijanto & Research Team"}
                      className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                    />
                    <FontAwesomeIcon icon={faUserTie} className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Ikhtisar & Deskripsi Lengkap Program" : "Program Overview & Full Description"}
                  required
                  value={form.description}
                  onChange={(val) => setForm({ ...form, description: val })}
                  placeholder={isId ? "Jelaskan latar belakang, tujuan program inisiatif laboratorium, ruang lingkup pembahasan, dan capaian riset..." : "Explain background, lab initiative goals, scope of discussion, and research milestones..."}
                  minHeight="180px"
                  helperText={isId ? "Format deskripsi kegiatan dengan teks tebal, miring, list poin materi, atau kutipan" : "Format program description with bold, italic, bullet points, or quotes"}
                />
              </div>
            </div>
          </div>

          {/* Right Column (1 Col): Status, Docs URL, Banner Image */}
          <div className="space-y-6">
            {/* Card: Status Inisiatif */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Status Inisiatif" : "Initiative Status"}
                </h3>
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Status Program" : "Program Status"}
                  value={form.status}
                  onChange={(val) => setForm({ ...form, status: val })}
                  options={[
                    { value: "OPEN", label: isId ? "Program Aktif (Open / Active)" : "Active Program (Open / Active)" },
                    { value: "UPCOMING", label: isId ? "Segera Hadir (Upcoming)" : "Upcoming (Upcoming)" },
                    { value: "CLOSED", label: isId ? "Selesai / Terdokumentasi (Completed)" : "Completed / Documented" },
                  ]}
                />
              </div>
            </div>

            {/* Card: Tautan Materi / Dokumentasi */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Tautan Materi / Dokumentasi" : "Materials / Documentation Link"}
                </h3>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "URL Dokumentasi Eksternal (Opsional)" : "External Documentation URL (Optional)"}
                </label>
                <input
                  type="text"
                  value={form.documentationUrl}
                  onChange={(e) => setForm({ ...form, documentationUrl: e.target.value })}
                  placeholder={isId ? "https://drive.google.com/... atau tautan materi" : "https://drive.google.com/... or materials link"}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
            </div>

            {/* Card: Banner Media */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faImage} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Foto / Banner Program" : "Program Photo / Banner"}
                </h3>
              </div>

              <ImageUploadInput
                label={isId ? "Unggah Banner Program" : "Upload Program Banner"}
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                helperText={isId ? "Mendukung JPG, PNG, WebP" : "Supports JPG, PNG, WebP"}
              />
            </div>

            {/* Bottom Action Card */}
            <div className="bg-[#0AB600]/5 border border-[#0AB600]/20 rounded-3xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                {isId
                  ? "Program ini akan otomatis ditampilkan di katalog program laboratorium dan halaman detail riset STAS-RG."
                  : "This program will automatically appear in the lab program catalog and STAS-RG detail pages."}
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
                  <span>{isEditing ? (isId ? "Simpan Perubahan" : "Save Changes") : (isId ? "Publikasikan Program" : "Publish Program")}</span>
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
