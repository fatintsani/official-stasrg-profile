"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faFloppyDisk,
  faBookOpen,
  faUsers,
  faLink,
  faSpinner,
  faQuoteRight,
  faGlobe,
  faFlask,
  faAward,
  faHandshake,
  faBuildingColumns,
} from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "@/components/elements/CustomSelect";
import RichTextEditor from "@/components/elements/RichTextEditor";
import { useLanguage } from "@/context/LanguageContext";

interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  category: string;
}

interface PublicationFormViewProps {
  form: {
    title: string;
    authors: string;
    year: number;
    type: string;
    venue: string;
    doi: string;
    link: string;
    citations: number;
    abstract: string;
    indexing?: string;
    contribution?: string;
    validation?: string;
    impact?: string;
    affiliation?: string;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
  teamList?: TeamMemberItem[];
}

export default function PublicationFormView({
  form,
  setForm,
  onSave,
  onCancel,
  isSaving,
  isEditing,
  teamList = [],
}: PublicationFormViewProps) {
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
            title={isId ? "Kembali ke Daftar Publikasi" : "Back to Publications List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isEditing ? (isId ? "Mode Edit Publikasi" : "Edit Publication Mode") : (isId ? "Publikasi Ilmiah Baru" : "New Scientific Publication")}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                {isId ? "Pusat Basis Data Paper & Sitasi" : "Paper Database & Citation Center"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {isEditing
                ? `${isId ? "Edit Publikasi" : "Edit Publication"}: ${form.title || (isId ? "Paper" : "Paper")}`
                : (isId ? "Tambah Publikasi Ilmiah Baru" : "Add New Scientific Publication")}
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
            <span>{isEditing ? (isId ? "Simpan Perubahan" : "Save Changes") : (isId ? "Simpan Publikasi" : "Publish Paper")}</span>
          </button>
        </div>
      </div>

      {/* Main Form Formats */}
      <form onSubmit={onSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Core Metadata & Abstract */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card 1: Identitas Naskah Ilmiah */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faBookOpen} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "1. Identitas & Informasi Naskah" : "1. Paper Identity & Manuscript Details"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Judul paper, nama penulis, dan penerbit jurnal" : "Paper title, author names, and journal publisher"}
                  </p>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Judul Paper / Naskah Ilmiah" : "Paper Title / Manuscript"} <span className="text-[#0AB600]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  placeholder={isId ? "Contoh: Design and Realization of Microstrip Antenna Array for C-Band Radar Applications" : "e.g. Design and Realization of Microstrip Antenna Array for C-Band Radar Applications"}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80">
                    {isId ? "Nama-nama Penulis (Authors)" : "Author Names"} <span className="text-[#0AB600]">*</span>
                  </label>
                  <span className="text-[10px] text-[#0AB600] font-medium">
                    {isId ? "Klik nama di bawah untuk tambah/hapus penulis" : "Click team chip below to toggle author"}
                  </span>
                </div>
                <input
                  type="text"
                  required
                  value={form.authors}
                  onChange={(e) => setForm({ ...form, authors: e.target.value })}
                  placeholder="Heroe Wijanto, Fatin Naufal, Ratna Mayasari, et al."
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
                {teamList.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-[#000000]/40 dark:text-[#FFFFFF]/40 mr-1 font-semibold">
                      {isId ? "Peneliti STAS-RG:" : "STAS-RG Researchers:"}
                    </span>
                    {teamList.map((m) => {
                      const authorList = (form.authors || "").split(",").map((a: string) => a.trim()).filter(Boolean);
                      const isIncluded = authorList.includes(m.name);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (isIncluded) {
                              const updated = authorList.filter((a: string) => a !== m.name).join(", ");
                              setForm({ ...form, authors: updated });
                            } else {
                              const updated = authorList.length > 0 ? `${form.authors.trim().replace(/,\s*$/, "")}, ${m.name}` : m.name;
                              setForm({ ...form, authors: updated });
                            }
                          }}
                          className={`px-3 py-1 rounded-full text-[10px] font-medium transition-all flex items-center gap-1.5 cursor-pointer ${
                            isIncluded
                              ? "bg-[#0AB600] text-white shadow-sm"
                              : "bg-black/5 dark:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-[#0AB600]/20 hover:text-[#0AB600]"
                          }`}
                        >
                          <i className={`fa-solid ${isIncluded ? "fa-check" : "fa-plus"} text-[9px]`}></i>
                          <span>{m.name.split(",")[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Nama Jurnal / Konferensi / Publisher (Venue)" : "Journal / Conference / Publisher Venue"} <span className="text-[#0AB600]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.venue}
                  onChange={(e) => setForm({ ...form, venue: e.target.value })}
                  placeholder="Contoh: IEEE Transactions on Antennas and Propagation (Scopus Q1)"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Indeksasi & Reputasi" : "Indexation & Quartile"}
                  </label>
                  <input
                    type="text"
                    value={form.indexing || ""}
                    onChange={(e) => setForm({ ...form, indexing: e.target.value })}
                    placeholder={isId ? "Contoh: Scopus Q1 / IEEE Xplore / SINTA 1 Terakreditasi" : "e.g. Scopus Q1 / IEEE Xplore / SINTA 1"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Laboratorium Afiliasi" : "Affiliated Lab"}
                  </label>
                  <input
                    type="text"
                    value={form.affiliation || ""}
                    onChange={(e) => setForm({ ...form, affiliation: e.target.value })}
                    placeholder="Contoh: CoE STAS-RG Telkom University"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>
            </div>

            {/* Card 2: Abstrak Ilmiah */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faQuoteRight} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "2. Abstrak Naskah Ilmiah" : "2. Scientific Abstract"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Uraian abstrak penelitian, metodologi, dan temuan utama" : "Research abstract, methodology, and key findings"}
                  </p>
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Isi Abstrak Makalah Ilmiah" : "Scientific Abstract Content"}
                  value={form.abstract || ""}
                  onChange={(val: string) => setForm({ ...form, abstract: val })}
                  placeholder={isId ? "Makalah ini memaparkan desain antena mikrostrip array pita C dengan efisiensi tinggi serta polarisasi linier ganda untuk aplikasi pengawasan maritim dan pertahanan pesisir..." : "This paper presents the design of a high-efficiency C-Band microstrip antenna array for maritime surveillance..."}
                  minHeight="140px"
                />
              </div>
            </div>

            {/* Card 3: Kontribusi & Validasi Ilmiah (Key Takeaways) */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "3. Kontribusi Keilmuan & Validasi Peer-Reviewed" : "3. Scientific Contribution & Peer-Review Validation"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Sorotan kontribusi inovasi dan integritas akademik" : "Core scientific innovations and academic peer-review integrity"}
                  </p>
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Kontribusi Keilmuan Terapan (Applied Scientific Contribution)" : "Applied Scientific Contribution"}
                  value={form.contribution || ""}
                  onChange={(val: string) => setForm({ ...form, contribution: val })}
                  placeholder={isId ? "Contoh: Menghadirkan pembaruan metodologi instrumentasi sensor dan arsitektur pemrosesan data real-time." : "e.g. Proposes an innovative sensor instrumentation methodology and real-time processing pipeline."}
                  minHeight="120px"
                  helperText={isId ? "Format poin kontribusi, penekanan teks penting atau metodologi terapan" : "Format contribution points, key findings, and methodologies"}
                />
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Validasi Peer-Reviewed & Akreditasi" : "Peer-Reviewed Validation & Accreditation"}
                  value={form.validation || ""}
                  onChange={(val: string) => setForm({ ...form, validation: val })}
                  placeholder={isId ? "Contoh: Telah melalui tinjauan sejawat ketat oleh dewan editor terkemuka dan memenuhi standar integritas akademik." : "e.g. Rigorously peer-reviewed by international editorial board meeting strict academic benchmarks."}
                  minHeight="120px"
                  helperText={isId ? "Format status validasi, akreditasi jurnal/konferensi, atau standar review" : "Validation status, journal accreditation tier, or review rigor"}
                />
              </div>
            </div>

            {/* Card 4: Relevansi Riset & Hilirisasi Industri */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faHandshake} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "4. Relevansi Riset, Hilirisasi Industri & TRL" : "4. Research Roadmap, Industrial Downstreaming & TRL"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Keterkaitan paper dengan roadmap riset dan produk terapan laboratorium" : "Connection with lab roadmap and deployed industry prototypes"}
                  </p>
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Hubungan dengan Hilirisasi Industri & Relevansi Riset" : "Industry Commercialization & Research Relevance"}
                  value={form.impact || ""}
                  onChange={(val: string) => setForm({ ...form, impact: val })}
                  placeholder={isId ? "Contoh: Publikasi ini merupakan luaran akademis strategis dari roadmap riset Center of Excellence STAS-RG yang mendasari prototipe terapan industri bersama mitra pertahanan dan korporasi nasional." : "e.g. Strategic academic output underpinning STAS-RG industrial prototypes in collaboration with defense partners."}
                  minHeight="140px"
                  helperText={isId ? "Format keterkaitan roadmap riset laboratorium dengan produk terapan industri" : "Format lab roadmap alignment with industrial prototypes"}
                />
              </div>
            </div>
          </div>

          {/* Right Column (1 Col): Publishing Metadata & External Links */}
          <div className="space-y-6">
            {/* Card: Klasifikasi & Tahun */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faGlobe} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Tipe Naskah & Sitasi" : "Publication Type & Citations"}
                </h3>
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Tipe Naskah Publikasi" : "Publication Type"}
                  value={form.type}
                  onChange={(val) => setForm({ ...form, type: val })}
                  options={[
                    { value: "Journal", label: isId ? "Journal (Scopus / SINTA)" : "Journal (Scopus / WoS)" },
                    { value: "Conference", label: isId ? "Conference (IEEE / Prosiding)" : "Conference (IEEE Proceedings)" },
                    { value: "Book Chapter", label: "Book Chapter" },
                    { value: "Patent", label: isId ? "Paten / Hak Cipta" : "Registered Patent" },
                    { value: "Review Article", label: "Review Article" },
                  ]}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Tahun Publikasi" : "Publication Year"} <span className="text-[#0AB600]">*</span>
                </label>
                <input
                  type="number"
                  required
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Jumlah Sitasi Ilmiah Terdata" : "Recorded Scientific Citations"}
                </label>
                <input
                  type="number"
                  value={form.citations}
                  onChange={(e) => setForm({ ...form, citations: Number(e.target.value) })}
                  placeholder="0"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
            </div>

            {/* Card: Pengindeksan & DOI */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faLink} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Tautan & Pengindeksan DOI" : "Links & DOI Indexation"}
                </h3>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  DOI (Digital Object Identifier)
                </label>
                <input
                  type="text"
                  value={form.doi || ""}
                  onChange={(e) => setForm({ ...form, doi: e.target.value })}
                  placeholder="Contoh: 10.1109/TAP.2025.1029384"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Tautan Paper / Publisher (Akses Jurnal)" : "Paper URL / Publisher Link"}
                </label>
                <input
                  type="url"
                  value={form.link || ""}
                  onChange={(e) => setForm({ ...form, link: e.target.value })}
                  placeholder="https://ieeexplore.ieee.org/document/..."
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
            </div>

            {/* Bottom Actions Sticky Card */}
            <div className="bg-[#0AB600]/5 border border-[#0AB600]/20 rounded-3xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                {isId
                  ? "Data publikasi akan langsung terintegrasi ke laman repositori publik, modul AI NARA Intelligence, serta halaman profil para penulis terdaftar."
                  : "Publication data will immediately integrate into public repositories, NARA AI assistant, and researcher profiles."}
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
                  <span>{isEditing ? (isId ? "Simpan Perubahan Publikasi" : "Save Publication Changes") : (isId ? "Simpan Publikasi" : "Publish Paper")}</span>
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
