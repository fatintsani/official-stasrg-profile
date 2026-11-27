"use client";

import React, { useState, useEffect, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faSearch,
  faFileCsv,
  faFileExcel,
  faDownload,
  faUserPlus,
  faCheckCircle,
  faSpinner,
  faPhone,
  faEnvelope,
  faTicket,
  faTrash,
  faRotateRight,
  faBuilding,
  faUserCheck,
  faQrcode,
  faAward,
  faFilePdf,
  faTimes,
} from "@fortawesome/free-solid-svg-icons";
import { useModal } from "@/context/ModalContext";
import EventQrScannerModal from "@/components/dashboard/EventQrScannerModal";
import TablePagination from "@/components/elements/TablePagination";
import CustomSelect from "@/components/elements/CustomSelect";

export interface ParticipantItem {
  id: string;
  ticketCode: string;
  eventId: string;
  fullName: string;
  email: string;
  phone: string;
  institution: string;
  studyProgram?: string | null;
  occupation?: string | null;
  identityNumber?: string | null;
  notes?: string | null;
  status: string; // REGISTERED, ATTENDED, CANCELLED
  registeredAt: string;
}

interface EventParticipantModalProps {
  eventId: string;
  eventTitle: string;
  eventDate: string;
  maxSeats: number;
  onClose: () => void;
  onSeatsUpdated?: (newCount: number) => void;
}

