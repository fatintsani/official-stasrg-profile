"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faFloppyDisk,
  faFlask,
  faUsers,
  faSliders,
  faMicrochip,
  faImage,
  faSpinner,
  faLink,
  faLightbulb,
} from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "@/components/elements/CustomSelect";
import ImageUploadInput from "@/components/elements/ImageUploadInput";
import RichTextEditor from "@/components/elements/RichTextEditor";
import { useLanguage } from "@/context/LanguageContext";

interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  category: string;
}

interface ResearchFormViewProps {
  form: {
    title: string;
    titleEn: string;
    category: string;
    partner: string;
    leadAuthor: string;
    teamMembersText: string;
    description: string;
    specsText: string;
    tagsText: string;
    standards: string;
    impact: string;
    trl: string;
    facility: string;
    partnershipStatus: string;
    image: string;
    year: number;
    status: string;
    featured: boolean;
    link: string;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
  teamList?: TeamMemberItem[];
}

export default function ResearchFormView({
  form,
  setForm,
  onSave,
  onCancel,
  isSaving,
  isEditing,
  teamList = [],
}: ResearchFormViewProps) {
  const { language } = useLanguage();
  const isId = language !== "en";
  const isTeamMemberSelected = Array.isArray(teamList) && teamList.some((m) => m.name === form.leadAuthor);

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 shadow-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="w-11 h-11 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600] hover:text-white dark:hover:bg-[#0AB600] text-[#000000] dark:text-[#FFFFFF] transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
            title={isId ? "Kembali ke Daftar Riset" : "Back to Research List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isEditing ? (isId ? "Mode Edit Riset" : "Edit Research Mode") : (isId ? "Proyek Riset Baru" : "New Research Project")}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                {isId ? "Pusat Kendali Riset" : "Research Control Center"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {isEditing
                ? `${isId ? "Edit Proyek" : "Edit Project"}: ${form.title || (isId ? "Riset" : "Research")}`
                : (isId ? "Tambah Proyek Riset Baru" : "Add New Research Project")}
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
            <span>{isEditing ? (isId ? "Simpan Perubahan" : "Save Changes") : (isId ? "Publikasikan Riset" : "Publish Research")}</span>
          </button>
        </div>
      </div>

      {/* Main Form Formats */}
      <form onSubmit={onSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Core Info, Specs, Impact */}
          <div className="lg:col-span-2 space-y-6">
            {/* Card 1: Informasi Dasar Riset */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "1. Identitas & Informasi Utama Riset" : "1. Research Identity & Core Information"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Judul resmi, kategori keilmuan, dan status hilirisasi" : "Official title, discipline category, and deployment status"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Judul Proyek (Indonesia)" : "Project Title (Indonesian)"} <span className="text-[#0AB600]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    placeholder={isId ? "Contoh: Smart Anthropometric Military Mannequin" : "e.g. Smart Anthropometric Military Mannequin"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Judul Proyek (English)" : "Project Title (English)"}
                  </label>
                  <input
                    type="text"
                    value={form.titleEn}
                    onChange={(e) => setForm({ ...form, titleEn: e.target.value })}
                    placeholder={isId ? "Contoh: Smart Anthropometric Military Mannequin Gen-II" : "e.g. Smart Anthropometric Military Mannequin Gen-II"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <CustomSelect
                    label={isId ? "Kategori Bidang Riset" : "Research Domain Category"}
                    required
                    value={form.category}
                    onChange={(val) => setForm({ ...form, category: val })}
                    options={[
                      "Pertahanan & Biomekanik",
                      "Otomasi Keamanan & RFID",
                      "Biomedis & AI Vision",
                      "Sistem Tertanam & IoT",
                      "Teknologi Pertahanan",
                      "Kesehatan & Biomedis",
                      "Radar & Telekomunikasi",
                      "AI & Robotika",
                    ]}
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Mitra Industri / Sektor" : "Industry Partner / Sector"}
                  </label>
                  <input
                    type="text"
                    value={form.partner}
                    onChange={(e) => setForm({ ...form, partner: e.target.value })}
                    placeholder="PT. Pindad (Persero) / TNI / Bio Farma"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>

              <div>
                <RichTextEditor
                  label={isId ? "Deskripsi Lengkap Riset & Latar Belakang" : "Full Research Description & Background"}
                  required
                  value={form.description}
                  onChange={(val) => setForm({ ...form, description: val })}
                  placeholder={isId ? "Jelaskan secara komprehensif tujuan inovasi, metode implementasi, dan latar belakang riset terapan ini..." : "Explain research goals, implementation methods, and technical background..."}
                  minHeight="180px"
                  helperText={isId ? "Mendukung formatting teks tebal, miring, list poin, kutipan, dan tautan dokumen." : "Supports rich formatting: bold, italic, bullet lists, quotes, and links."}
                />
              </div>
            </div>

            {/* Card 2: Tim Peneliti & Rekayasawan */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "2. Tim Peneliti & Rekayasawan Terlibat" : "2. Involved Research Team & Engineers"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Relasikan ketua peneliti dan anggota tim dengan database laboratorium" : "Link principal investigator and researchers with lab team database"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80">
                      {isId ? "Ketua Peneliti (Principal Investigator)" : "Principal Investigator (Lead Author)"} <span className="text-[#0AB600]">*</span>
                    </label>
                    {isTeamMemberSelected ? (
                      <span className="text-[10px] text-[#0AB600] font-medium flex items-center gap-1">
                        <i className="fa-solid fa-circle-check"></i> {isId ? "Terhubung ke Tim" : "Linked to Team"}
                      </span>
                    ) : form.leadAuthor ? (
                      <span className="text-[10px] text-amber-500 font-medium flex items-center gap-1">
                        <i className="fa-solid fa-pen-to-square"></i> {isId ? "Input Manual" : "Manual Input"}
                      </span>
                    ) : null}
                  </div>

                  <CustomSelect
                    value={
                      isTeamMemberSelected
                        ? form.leadAuthor
                        : form.leadAuthor
                        ? "__custom__"
                        : ""
                    }
                    onChange={(val) => {
                      if (val === "__custom__") {
                        if (isTeamMemberSelected) {
                          setForm({ ...form, leadAuthor: "" });
                        }
                      } else {
                        setForm({ ...form, leadAuthor: val });
                      }
                    }}
                    placeholder={isId ? "-- Pilih Ketua Peneliti (dari Tim) --" : "-- Select Lead Researcher (from Team) --"}
                    options={[
                      ...teamList.map((m) => ({
                        value: m.name,
                        label: m.name,
                        badge: m.role || m.category,
                      })),
                      {
                        value: "__custom__",
                        label: isId ? "Input Manual (Peneliti Lainnya / Eksternal)" : "Manual Input (External / Other Researcher)",
                      },
                    ]}
                  />

                  {(!isTeamMemberSelected || !form.leadAuthor) && (
                    <div className="mt-2.5">
                      <input
                        type="text"
                        required
                        value={form.leadAuthor}
                        onChange={(e) => setForm({ ...form, leadAuthor: e.target.value })}
                        placeholder={isId ? "Ketik nama Ketua Peneliti jika tidak ada di dropdown..." : "Type lead researcher name if not in dropdown..."}
                        className="w-full px-4 py-2.5 rounded-2xl border border-dashed border-[#0AB600]/50 bg-[#0AB600]/[0.02] dark:bg-[#0AB600]/[0.05] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                      />
                    </div>
                  )}
                </div>

                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Tautan Eksternal / Demo Web / Repositori" : "External Link / Web Demo / Repository"}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={form.link}
                      onChange={(e) => setForm({ ...form, link: e.target.value })}
                      placeholder="/research#smart-mannequin atau https://..."
                      className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                    />
                    <FontAwesomeIcon icon={faLink} className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80">
                    {isId ? "Tim Rekayasawan & Peneliti Terlibat (1 baris per nama)" : "Research Team & Engineers (1 line per name)"}
                  </label>
                  <span className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
                    {isId ? "Klik anggota tim di bawah untuk tambah/hapus" : "Click team chips below to toggle"}
                  </span>
                </div>
                <textarea
                  rows={3}
                  value={form.teamMembersText}
                  onChange={(e) => setForm({ ...form, teamMembersText: e.target.value })}
                  placeholder="Fatin Naufal, S.T., M.T.&#10;Ahmad Fajar Prasetya&#10;Tim Rekayasa Pertahanan"
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
                {teamList.length > 0 && (
                  <div className="mt-2.5 flex flex-wrap gap-1.5 items-center">
                    <span className="text-[10px] text-[#000000]/40 dark:text-[#FFFFFF]/40 mr-1 font-semibold">
                      {isId ? "Pilih Cepat Anggota:" : "Quick Select Team:"}
                    </span>
                    {teamList.map((m) => {
                      const currentNames = form.teamMembersText
                        .split("\n")
                        .map((n: string) => n.trim())
                        .filter(Boolean);
                      const isIncluded = currentNames.includes(m.name);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => {
                            if (isIncluded) {
                              const updated = currentNames.filter((n: string) => n !== m.name).join("\n");
                              setForm({ ...form, teamMembersText: updated });
                            } else {
                              const updated = [...currentNames, m.name].join("\n");
                              setForm({ ...form, teamMembersText: updated });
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
            </div>

            {/* Card 3: Ikhtisar Inovasi & Hilirisasi */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faLightbulb} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "3. Ikhtisar Inovasi & Dampak Hilirisasi" : "3. Innovation Overview & Industrial Impact"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Standar industri, kesiapan teknologi, dan nilai guna bagi masyarakat" : "Industry standards, technology readiness, and socio-economic impact"}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <RichTextEditor
                    label={isId ? "Standar Uji & Acuan Regulasi" : "Test Standards & Regulatory Compliance"}
                    value={form.standards}
                    onChange={(val) => setForm({ ...form, standards: val })}
                    placeholder={isId ? "Mengacu pada standar MIL-STD-810H, toleransi impak, ISO 13485..." : "Complies with MIL-STD-810H, impact tolerance, ISO 13485..."}
                    minHeight="140px"
                  />
                </div>
                <div>
                  <RichTextEditor
                    label={isId ? "Dampak Hilirisasi & Kemandirian Teknologi" : "Industrial Downstreaming & Tech Sovereignty"}
                    value={form.impact}
                    onChange={(val) => setForm({ ...form, impact: val })}
                    placeholder={isId ? "Memangkas ketergantungan impor alutsista dan pengujian sensorik mandiri..." : "Reduces import dependencies and advances domestic sensor research..."}
                    minHeight="140px"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Tingkat Kesiapan Teknologi (TRL)" : "Technology Readiness Level (TRL)"}
                  </label>
                  <input
                    type="text"
                    value={form.trl}
                    onChange={(e) => setForm({ ...form, trl: e.target.value })}
                    placeholder="TRL Level 7 - 8 (Teruji Lapangan)"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Fasilitas Laboratorium & Uji" : "Lab Testing Facility"}
                  </label>
                  <input
                    type="text"
                    value={form.facility}
                    onChange={(e) => setForm({ ...form, facility: e.target.value })}
                    placeholder="Lab STAS-RG Lt. 2 / Anechoic Chamber"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Status Kerjasama & Lisensi" : "Partnership & Licensing Status"}
                  </label>
                  <input
                    type="text"
                    value={form.partnershipStatus}
                    onChange={(e) => setForm({ ...form, partnershipStatus: e.target.value })}
                    placeholder={isId ? "Terbuka untuk Joint R&D & Lisensi" : "Open for Joint R&D & IP Licensing"}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>
            </div>

            {/* Card 4: Spesifikasi Teknis & Tagging */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faMicrochip} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "4. Spesifikasi Teknis & Tag Topik Riset" : "4. Technical Specifications & Topic Tags"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Spesifikasi komponen (1 per baris) dan kata kunci pencarian" : "Component specs (1 per line) and discovery keywords"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Spesifikasi & Komponen Teknis (1 baris per poin)" : "Technical Specs & Components (1 per line)"}
                  </label>
                  <textarea
                    rows={4}
                    value={form.specsText}
                    onChange={(e) => setForm({ ...form, specsText: e.target.value })}
                    placeholder="Load Cell Matrix Multi-Titik Presisi Tinggi&#10;Mikrokontroler 32-bit Cortex-M4&#10;Modul Telemetri Nirkabel 2.4 GHz"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Tag Topik / Kata Kunci (1 baris per tag)" : "Topic Tags / Keywords (1 per line)"}
                  </label>
                  <textarea
                    rows={4}
                    value={form.tagsText}
                    onChange={(e) => setForm({ ...form, tagsText: e.target.value })}
                    placeholder="Militer&#10;Biomekanik&#10;Sensor Pintar&#10;Telemetri"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (1 Col): Visuals, Status, Featured */}
          <div className="space-y-6">
            {/* Card: Status & Publikasi */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faSliders} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Status & Visibilitas Proyek" : "Project Status & Visibility"}
                </h3>
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Status Proyek Riset" : "Research Project Status"}
                  value={form.status}
                  onChange={(val) => setForm({ ...form, status: val })}
                  options={[
                    { value: "Active", label: isId ? "Active (Sedang Berjalan)" : "Active (In Progress)" },
                    { value: "Completed", label: isId ? "Completed (Selesai)" : "Completed (Finished)" },
                    { value: "In Review", label: isId ? "In Review (Validasi / Pengujian)" : "In Review (Testing & Validation)" },
                  ]}
                />
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "Tahun Inisiasi Proyek" : "Project Initiation Year"}
                </label>
                <input
                  type="number"
                  value={form.year}
                  onChange={(e) => setForm({ ...form, year: Number(e.target.value) })}
                  className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Tampilkan di Beranda?" : "Featured on Homepage?"}
                  value={form.featured ? "true" : "false"}
                  onChange={(val) => setForm({ ...form, featured: val === "true" })}
                  options={[
                    { value: "true", label: isId ? "⭐ Ya, Tampilkan di Beranda" : "⭐ Yes, Feature on Homepage" },
                    { value: "false", label: isId ? "Hanya di Halaman Riset" : "Only on Research Page" },
                  ]}
                />
              </div>
            </div>

            {/* Card: Visual & Prototipe */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faImage} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Foto / Visual Prototipe" : "Prototype Photo / Media"}
                </h3>
              </div>

              <ImageUploadInput
                label={isId ? "Unggah Foto Prototipe Riset" : "Upload Prototype Photo"}
                value={form.image}
                onChange={(url) => setForm({ ...form, image: url })}
                helperText={isId ? "Mendukung JPG, PNG, WebP (Maks 5MB)" : "Supports JPG, PNG, WebP (Max 5MB)"}
              />
            </div>

            {/* Bottom Actions Sticky Card */}
            <div className="bg-[#0AB600]/5 border border-[#0AB600]/20 rounded-3xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                {isId
                  ? "Perubahan yang disimpan akan langsung disinkronkan ke halaman publik katalog riset dan profil anggota tim peneliti terkait."
                  : "Saved changes will immediately sync with the public research catalog and associated researcher profiles."}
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
                  <span>{isEditing ? (isId ? "Simpan Perubahan Riset" : "Save Research Changes") : (isId ? "Publikasikan Riset Baru" : "Publish New Research")}</span>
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
