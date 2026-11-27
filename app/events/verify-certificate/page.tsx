"use client";

import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faCheckCircle,
  faTimesCircle,
  faSearch,
  faSpinner,
  faDownload,
  faCalendarDays,
  faBuilding,
  faGraduationCap,
  faFilePdf,
  faArrowLeft,
  faAward,
  faQrcode,
} from "@fortawesome/free-solid-svg-icons";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";

interface VerificationResult {
  valid: boolean;
  message?: string;
  data?: {
    ticketCode: string;
    fullName: string;
    institution: string;
    studyProgram?: string;
    occupation?: string;
    status: string;
    eventTitle: string;
    eventCategory: string;
    eventDate: string;
    timeString?: string;
    location: string;
    isOnline?: boolean;
    registeredAt: string;
  };
}

function VerifyCertificateContent() {
  const searchParams = useSearchParams();
  const initialCode = searchParams.get("code") || "";

  const [ticketCodeInput, setTicketCodeInput] = useState(initialCode);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<VerificationResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleVerify = async (codeToVerify: string) => {
    const code = codeToVerify.trim();
    if (!code) return;

    setIsLoading(true);
    setHasSearched(true);
    setResult(null);

    try {
      const res = await fetch(`/api/events/check-in`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketCode: code, action: "lookup_only" }),
      });
      const data = await res.json();

      if (res.ok && data.success && data.data) {
        const item = data.data;
        if (item.status === "ATTENDED") {
          setResult({
            valid: true,
            data: {
              ticketCode: item.ticketCode,
              fullName: item.fullName,
              institution: item.institution,
              studyProgram: item.studyProgram,
              occupation: item.occupation,
              status: item.status,
              eventTitle: item.event?.title || "Event CoE STAS-RG",
              eventCategory: item.event?.category || "Workshop",
              eventDate: item.event?.eventDate || new Date().toISOString(),
              timeString: item.event?.timeString,
              location: item.event?.location || "Bandung",
              isOnline: item.event?.isOnline,
              registeredAt: item.registeredAt,
            },
          });
        } else {
          setResult({
            valid: false,
            message: `Tiket ditemukan (${item.fullName}), namun status kehadiran saat ini masih '${item.status}'. Sertifikat hanya resmi dan sah jika peserta telah berstatus ATTENDED (Hadir).`,
          });
        }
      } else {
        setResult({
          valid: false,
          message: data.error || "Nomor sertifikat / kode tiket tidak ditemukan dalam database resmi CoE STAS-RG.",
        });
      }
    } catch {
      setResult({
        valid: false,
        message: "Terjadi gangguan koneksi ke server verifikasi. Silakan coba kembali.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (initialCode) {
      handleVerify(initialCode);
    }
  }, [initialCode]);

  return (
    <div className="w-full pt-28 pb-20 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Contemporary SaaS Asymmetric Rounded Hero Banner */}
        <div className="relative bg-[#000000] border border-slate-800 rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 md:p-12 text-center text-white overflow-hidden mb-10">
          <div className="absolute -top-16 -right-16 w-56 h-56 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-16 -left-16 w-56 h-56 rounded-full border border-[#0AB600]/10 pointer-events-none" />

          <div className="relative z-10 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0AB600]/15 text-[#0AB600] border border-[#0AB600]/30 font-semibold text-xs tracking-wider uppercase mb-3">
              <FontAwesomeIcon icon={faShieldHalved} />
              <span>Official Verification Portal</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black tracking-tight leading-tight mb-3">
              Verifikasi Keaslian E-Sertifikat
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Pusat validasi resmi dokumen dan sertifikat kegiatan yang diterbitkan oleh Center of Excellence STAS-RG Telkom University.
            </p>
          </div>
        </div>

        {/* Search Box */}
        <div className="bg-white dark:bg-[#000000] p-6 rounded-3xl border border-slate-200 dark:border-slate-800 mb-8">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleVerify(ticketCodeInput);
            }}
            className="space-y-3"
          >
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300">
              Kode Tiket / ID Sertifikat
            </label>
            <div className="flex gap-2">
              <div className="relative flex-1">
                <FontAwesomeIcon
                  icon={faQrcode}
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-xs"
                />
                <input
                  type="text"
                  value={ticketCodeInput}
                  onChange={(e) => setTicketCodeInput(e.target.value.toUpperCase())}
                  placeholder="Contoh: STAS-EVT-2609-AB12"
                  className="w-full pl-9 pr-4 py-2.5 text-xs font-mono font-bold rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white uppercase focus:outline-none focus:border-[#0AB600]"
                />
              </div>
              <button
                type="submit"
                disabled={isLoading || !ticketCodeInput.trim()}
                className="px-5 py-2.5 bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold rounded-xl flex items-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
              >
                {isLoading ? (
                  <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3.5 h-3.5" />
                ) : (
                  <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5" />
                )}
                <span>Periksa</span>
              </button>
            </div>
          </form>
        </div>

        {/* Verification Result State */}
        {isLoading && (
          <div className="bg-white dark:bg-[#000000] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 text-center">
            <LoadingTemplate
              size="sm"
              title="Memeriksa Keaslian Sertifikat..."
              subtitle="Memvalidasi hash kriptografis dan nomor registrasi pada basis data resmi"
            />
          </div>
        )}

        {!isLoading && hasSearched && result?.valid && result.data && (
          <div className="bg-white dark:bg-[#000000] rounded-3xl border-2 border-[#0AB600]/60 dark:border-[#0AB600]/40 p-6 sm:p-8 relative overflow-hidden animate-fadeIn">
            {/* Top Badge */}
            <div className="flex items-center gap-3 p-3 bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl mb-6">
              <div className="w-10 h-10 rounded-xl bg-[#0AB600] text-white flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faCheckCircle} className="text-xl" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-[#0AB600]">
                  SERTIFIKAT RESMI & VALID
                </h3>
                <p className="text-[11px] text-slate-600 dark:text-slate-400">
                  Dokumen ini terverifikasi secara autentik dikeluarkan oleh CoE STAS-RG Telkom University.
                </p>
              </div>
            </div>

            {/* Recipient Details */}
            <div className="space-y-4">
              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-[10px] font-bold uppercase text-slate-400">Nama Penerima</span>
                <p className="text-xl font-extrabold text-slate-900 dark:text-white mt-0.5">
                  {result.data.fullName}
                </p>
                <div className="flex flex-wrap items-center gap-2 mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <FontAwesomeIcon icon={faBuilding} className="text-[#0AB600] text-[10px]" />
                    {result.data.institution}
                  </span>
                  {result.data.studyProgram && (
                    <span className="inline-flex items-center gap-1.5 font-medium">
                      <FontAwesomeIcon icon={faGraduationCap} className="text-[#0AB600] text-[10px]" />
                      {result.data.studyProgram}
                    </span>
                  )}
                </div>
              </div>

              <div className="border-b border-slate-100 dark:border-slate-800 pb-4">
                <span className="text-[10px] font-bold uppercase text-slate-400">Kegiatan / Event</span>
                <p className="text-sm font-bold text-slate-900 dark:text-white mt-0.5">
                  {result.data.eventTitle}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-1 text-xs text-slate-500">
                  <span className="inline-block px-2 py-0.5 rounded-md text-[10px] font-bold bg-purple-50 dark:bg-purple-950/60 text-purple-700 dark:text-purple-300 border border-purple-200 dark:border-purple-800">
                    {result.data.eventCategory}
                  </span>
                  <span className="flex items-center gap-1">
                    <FontAwesomeIcon icon={faCalendarDays} className="text-[10px] text-slate-400" />
                    {new Date(result.data.eventDate).toLocaleDateString("id-ID", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Kode Sertifikat / Tiket</span>
                  <span className="font-mono font-bold text-slate-900 dark:text-white">
                    {result.data.ticketCode}
                  </span>
                </div>
                <div className="p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-100 dark:border-slate-800">
                  <span className="text-[10px] text-slate-400 block">Status Presensi</span>
                  <span className="font-bold text-[#0AB600]">
                    HADIR (ATTENDED)
                  </span>
                </div>
              </div>

              {/* Action Download */}
              <div className="pt-4 flex flex-col sm:flex-row items-center gap-3">
                <a
                  href={`/api/events/certificate/${result.data.ticketCode}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:flex-1 py-3 px-4 bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FontAwesomeIcon icon={faFilePdf} className="w-3.5 h-3.5" />
                  <span>Lihat Dokumen PDF Resmi</span>
                </a>
                <a
                  href={`/api/events/certificate/${result.data.ticketCode}?download=true`}
                  download
                  className="w-full sm:w-auto py-3 px-4 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <FontAwesomeIcon icon={faDownload} className="w-3.5 h-3.5" />
                  <span>Unduh File</span>
                </a>
              </div>
            </div>
          </div>
        )}

        {!isLoading && hasSearched && result && !result.valid && (
          <div className="bg-white dark:bg-[#000000] rounded-3xl border-2 border-red-500/50 p-6 sm:p-8 animate-fadeIn">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-500 text-white flex items-center justify-center shrink-0">
                <FontAwesomeIcon icon={faTimesCircle} className="text-xl" />
              </div>
              <div>
                <h3 className="font-extrabold text-sm text-red-700 dark:text-red-400">
                  Sertifikat Tidak Valid atau Belum Diterbitkan
                </h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  {result.message}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function VerifyCertificatePage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-[#000000]">
          <LoadingTemplate
            title="Memuat Halaman Verifikasi..."
            subtitle="Menghubungkan ke validator sertifikat digital"
          />
        </div>
      }
    >
      <VerifyCertificateContent />
    </Suspense>
  );
}
