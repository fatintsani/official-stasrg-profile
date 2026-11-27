"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCalendarDays,
  faClock,
  faLocationDot,
  faTicket,
  faCheckCircle,
  faSpinner,
  faPrint,
  faBuilding,
  faUser,
  faEnvelope,
  faPhone,
  faIdCard,
  faCommentDots,
  faQrcode,
  faLock,
  faArrowRight,
  faGraduationCap,
  faBriefcase,
  faFlask,
  faUserShield,
  faAward,
  faFilePdf,
  faDownload,
} from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

import { useAuth } from "@/context/AuthContext";
import EventTicketQr from "@/components/events/EventTicketQr";
import { generateGoogleCalendarUrl } from "@/lib/utils/calendar";
import {
  INDONESIAN_CAMPUSES,
  GENERAL_STUDY_PROGRAMS,
  INDUSTRY_INSTITUTIONS,
} from "@/lib/data/indonesianCampuses";

export interface EventItemData {
  id: string;
  slug?: string;
  title: string;
  category: string;
  description: string;
  speaker?: string | null;
  eventDate: string;
  timeString?: string | null;
  location: string;
  isOnline?: boolean;
  image?: string | null;
  maxSeats: number;
  currentSeats: number;
  status: string;
}

export interface UserTicketInfo {
  ticketCode: string;
  fullName: string;
  email: string;
  institution: string;
  studyProgram?: string | null;
  occupation?: string | null;
  status?: string;
  registeredAt: string;
}

interface EventRegistrationModalProps {
  event: EventItemData;
  onClose: () => void;
  onRegistrationSuccess?: (newSeats: number) => void;
  existingTicket?: UserTicketInfo | null;
}