export default function EventParticipantModal({
  eventId,
  eventTitle,
  eventDate,
  maxSeats,
  onClose,
  onSeatsUpdated,
}: EventParticipantModalProps) {
  const { confirm, alert } = useModal();
  const [participants, setParticipants] = useState<ParticipantItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [sortParticipant, setSortParticipant] = useState("registered_desc");
  const [pageParticipant, setPageParticipant] = useState(1);
  const [pageSizeParticipant, setPageSizeParticipant] = useState(10);
  const [isUpdatingStatus, setIsUpdatingStatus] = useState<string | null>(null);

  // Scanner state
  const [showScanner, setShowScanner] = useState(false);

  // Add Participant Form State
  const [showAddModal, setShowAddModal] = useState(false);
  const [isSavingManual, setIsSavingManual] = useState(false);
  const [addForm, setAddForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    institution: "",
    studyProgram: "",
    occupation: "Mahasiswa",
    identityNumber: "",
    notes: "",
    status: "REGISTERED",
  });

  const loadParticipants = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/events/${eventId}/registrations`);
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setParticipants(data.data.registrations || []);
        if (onSeatsUpdated) {
          onSeatsUpdated(data.data.registrations.length);
        }
      }
    } catch {
      // Error fetching
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadParticipants();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [eventId]);

  const handleUpdateStatus = async (participantId: string, newStatus: string) => {
    setIsUpdatingStatus(participantId);
    try {
      const res = await fetch(`/api/events/registrations/${participantId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: newStatus }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        setParticipants((prev) =>
          prev.map((p) => (p.id === participantId ? { ...p, status: newStatus } : p))
        );
      } else {
        await alert({ title: "Gagal Mengubah Status", message: data.error || "Terjadi kesalahan." });
      }
    } catch {
      await alert({ title: "Koneksi Bermasalah", message: "Gagal terhubung ke server." });
    } finally {
      setIsUpdatingStatus(null);
    }
  };

  const handleDeleteParticipant = async (participant: ParticipantItem) => {
    const isOk = await confirm({
      title: "Hapus Peserta Event?",
      message: `Apakah Anda yakin ingin membatalkan & menghapus pendaftaran ${participant.fullName} (${participant.ticketCode})? Kuota kursi akan dikembalikan.`,
      confirmText: "Hapus Peserta",
      type: "danger",
    });

    if (!isOk) return;

    try {
      const res = await fetch(`/api/events/registrations/${participant.id}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (res.ok && data.success) {
        const nextList = participants.filter((p) => p.id !== participant.id);
        setParticipants(nextList);
        if (onSeatsUpdated) {
          onSeatsUpdated(nextList.length);
        }
      } else {
        await alert({ title: "Gagal Menghapus", message: data.error || "Gagal menghapus data peserta." });
      }
    } catch {
      await alert({ title: "Koneksi Bermasalah", message: "Gagal terhubung ke server." });
    }
  };

  const handleSaveManualParticipant = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingManual(true);
    try {
      const res = await fetch(`/api/events/${eventId}/registrations`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(addForm),
      });
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setShowAddModal(false);
        setAddForm({
          fullName: "",
          email: "",
          phone: "",
          institution: "",
          studyProgram: "",
          occupation: "Mahasiswa",
          identityNumber: "",
          notes: "",
          status: "REGISTERED",
        });
        await loadParticipants();
        await alert({ title: "Berhasil", message: "Peserta berhasil didaftarkan secara manual ke event ini." });
      } else {
        await alert({ title: "Pendaftaran Gagal", message: data.error || "Gagal menambahkan peserta." });
      }
    } catch {
      await alert({ title: "Koneksi Bermasalah", message: "Gagal terhubung ke server." });
    } finally {
      setIsSavingManual(false);
    }
  };

  // Filtered & Sorted List
  const filteredParticipants = useMemo(() => {
    return participants.filter((p) => {
      const matchStatus = statusFilter === "ALL" || p.status === statusFilter;
      const matchQuery =
        p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.institution.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.studyProgram && p.studyProgram.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.ticketCode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.phone.includes(searchQuery);
      return matchStatus && matchQuery;
    });
  }, [participants, statusFilter, searchQuery]);

  const sortedParticipants = useMemo(() => {
    return [...filteredParticipants].sort((a, b) => {
      if (sortParticipant === "registered_desc") {
        return new Date(b.registeredAt).getTime() - new Date(a.registeredAt).getTime();
      }
      if (sortParticipant === "registered_asc") {
        return new Date(a.registeredAt).getTime() - new Date(b.registeredAt).getTime();
      }
      if (sortParticipant === "name_asc") {
        return a.fullName.localeCompare(b.fullName);
      }
      if (sortParticipant === "name_desc") {
        return b.fullName.localeCompare(a.fullName);
      }
      if (sortParticipant === "ticket") {
        return a.ticketCode.localeCompare(b.ticketCode);
      }
      if (sortParticipant === "status") {
        return a.status.localeCompare(b.status);
      }
      return 0;
    });
  }, [filteredParticipants, sortParticipant]);

  const totalPagesParticipants = Math.max(1, Math.ceil(sortedParticipants.length / pageSizeParticipant));

  const paginatedParticipants = useMemo(() => {
    const start = (pageParticipant - 1) * pageSizeParticipant;
    return sortedParticipants.slice(start, start + pageSizeParticipant);
  }, [sortedParticipants, pageParticipant, pageSizeParticipant]);

  const attendedCount = participants.filter((p) => p.status === "ATTENDED").length;
  const registeredCount = participants.filter((p) => p.status === "REGISTERED").length;
  const cancelledCount = participants.filter((p) => p.status === "CANCELLED").length;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <div className="bg-[#FFFFFF] dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl max-w-5xl w-full p-5 sm:p-8 shadow-2xl animate-in fade-in zoom-in duration-150 my-auto max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-black/10 dark:border-white/10 shrink-0">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-[#0AB600] bg-[#0AB600]/10 px-2.5 py-0.5 rounded-full border border-[#0AB600]/25">
                Data Peserta Event
              </span>
              <span className="text-xs text-[#000000]/50 dark:text-[#FFFFFF]/50 font-mono">
                {eventDate.includes("-")
                  ? new Date(eventDate).toLocaleDateString("id-ID", { day: "numeric", month: "short", year: "numeric" })
                  : eventDate}
              </span>
            </div>
            <h2 className="text-lg sm:text-xl font-bold text-[#000000] dark:text-[#FFFFFF] mt-1 line-clamp-1">
              {eventTitle}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-[#000000]/50 hover:text-[#000000] dark:text-[#FFFFFF]/50 dark:hover:text-[#FFFFFF] flex items-center justify-center cursor-pointer transition-colors"
          >
            <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
          </button>
        </div>

        {/* Stats Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-4 border-b border-black/10 dark:border-white/10 shrink-0">
          <div className="p-3 bg-black/[0.02] dark:bg-white/[0.02] rounded-2xl border border-black/10 dark:border-white/10">
            <p className="text-[11px] font-semibold text-[#000000]/50 dark:text-[#FFFFFF]/50">Total Terdaftar</p>
            <p className="text-lg font-extrabold text-[#000000] dark:text-[#FFFFFF] mt-0.5">
              {participants.length}{" "}
              <span className="text-xs font-normal text-[#000000]/40 dark:text-[#FFFFFF]/40">/ {maxSeats} Kuota</span>
            </p>
          </div>
          <div className="p-3 bg-[#0AB600]/10 rounded-2xl border border-[#0AB600]/25">
            <p className="text-[11px] font-semibold text-[#0AB600]">Telah Hadir (Check-In)</p>
            <p className="text-lg font-extrabold text-[#0AB600] mt-0.5">
              {attendedCount} <span className="text-xs font-normal opacity-75">Peserta</span>
            </p>
          </div>
          <div className="p-3 bg-[#416442]/10 rounded-2xl border border-[#416442]/25">
            <p className="text-[11px] font-semibold text-[#416442] dark:text-[#416442]/90">Menunggu Kehadiran</p>
            <p className="text-lg font-extrabold text-[#416442] dark:text-[#416442]/90 mt-0.5">
              {registeredCount} <span className="text-xs font-normal opacity-75">Peserta</span>
            </p>
          </div>
          <div className="p-3 bg-black/[0.02] dark:bg-white/[0.02] rounded-2xl border border-black/10 dark:border-white/10">
            <p className="text-[11px] font-semibold text-[#000000]/50 dark:text-[#FFFFFF]/50">Sisa Kursi Tersedia</p>
            <p className="text-lg font-extrabold text-[#000000] dark:text-[#FFFFFF] mt-0.5">
              {Math.max(0, maxSeats - participants.length)}{" "}
              <span className="text-xs font-normal text-[#000000]/40 dark:text-[#FFFFFF]/40">Kursi</span>
            </p>
          </div>
        </div>

        {/* Action Controls & Filters */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 py-3 shrink-0">
          <div className="flex flex-wrap items-center gap-2 flex-1">
            <div className="relative flex-1 min-w-[160px] max-w-sm">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#000000]/40 dark:text-[#FFFFFF]/40 text-xs"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setPageParticipant(1);
                }}
                placeholder="Cari nama, email, kampus, tiket..."
                className="w-full pl-9 pr-8 py-2 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchQuery("");
                    setPageParticipant(1);
                  }}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-xs text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                </button>
              )}
            </div>

            <CustomSelect
              value={statusFilter}
              onChange={(val) => {
                setStatusFilter(val);
                setPageParticipant(1);
              }}
              options={[
                { value: "ALL", label: "Semua Status" },
                { value: "REGISTERED", label: "Terdaftar" },
                { value: "ATTENDED", label: "Hadir" },
                { value: "CANCELLED", label: "Batal" },
              ]}
            />

            <CustomSelect
              value={sortParticipant}
              onChange={(val) => {
                setSortParticipant(val);
                setPageParticipant(1);
              }}
              options={[
                { value: "registered_desc", label: "Pendaftaran Terbaru" },
                { value: "registered_asc", label: "Pendaftaran Terlama" },
                { value: "name_asc", label: "Nama Peserta (A-Z)" },
                { value: "name_desc", label: "Nama Peserta (Z-A)" },
                { value: "ticket", label: "Kode Tiket" },
                { value: "status", label: "Status Kehadiran" },
              ]}
            />

            {(searchQuery !== "" || statusFilter !== "ALL" || sortParticipant !== "registered_desc") && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setStatusFilter("ALL");
                  setSortParticipant("registered_desc");
                  setPageParticipant(1);
                }}
                className="px-3 py-2 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 transition-colors flex items-center justify-center gap-1.5"
                title="Reset Filter"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => setShowScanner(true)}
              className="px-3.5 py-2 text-xs font-bold bg-[#0AB600] hover:bg-[#166000] text-white rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs border border-white/20"
            >
              <FontAwesomeIcon icon={faQrcode} className="w-3.5 h-3.5" />
              <span>Scan QR Presensi</span>
            </button>

            <a
              href={`/api/events/${eventId}/export?format=xlsx`}
              download
              className="px-3.5 py-2 text-xs font-bold bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000] dark:text-[#FFFFFF] border border-black/10 dark:border-white/10 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
              title="Unduh Lembar Kerja Excel (.xlsx)"
            >
              <FontAwesomeIcon icon={faFileExcel} className="text-[#0AB600] w-3.5 h-3.5" />
              <span>Ekspor (.xlsx)</span>
            </a>

            <a
              href={`/api/events/${eventId}/export?format=csv`}
              download
              className="px-3.5 py-2 text-xs font-bold bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000] dark:text-[#FFFFFF] border border-black/10 dark:border-white/10 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer"
              title="Unduh Berkas CSV"
            >
              <FontAwesomeIcon icon={faFileCsv} className="text-[#000000]/60 dark:text-[#FFFFFF]/60 w-3.5 h-3.5" />
              <span>CSV</span>
            </a>

            {attendedCount > 0 && (
              <a
                href={`/api/events/${eventId}/certificates`}
                download
                className="px-3.5 py-2 text-xs font-bold bg-[#0AB600]/10 hover:bg-[#0AB600] hover:text-white text-[#0AB600] border border-[#0AB600]/30 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer shadow-xs"
                title={`Unduh seluruh e-sertifikat untuk ${attendedCount} peserta yang hadir (.pdf)`}
              >
                <FontAwesomeIcon icon={faAward} className="w-3.5 h-3.5" />
                <span>Batch Sertifikat ({attendedCount})</span>
              </a>
            )}

            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2 text-xs font-bold bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000] dark:text-[#FFFFFF] border border-black/10 dark:border-white/10 rounded-2xl flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <FontAwesomeIcon icon={faUserPlus} className="w-3 h-3 text-[#0AB600]" />
              <span>Tambah Manual</span>
            </button>
          </div>
        </div>

        {/* Table Container */}
        <div className="flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden border border-black/10 dark:border-white/10 rounded-2xl">
          {isLoading ? (
            <div className="py-16 text-center text-[#000000]/40 dark:text-[#FFFFFF]/40">
              <FontAwesomeIcon icon={faSpinner} className="w-6 h-6 animate-spin text-[#0AB600] mx-auto mb-2" />
              <p className="text-xs font-medium">Memuat data pendaftar event...</p>
            </div>
          ) : filteredParticipants.length === 0 ? (
            <div className="py-16 text-center text-[#000000]/40 dark:text-[#FFFFFF]/40">
              <p className="text-sm font-semibold text-[#000000] dark:text-[#FFFFFF]">
                {searchQuery || statusFilter !== "ALL"
                  ? "Tidak ada peserta yang cocok dengan filter pencarian."
                  : "Belum ada peserta yang mendaftar pada event ini."}
              </p>
              <p className="text-xs text-[#000000]/50 dark:text-[#FFFFFF]/50 mt-1">
                Gunakan tombol &quot;Tambah Manual&quot; untuk mendaftarkan peserta.
              </p>
            </div>
          ) : (
            <table className="w-full text-left border-collapse text-xs">
              <thead className="sticky top-0 bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 z-10 text-[#000000]/70 dark:text-[#FFFFFF]/70 font-bold uppercase text-[10px] tracking-wider">
                <tr>
                  <th className="py-3 px-4">Kode Tiket</th>
                  <th className="py-3 px-4">Nama Lengkap & Profesi</th>
                  <th className="py-3 px-4">Instansi</th>
                  <th className="py-3 px-4">Kontak</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5 font-medium">
                {paginatedParticipants.map((p) => {
                  const cleanPhone = p.phone.replace(/[^0-9]/g, "");
                  const waNumber = cleanPhone.startsWith("0")
                    ? "62" + cleanPhone.slice(1)
                    : cleanPhone.startsWith("62")
                    ? cleanPhone
                    : cleanPhone;

                  return (
                    <tr key={p.id} className="hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors">
                      <td className="py-3 px-4 font-mono font-bold text-[#000000] dark:text-[#FFFFFF]">
                        <div className="flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faTicket} className="text-[#0AB600] text-xs" />
                          <span>{p.ticketCode}</span>
                        </div>
                        <span className="text-[10px] font-normal text-[#000000]/40 dark:text-[#FFFFFF]/40 block mt-0.5">
                          {new Date(p.registeredAt).toLocaleDateString("id-ID", {
                            day: "numeric",
                            month: "short",
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        <p className="font-bold text-[#000000] dark:text-[#FFFFFF]">{p.fullName}</p>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <span className="text-[10px] text-[#000000]/70 dark:text-[#FFFFFF]/70 bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-full">
                            {p.occupation || "Umum"}
                          </span>
                          {p.identityNumber && (
                            <span className="text-[10px] font-mono text-[#000000]/40 dark:text-[#FFFFFF]/40">ID: {p.identityNumber}</span>
                          )}
                        </div>
                        {p.notes && (
                          <p className="text-[11px] text-[#000000]/70 dark:text-[#FFFFFF]/70 italic mt-1 bg-black/5 dark:bg-white/5 p-1 rounded-lg border border-black/10 dark:border-white/10 line-clamp-1">
                            &ldquo;{p.notes}&rdquo;
                          </p>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[#000000] dark:text-[#FFFFFF]">
                        <div className="flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faBuilding} className="text-[#000000]/40 dark:text-[#FFFFFF]/40 text-xs shrink-0" />
                          <span className="line-clamp-1 font-semibold">{p.institution}</span>
                        </div>
                        {p.studyProgram && (
                          <span className="text-[10px] font-medium text-[#0AB600] block mt-0.5 pl-4 line-clamp-1">
                            {p.studyProgram}
                          </span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-[#000000]/70 dark:text-[#FFFFFF]/70">
                        <div className="space-y-0.5">
                          <div className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faEnvelope} className="text-[#000000]/40 dark:text-[#FFFFFF]/40 text-[10px]" />
                            <a href={`mailto:${p.email}`} className="hover:underline text-[#000000] dark:text-[#FFFFFF] truncate max-w-[140px]">
                              {p.email}
                            </a>
                          </div>
                          <div className="flex items-center gap-1">
                            <FontAwesomeIcon icon={faPhone} className="text-[#0AB600] text-[10px]" />
                            <a
                              href={`https://wa.me/${waNumber}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0AB600] hover:underline font-mono"
                            >
                              {p.phone}
                            </a>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <select
                          value={p.status}
                          disabled={isUpdatingStatus === p.id}
                          onChange={(e) => handleUpdateStatus(p.id, e.target.value)}
                          className={`px-2.5 py-1 text-[11px] font-bold rounded-full border cursor-pointer focus:outline-none ${
                            p.status === "ATTENDED"
                              ? "bg-[#0AB600]/10 text-[#0AB600] border-[#0AB600]/30"
                              : p.status === "REGISTERED"
                              ? "bg-[#416442]/10 text-[#416442] dark:text-[#416442]/90 border-[#416442]/30"
                              : "bg-black/5 dark:bg-white/5 text-[#000000]/60 dark:text-[#FFFFFF]/60 border-black/10 dark:border-white/10"
                          }`}
                        >
                          <option value="REGISTERED">Terdaftar</option>
                          <option value="ATTENDED">Hadir (Check-In)</option>
                          <option value="CANCELLED">Dibatalkan</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          {p.status === "ATTENDED" ? (
                            <a
                              href={`/api/events/certificate/${p.ticketCode}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-2.5 py-1 text-[11px] font-bold bg-[#0AB600]/10 hover:bg-[#0AB600] hover:text-white text-[#0AB600] rounded-2xl border border-[#0AB600]/30 transition-all flex items-center gap-1 cursor-pointer shadow-2xs"
                              title={`Buka E-Sertifikat (${p.fullName})`}
                            >
                              <FontAwesomeIcon icon={faAward} className="w-3 h-3" />
                              <span className="hidden sm:inline">Sertifikat</span>
                            </a>
                          ) : (
                            <button
                              onClick={() => handleUpdateStatus(p.id, "ATTENDED")}
                              disabled={isUpdatingStatus === p.id}
                              className="px-2.5 py-1 text-[11px] font-bold bg-[#0AB600]/10 text-[#0AB600] rounded-2xl border border-[#0AB600]/30 hover:bg-[#0AB600] hover:text-white transition-all cursor-pointer"
                              title="Tandai Hadir"
                            >
                              <FontAwesomeIcon icon={faUserCheck} className="w-3 h-3" />
                            </button>
                          )}
                          <button
                            onClick={() => handleDeleteParticipant(p)}
                            className="p-1.5 text-[#000000]/60 hover:text-[#000000] dark:text-[#FFFFFF]/60 dark:hover:text-[#FFFFFF] hover:bg-[#166000]/20 rounded-xl transition-colors cursor-pointer"
                            title="Hapus Peserta"
                          >
                            <FontAwesomeIcon icon={faTrash} className="w-3 h-3" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}
        </div>

        {/* Pagination & Footer */}
        <div className="shrink-0 pt-2 border-t border-black/10 dark:border-white/10">
          <TablePagination
            currentPage={pageParticipant}
            totalPages={totalPagesParticipants}
            totalItems={sortedParticipants.length}
            pageSize={pageSizeParticipant}
            onPageChange={setPageParticipant}
            onPageSizeChange={(size) => {
              setPageSizeParticipant(size);
              setPageParticipant(1);
            }}
            itemLabel="peserta"
          />
        </div>
      </div>

      {/* Sub-modal: Manual Add Participant */}
      {showAddModal && (
        <div className="fixed inset-0 z-60 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-[#FFFFFF] dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl max-w-md w-full p-6 shadow-2xl animate-in fade-in zoom-in duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
              <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                Tambah Peserta Manual
              </h3>
              <button onClick={() => setShowAddModal(false)} className="text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-[#FFFFFF] cursor-pointer">
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={handleSaveManualParticipant} className="mt-4 space-y-3">
              <div>
                <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">Nama Lengkap *</label>
                <input
                  type="text"
                  required
                  value={addForm.fullName}
                  onChange={(e) => setAddForm({ ...addForm, fullName: e.target.value })}
                  placeholder="Contoh: Budi Santoso, S.Kom."
                  className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">Alamat Email *</label>
                  <input
                    type="email"
                    required
                    value={addForm.email}
                    onChange={(e) => setAddForm({ ...addForm, email: e.target.value })}
                    placeholder="email@instansi.com"
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">No WhatsApp / HP *</label>
                  <input
                    type="text"
                    required
                    value={addForm.phone}
                    onChange={(e) => setAddForm({ ...addForm, phone: e.target.value })}
                    placeholder="08123456789"
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] font-mono focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">Instansi / Kampus *</label>
                  <input
                    type="text"
                    required
                    value={addForm.institution}
                    onChange={(e) => setAddForm({ ...addForm, institution: e.target.value })}
                    placeholder="PT Pindad / Telkom Univ"
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">Profesi</label>
                  <select
                    value={addForm.occupation}
                    onChange={(e) => setAddForm({ ...addForm, occupation: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  >
                    <option value="Mahasiswa">Mahasiswa</option>
                    <option value="Dosen">Dosen</option>
                    <option value="Peneliti">Peneliti</option>
                    <option value="Pegawai Industri">Pegawai Industri</option>
                    <option value="Umum">Umum</option>
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">
                    {addForm.occupation === "Mahasiswa" || addForm.occupation === "Dosen"
                      ? "Program Studi / Jurusan"
                      : "Divisi / Departemen / Bidang"}
                  </label>
                  <input
                    type="text"
                    value={addForm.studyProgram}
                    onChange={(e) => setAddForm({ ...addForm, studyProgram: e.target.value })}
                    placeholder={addForm.occupation === "Mahasiswa" ? "Teknik Telekomunikasi" : "R&D / Divisi"}
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">NIM / NIP / ID Peserta</label>
                  <input
                    type="text"
                    value={addForm.identityNumber}
                    onChange={(e) => setAddForm({ ...addForm, identityNumber: e.target.value })}
                    placeholder="Opsional"
                    className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-3 border-t border-black/10 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2.5 text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl border border-black/10 dark:border-white/10 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={isSavingManual}
                  className="px-5 py-2.5 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] rounded-2xl flex items-center gap-1.5 shadow-xs border border-white/20 cursor-pointer"
                >
                  {isSavingManual && <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3 h-3" />}
                  <span>Daftarkan Peserta</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Sub-modal: Live QR Scanner & Check-in */}
      {showScanner && (
        <EventQrScannerModal
          initialEventId={eventId}
          eventsList={[{ id: eventId, title: eventTitle, eventDate }]}
          onClose={() => setShowScanner(false)}
          onParticipantCheckedIn={(participantId) => {
            setParticipants((prev) =>
              prev.map((p) => (p.id === participantId ? { ...p, status: "ATTENDED" } : p))
            );
          }}
        />
      )}
    </div>
  );
}