export default function EventRegistrationModal({
  event,
  onClose,
  onRegistrationSuccess,
  existingTicket,
}: EventRegistrationModalProps) {
  const { user } = useAuth();
  const [step, setStep] = useState<"FORM" | "TICKET">(existingTicket ? "TICKET" : "FORM");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Determine initial occupation based on user role
  const initialOccupation = useMemo(() => {
    if (user?.role?.includes("Mahasiswa")) return "Mahasiswa";
    if (user?.role?.includes("Dosen") || user?.role?.includes("Peneliti")) return "Dosen";
    if (user?.role?.includes("Admin") || user?.role?.includes("Developer")) return "Peneliti";
    return "Mahasiswa";
  }, [user?.role]);

  // Form State
  const [occupation, setOccupation] = useState<string>(initialOccupation);
  const [fullName, setFullName] = useState(user?.name || "");
  const [email, setEmail] = useState(user?.email || "");
  const [phone, setPhone] = useState(user?.phone || "");
  const [identityNumber, setIdentityNumber] = useState(user?.nimNip || "");
  const [notes, setNotes] = useState("");

  // Campus / Institution state
  const [selectedCampusId, setSelectedCampusId] = useState<string>("tel-u");
  const [customInstitution, setCustomInstitution] = useState(
    user?.institution && !user.institution.toLowerCase().includes("telkom") ? user.institution : ""
  );

  // Study Program / Division state
  const [selectedProdi, setSelectedProdi] = useState<string>(
    "D3 Teknologi Telekomunikasi (FIT)"
  );
  const [customProdi, setCustomProdi] = useState("");

  // Update study program default when campus changes
  const activeCampus = useMemo(() => {
    return INDONESIAN_CAMPUSES.find((c) => c.id === selectedCampusId);
  }, [selectedCampusId]);

  useEffect(() => {
    if (activeCampus && activeCampus.programs.length > 0) {
      setSelectedProdi(activeCampus.programs[0]);
    } else {
      setSelectedProdi("GENERAL");
    }
  }, [activeCampus]);

  // Generated Ticket State
  const [ticketData, setTicketData] = useState<UserTicketInfo | null>(existingTicket || null);

  const remainingSeats = Math.max(0, event.maxSeats - (event.currentSeats || 0));

  // Resolved Institution Name
  const finalInstitution = useMemo(() => {
    if (occupation === "Mahasiswa" || occupation === "Dosen") {
      if (selectedCampusId === "OTHER") {
        return customInstitution.trim() || "Perguruan Tinggi Lainnya";
      }
      return activeCampus ? activeCampus.name : "Telkom University (Tel-U)";
    }
    if (occupation === "Pegawai Industri") {
      if (selectedCampusId === "OTHER") {
        return customInstitution.trim() || "Perusahaan Industri";
      }
      return customInstitution.trim() || "Mitra Industri";
    }
    return customInstitution.trim() || "Instansi Umum";
  }, [occupation, selectedCampusId, customInstitution, activeCampus]);

  // Resolved Study Program / Division
  const finalStudyProgram = useMemo(() => {
    if (occupation === "Mahasiswa" || occupation === "Dosen") {
      if (selectedCampusId === "OTHER" || selectedProdi === "OTHER") {
        return customProdi.trim() || "Program Studi Terkait";
      }
      return selectedProdi;
    }
    if (occupation === "Pegawai Industri") {
      return customProdi.trim() || "Divisi Engineering & R&D";
    }
    if (occupation === "Peneliti") {
      return customProdi.trim() || "Laboratorium Riset";
    }
    return customProdi.trim() || null;
  }, [occupation, selectedCampusId, selectedProdi, customProdi]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMessage("");

    const payload = {
      fullName,
      email,
      phone,
      institution: finalInstitution,
      studyProgram: finalStudyProgram,
      occupation,
      identityNumber,
      notes,
    };

    try {
      const res = await fetch(`/api/events/${event.id}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (res.ok && data.success && data.data) {
        setTicketData({
          ticketCode: data.data.ticketCode,
          fullName: data.data.fullName,
          email: data.data.email,
          institution: data.data.institution,
          studyProgram: data.data.studyProgram,
          occupation: data.data.occupation,
          registeredAt: data.data.registeredAt,
        });
        setStep("TICKET");
        if (onRegistrationSuccess) {
          onRegistrationSuccess((event.currentSeats || 0) + 1);
        }
      } else if (res.status === 409 && data.data) {
        // Email already registered - show existing ticket
        setTicketData({
          ticketCode: data.data.ticketCode,
          fullName: data.data.fullName,
          email: data.data.email,
          institution: data.data.institution,
          studyProgram: data.data.studyProgram,
          occupation: data.data.occupation,
          registeredAt: data.data.registeredAt,
        });
        setStep("TICKET");
      } else {
        setErrorMessage(data.error || "Gagal melakukan pendaftaran. Silakan coba lagi.");
      }
    } catch {
      setErrorMessage("Koneksi gagal. Silakan periksa koneksi internet Anda.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePrintTicket = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden print:p-0 print:bg-white">
      <AnimatePresence mode="wait">
        {step === "FORM" ? (
          /* ========================================================= */
          /* REGISTRATION FORM WITH CAMPUS & PRODI INTEGRATION          */
          /* ========================================================= */
          <motion.div
            key="form"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer"
            >
              <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
            </button>

            {/* Event Header Banner */}
            <div className="flex items-center gap-2 mb-2">
              <span className="text-[11px] font-bold text-[#0AB600] dark:text-[#0AB600] bg-[#FFFFFF] dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-800/60">
                {event.category}
              </span>
              <span className="text-[11px] font-mono text-slate-400">
                Sisa Kuota: <strong className="text-slate-800 dark:text-slate-200">{remainingSeats}</strong> Kursi
              </span>
            </div>

            {/* Guest notice if not logged in */}
            {!user && (
              <div className="flex items-center justify-between p-2.5 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-200/80 dark:border-emerald-800/50 text-xs mb-3">
                <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                  <FontAwesomeIcon icon={faUser} className="text-[#0AB600] text-xs" />
                  <span>
                    Sudah punya akun?{" "}
                    <Link
                      href={`/login?returnTo=${encodeURIComponent("/events")}`}
                      className="text-[#0AB600] dark:text-[#0AB600] font-bold hover:underline"
                    >
                      Masuk (Login)
                    </Link>{" "}
                    untuk pengisian otomatis, atau isi data di bawah.
                  </span>
                </div>
              </div>
            )}

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug mb-3">
              {event.title}
            </h2>

            {/* Quick Meta */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 p-3.5 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 mb-6 text-xs text-slate-600 dark:text-slate-300">
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faCalendarDays} className="text-[#0AB600] dark:text-[#0AB600] w-3.5 h-3.5" />
                <span>
                  {event.eventDate.includes("-")
                    ? new Date(event.eventDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
                    : event.eventDate}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faClock} className="text-[#0AB600] dark:text-[#0AB600] w-3.5 h-3.5" />
                <span>{event.timeString || "09:00 - 12:00 WIB"}</span>
              </div>
              <div className="flex items-center gap-2">
                <FontAwesomeIcon icon={faLocationDot} className="text-[#0AB600] dark:text-[#0AB600] w-3.5 h-3.5" />
                <span className="truncate">{event.location}</span>
              </div>
            </div>

            {errorMessage && (
              <div className="p-3.5 mb-5 text-xs font-semibold bg-red-50 dark:bg-red-950/40 text-red-600 dark:text-red-400 rounded-xl border border-red-200 dark:border-red-900">
                {errorMessage}
              </div>
            )}

            {/* Registration Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Category / Occupation Selector */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Kategori / Status Kepesertaan *
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 text-xs font-semibold">
                  {[
                    { id: "Mahasiswa", label: "Mahasiswa", icon: faGraduationCap },
                    { id: "Dosen", label: "Dosen", icon: faUserShield },
                    { id: "Peneliti", label: "Peneliti", icon: faFlask },
                    { id: "Pegawai Industri", label: "Industri", icon: faBriefcase },
                    { id: "Umum", label: "Umum", icon: faUser },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setOccupation(item.id)}
                      className={`py-2 px-2 rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer text-center ${
                        occupation === item.id
                          ? "bg-[#0AB600] text-white shadow-xs font-bold"
                          : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                      }`}
                    >
                      <FontAwesomeIcon icon={item.icon} className="text-[10px]" />
                      <span>{item.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Full Name */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                  <FontAwesomeIcon icon={faUser} className="text-slate-400 text-xs" />
                  <span>Nama Lengkap (disertai Gelar untuk E-Sertifikat) *</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Contoh: Ahmad Fauzan, S.T., M.Eng."
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-semibold focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              {/* Email & Phone */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                    <FontAwesomeIcon icon={faEnvelope} className="text-slate-400 text-xs" />
                    <span>Alamat Email Terdaftar *</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                    <FontAwesomeIcon icon={faPhone} className="text-slate-400 text-xs" />
                    <span>Nomor WhatsApp / HP Aktif *</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="081234567890"
                    className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>

              {/* ======================================================= */}
              {/* DYNAMIC INSTITUTION & PRODI / DIVISION SELECTORS         */}
              {/* ======================================================= */}
              {(occupation === "Mahasiswa" || occupation === "Dosen") && (
                <div className="p-4 bg-slate-50 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  {/* Campus Selector */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600] text-xs" />
                        <span>Asal Kampus / Perguruan Tinggi (Indonesia) *</span>
                      </span>
                      <span className="text-[10px] text-slate-400">Pilih dari daftar</span>
                    </label>
                    <select
                      value={selectedCampusId}
                      onChange={(e) => setSelectedCampusId(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                    >
                      <optgroup label="Perguruan Tinggi Terkemuka">
                        {INDONESIAN_CAMPUSES.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name} — ({c.city}, {c.type})
                          </option>
                        ))}
                      </optgroup>
                      <option value="OTHER">Kampus Lainnya (Tulis Manual)</option>
                    </select>
                  </div>

                  {/* If OTHER campus is selected, show manual institution input */}
                  {selectedCampusId === "OTHER" && (
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Tuliskan Nama Kampus / Universitas Anda *
                      </label>
                      <input
                        type="text"
                        required
                        value={customInstitution}
                        onChange={(e) => setCustomInstitution(e.target.value)}
                        placeholder="Contoh: Universitas Negeri Surabaya / Politeknik Negeri Malang"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                      />
                    </div>
                  )}

                  {/* Study Program (Prodi) Selector */}
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faGraduationCap} className="text-[#0AB600] text-xs" />
                        <span>Program Studi (Prodi) / Jurusan *</span>
                      </span>
                      <span className="text-[10px] text-slate-400">
                        {activeCampus ? activeCampus.shortName : "Sesuai Kampus"}
                      </span>
                    </label>

                    {selectedCampusId !== "OTHER" && activeCampus && activeCampus.programs.length > 0 ? (
                      <select
                        value={selectedProdi}
                        onChange={(e) => setSelectedProdi(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                      >
                        {activeCampus.programs.map((prog, idx) => (
                          <option key={idx} value={prog}>
                            {prog}
                          </option>
                        ))}
                        <option value="OTHER">Program Studi Lainnya (Tulis Manual)</option>
                      </select>
                    ) : (
                      <select
                        value={selectedProdi}
                        onChange={(e) => setSelectedProdi(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                      >
                        {GENERAL_STUDY_PROGRAMS.map((prog, idx) => (
                          <option key={idx} value={prog}>
                            {prog}
                          </option>
                        ))}
                        <option value="OTHER">Program Studi Lainnya (Tulis Manual)</option>
                      </select>
                    )}
                  </div>

                  {/* If OTHER prodi is selected, show manual prodi text input */}
                  {selectedProdi === "OTHER" && (
                    <div>
                      <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                        Tuliskan Nama Program Studi Anda *
                      </label>
                      <input
                        type="text"
                        required
                        value={customProdi}
                        onChange={(e) => setCustomProdi(e.target.value)}
                        placeholder="Contoh: S1 Rekayasa Komputasi Awan"
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                      />
                    </div>
                  )}
                </div>
              )}

              {/* IF OCCUPATION IS INDUSTRY / RESEARCH / GENERAL */}
              {occupation !== "Mahasiswa" && occupation !== "Dosen" && (
                <div className="p-4 bg-slate-50 dark:bg-slate-900/90 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center justify-between mb-1">
                      <span className="flex items-center gap-1.5">
                        <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600] text-xs" />
                        <span>
                          {occupation === "Pegawai Industri"
                            ? "Nama Perusahaan / BUMN / Industri *"
                            : occupation === "Peneliti"
                            ? "Lembaga Riset / Instansi / Laboratorium *"
                            : "Nama Instansi / Komunitas / Lembaga *"}
                        </span>
                      </span>
                    </label>

                    {occupation === "Pegawai Industri" ? (
                      <div className="space-y-2">
                        <select
                          value={customInstitution}
                          onChange={(e) => setCustomInstitution(e.target.value)}
                          className="w-full px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                        >
                          <option value="">-- Pilih dari Mitra Populer atau Tulis Sendiri --</option>
                          {INDUSTRY_INSTITUTIONS.map((inst, idx) => (
                            <option key={idx} value={inst}>
                              {inst}
                            </option>
                          ))}
                          <option value="Perusahaan Swasta Lainnya">Perusahaan Swasta Lainnya</option>
                        </select>
                        <input
                          type="text"
                          required
                          value={customInstitution}
                          onChange={(e) => setCustomInstitution(e.target.value)}
                          placeholder="Atau tuliskan nama perusahaan secara lengkap..."
                          className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                        />
                      </div>
                    ) : (
                      <input
                        type="text"
                        required
                        value={customInstitution}
                        onChange={(e) => setCustomInstitution(e.target.value)}
                        placeholder={
                          occupation === "Peneliti"
                            ? "Contoh: Badan Riset dan Inovasi Nasional (BRIN) / Lab Sensorik"
                            : "Contoh: Komunitas Robotika Indonesia / Umum"
                        }
                        className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                      />
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                      <FontAwesomeIcon icon={faBriefcase} className="text-[#0AB600] text-xs" />
                      <span>
                        {occupation === "Pegawai Industri"
                          ? "Divisi / Departemen / Unit Kerja *"
                          : occupation === "Peneliti"
                          ? "Kelompok Keahlian / Bidang Riset *"
                          : "Bidang Profesi / Minat Pekerjaan"}
                      </span>
                    </label>
                    <input
                      type="text"
                      value={customProdi}
                      onChange={(e) => setCustomProdi(e.target.value)}
                      placeholder={
                        occupation === "Pegawai Industri"
                          ? "Contoh: R&D Hardware & Embedded Systems"
                          : occupation === "Peneliti"
                          ? "Contoh: Autonomous Telemetry & Radar Group"
                          : "Contoh: Software Developer / Pengamat AI"
                      }
                      className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                    />
                  </div>
                </div>
              )}

              {/* NIM / NIP / ID Peserta */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                  <FontAwesomeIcon icon={faIdCard} className="text-slate-400 text-xs" />
                  <span>
                    {occupation === "Mahasiswa"
                      ? "NIM (Nomor Induk Mahasiswa)"
                      : occupation === "Dosen"
                      ? "NIP / NIDN Dosen"
                      : occupation === "Peneliti"
                      ? "NIP / ID Peneliti"
                      : "ID Pegawai / NIK Identitas (Opsional)"}
                  </span>
                </label>
                <input
                  type="text"
                  value={identityNumber}
                  onChange={(e) => setIdentityNumber(e.target.value)}
                  placeholder={occupation === "Mahasiswa" ? "Contoh: 1101211099" : "Nomor identitas resmi"}
                  className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-mono focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              {/* Notes */}
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center gap-1.5 mb-1">
                  <FontAwesomeIcon icon={faCommentDots} className="text-slate-400 text-xs" />
                  <span>Pertanyaan / Harapan Materi untuk Pembicara (Opsional)</span>
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tuliskan pertanyaan awal yang ingin dijawab saat sesi kegiatan..."
                  className="w-full px-3.5 py-2 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-6 py-2.5 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] rounded-xl flex items-center gap-2 shadow-md cursor-pointer transition-colors"
                >
                  {isSubmitting && <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3.5 h-3.5" />}
                  <span>Daftar Sekarang (Terbitkan E-Ticket)</span>
                </button>
              </div>
            </form>
          </motion.div>
        ) : (
          /* ========================================================= */
          /* CASE C: DIGITAL TICKET PASS DISPLAY                        */
          /* ========================================================= */
          <motion.div
            key="ticket"
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            className="bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative my-auto max-h-[92vh] overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden print:shadow-none print:border-none"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-5 right-5 w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 flex items-center justify-center transition-colors cursor-pointer print:hidden"
            >
              <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
            </button>

            {/* Header Status */}
            <div className="text-center mb-5 print:hidden">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#FFFFFF] dark:bg-emerald-950/60 text-[#0AB600] dark:text-[#0AB600] flex items-center justify-center mb-2.5 border border-emerald-200 dark:border-emerald-800/60">
                <FontAwesomeIcon icon={faCheckCircle} className="w-6 h-6" />
              </div>
              <h3 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                {existingTicket ? "E-Ticket Resmi Anda" : "Pendaftaran Berhasil Terkonfirmasi!"}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {existingTicket
                  ? "Tunjukkan QR Code ini kepada panitia saat registrasi di lokasi kegiatan."
                  : "E-Ticket digital Anda telah diterbitkan. Simpan atau tangkap layar tiket ini."}
              </p>
            </div>

            {/* The Ticket Card (Print Friendly) */}
            <div className="relative bg-slate-50 dark:bg-slate-900 border-2 border-dashed border-[#0AB600]/60 dark:border-[#0AB600]/60 rounded-2xl p-5 mb-5 overflow-hidden print:border-slate-800">
              {/* Card Header */}
              <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3 mb-4">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-[#0AB600] text-white flex items-center justify-center font-extrabold text-xs shadow-xs">
                    STAS
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-[#0AB600] dark:text-[#0AB600]">
                      CoE STAS-RG • Official Event Pass
                    </p>
                    <p className="text-xs font-bold text-slate-900 dark:text-slate-100 line-clamp-1">
                      {event.title}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-mono text-slate-400 block">Kode Tiket</span>
                  <span className="text-xs font-mono font-extrabold text-[#0AB600] dark:text-[#0AB600]">
                    {ticketData?.ticketCode}
                  </span>
                </div>
              </div>

              {/* Attendee details & QR Code side-by-side */}
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                {/* QR Code Container */}
                <div className="flex flex-col items-center justify-center p-2.5 bg-white dark:bg-slate-950 rounded-2xl border border-slate-200 dark:border-slate-800 shrink-0 text-center shadow-xs">
                  {ticketData?.ticketCode ? (
                    <EventTicketQr value={ticketData.ticketCode} size={135} />
                  ) : (
                    <div className="w-32 h-32 flex items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-xl">
                      <FontAwesomeIcon icon={faQrcode} className="w-8 h-8 text-slate-400" />
                    </div>
                  )}
                  <span className="text-[10px] font-mono font-bold text-slate-700 dark:text-slate-300 mt-1.5 tracking-wider">
                    {ticketData?.ticketCode}
                  </span>
                </div>

                {/* Metadata */}
                <div className="flex-1 space-y-2 text-xs w-full">
                  <div>
                    <span className="text-[10px] text-slate-400 block">Nama Pemegang Tiket</span>
                    <p className="font-bold text-slate-900 dark:text-white text-sm">{ticketData?.fullName}</p>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Instansi / Kampus</span>
                    <p className="font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{ticketData?.institution}</p>
                    {ticketData?.studyProgram && (
                      <span className="text-[11px] font-medium text-[#0AB600] dark:text-[#0AB600] block">
                        {ticketData.studyProgram}
                      </span>
                    )}
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <div>
                      <span className="text-[10px] text-slate-400 block">Waktu Pelaksanaan</span>
                      <p className="font-semibold text-slate-700 dark:text-slate-300">
                        {event.eventDate.includes("-")
                          ? new Date(event.eventDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
                          : event.eventDate}
                      </p>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">Waktu Sesi</span>
                      <p className="font-semibold text-slate-700 dark:text-slate-300">{event.timeString || "09:00 - 12:00 WIB"}</p>
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 block">Lokasi Acara</span>
                    <p className="font-semibold text-slate-700 dark:text-slate-300">{event.location}</p>
                  </div>
                </div>
              </div>

              {/* Instructions Footer */}
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-[10px] text-slate-500 dark:text-slate-400">
                <div className="flex items-center gap-1.5">
                  <FontAwesomeIcon icon={faQrcode} className="text-[#0AB600] dark:text-[#0AB600]" />
                  <span>Scan QR Code ini di meja registrasi saat tiba di lokasi.</span>
                </div>
                <span className="font-mono text-[9px] text-slate-400">STATUS: VALID</span>
              </div>
            </div>

            {/* E-Certificate Status & Download Card */}
            {ticketData?.status === "ATTENDED" ? (
              <div className="mb-5 p-4 rounded-2xl bg-gradient-to-r from-purple-500/10 via-emerald-500/10 to-transparent border border-purple-300 dark:border-purple-800/80 print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <FontAwesomeIcon icon={faAward} className="text-base" />
                  </div>
                  <div>
                    <h4 className="font-extrabold text-xs text-purple-950 dark:text-purple-200">
                      E-Sertifikat Resmi Anda Telah Terbit!
                    </h4>
                    <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5">
                      Kehadiran Anda telah diverifikasi. Anda dapat langsung mengunduh sertifikat berformat PDF berkualitas tinggi.
                    </p>
                  </div>
                </div>
                <a
                  href={`/api/events/certificate/${ticketData.ticketCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold rounded-xl flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm shrink-0"
                >
                  <FontAwesomeIcon icon={faFilePdf} className="w-3.5 h-3.5" />
                  <span>Unduh E-Sertifikat (PDF)</span>
                </a>
              </div>
            ) : (
              <div className="mb-5 p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 print:hidden flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/60 text-[#0AB600] dark:text-[#0AB600] flex items-center justify-center shrink-0 border border-emerald-200 dark:border-emerald-800/60">
                  <FontAwesomeIcon icon={faAward} className="text-sm" />
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  <strong className="text-slate-800 dark:text-slate-200 font-bold">E-Sertifikat Otomatis:</strong> E-Sertifikat PDF resmi ber-QR Code akan otomatis dapat diunduh setelah Anda melakukan presensi/check-in di stasiun kehadiran saat acara.
                </p>
              </div>
            )}
            {/* Quick Calendar Links */}
            <div className="mb-5 p-3.5 rounded-2xl bg-blue-50/60 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/60 print:hidden flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-2 text-xs text-blue-900 dark:text-blue-200 font-semibold">
                <FontAwesomeIcon icon={faCalendarDays} className="text-blue-600 dark:text-blue-400 text-xs" />
                <span>Simpan jadwal ke kalender pribadi Anda:</span>
              </div>
              <div className="flex items-center gap-2">
                <a
                  href={generateGoogleCalendarUrl({
                    title: event.title,
                    description: `Tiket Resmi CoE STAS-RG Telkom University untuk ${ticketData?.fullName || ""}.\nKode Tiket: ${ticketData?.ticketCode || ""}`,
                    location: event.location,
                    startDate: event.eventDate,
                    timeString: event.timeString,
                    ticketCode: ticketData?.ticketCode,
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-[11px] font-bold rounded-xl flex items-center gap-1.5 transition-colors cursor-pointer shadow-2xs"
                >
                  <FontAwesomeIcon icon={faCalendarDays} className="w-3 h-3" />
                  <span>Google Calendar</span>
                </a>
                <a
                  href={`/api/events/${event.id}/calendar?ticketCode=${ticketData?.ticketCode || ""}`}
                  download
                  className="px-3 py-1.5 bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-[11px] font-bold rounded-xl border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 transition-colors cursor-pointer"
                  title="Unduh file kalender .ICS untuk Apple Calendar, Outlook, atau HP"
                >
                  <FontAwesomeIcon icon={faDownload} className="w-3 h-3 text-slate-500" />
                  <span>.ICS</span>
                </a>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3 print:hidden">
              <button
                onClick={handlePrintTicket}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-colors"
              >
                <FontAwesomeIcon icon={faPrint} className="w-3.5 h-3.5 text-slate-500" />
                <span>Cetak / PDF Tiket</span>
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl text-xs font-bold bg-[#0AB600] hover:bg-[#166000] text-white flex items-center justify-center gap-2 cursor-pointer shadow-md transition-colors"
              >
                <span>Selesai & Simpan</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
