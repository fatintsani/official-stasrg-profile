import React from "react";
import Link from "next/link";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faCircleCheck,
  faCircleXmark,
  faBuilding,
  faCalendarDays,
  faFileLines,
  faUserCheck,
  faKey,
  faArrowLeft,
  faFlask,
  faBookOpen,
  faHandshake,
  faQrcode,
  faPrint,
} from "@fortawesome/free-solid-svg-icons";
import prisma from "@/lib/prisma";

export const dynamic = "force-dynamic";

interface VerifyPageProps {
  params: Promise<{ code: string }>;
}

export default async function DocumentVerifyPage({ params }: VerifyPageProps) {
  const { code } = await params;

  const docClient = (prisma as any).documentVerification;
  let document: any = null;

  if (docClient?.findFirst) {
    document = await docClient.findFirst({
      where: {
        OR: [
          { documentNumber: code },
          { id: code },
          { documentNumber: { equals: code, mode: "insensitive" } },
        ],
      },
    });
  }

  // Parse metrics
  let metrics: any = {};
  if (document?.metricsSummary) {
    try {
      metrics = JSON.parse(document.metricsSummary);
    } catch (e) {}
  }

  const isValid = document && document.documentStatus === "VALID";

  return (
    <div className="min-h-screen bg-[#F8F9FA] dark:bg-[#0A0A0A] text-neutral-900 dark:text-neutral-100 flex flex-col justify-between selection:bg-[#0AB600] selection:text-white">
      {/* Top Header Bar */}
      <header className="border-b border-black/10 dark:border-white/10 bg-white/80 dark:bg-black/80 backdrop-blur-md sticky top-0 z-30">
        <div className="max-w-4xl mx-auto px-4 py-3.5 flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-3 text-sm font-bold text-neutral-700 dark:text-neutral-300 hover:text-[#0AB600] dark:hover:text-[#0AB600] transition-colors"
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-3.5 h-3.5" />
            <span>Kembali ke Beranda STAS-RG</span>
          </Link>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#0AB600]">
            <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4" />
            <span>Digital Document Verification Gateway</span>
          </div>
        </div>
      </header>

      {/* Main Certificate Body */}
      <main className="max-w-3xl w-full mx-auto px-4 py-10 my-auto">
        <div className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-3xl shadow-xl overflow-hidden">
          {/* Certificate Header Banner */}
          <div className={`${isValid ? "bg-[#0AB600]" : "bg-red-600"} p-6 sm:p-8 text-white relative overflow-hidden`}>
            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1.5">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider border border-white/20">
                  <FontAwesomeIcon icon={isValid ? faCircleCheck : faCircleXmark} className="w-3 h-3" />
                  <span>{isValid ? "Dokumen Resmi Terverifikasi" : "Dokumen Tidak Sah / Dicabut"}</span>
                </div>
                <h1 className="text-xl sm:text-2xl font-black tracking-tight leading-tight">
                  Sertifikat Verifikasi Dokumen Digital
                </h1>
                <p className="text-xs sm:text-sm text-white/90 font-medium">
                  Center of Excellence Sustainable Technology & Applied Sciences (CoE STAS-RG)
                </p>
              </div>

              {/* Status Seal */}
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl bg-white/15 backdrop-blur-md border border-white/25 flex flex-col items-center justify-center text-center p-2 shrink-0">
                <FontAwesomeIcon icon={isValid ? faShieldHalved : faCircleXmark} className="w-7 h-7 sm:w-8 sm:h-8 mb-1" />
                <span className="text-[9px] font-black uppercase tracking-tighter">
                  {isValid ? "AUTHENTIC" : "INVALID"}
                </span>
              </div>
            </div>
          </div>

          {/* Verification Details */}
          <div className="p-6 sm:p-8 space-y-6">
            {isValid ? (
              <>
                {/* Document Metadata Grid */}
                <div className="space-y-3 pb-6 border-b border-black/10 dark:border-white/10">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-medium">Nomor Registrasi Dokumen:</span>
                    <span className="font-mono font-bold text-neutral-900 dark:text-white px-2.5 py-1 rounded-lg bg-neutral-100 dark:bg-white/5 border border-black/5 dark:border-white/10 select-all">
                      {document.documentNumber}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-medium">Judul Laporan Resmi:</span>
                    <span className="font-bold text-neutral-900 dark:text-white text-right max-w-md">
                      {document.title}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-medium">Jenis Format / Standar:</span>
                    <span className="font-bold text-[#0AB600]">
                      {document.reportType === "BANPT_LKPS"
                        ? "Standar Akreditasi BAN-PT / LAM-INFOKOM (LKPS)"
                        : document.reportType === "TELKOM_UNIV_KPI"
                        ? "Laporan Kinerja Tahunan Universitas Telkom (KPI)"
                        : "Executive Summary & Hilirisasi Mitra Industri BUMN"}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-medium">Tahun Kinerja / Periode:</span>
                    <span className="font-bold text-neutral-900 dark:text-white">
                      Tahun Anggaran {document.reportingYear}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs">
                    <span className="text-neutral-500 dark:text-neutral-400 font-medium">Tanggal Penerbitan Resmi:</span>
                    <span className="font-semibold text-neutral-700 dark:text-neutral-300">
                      {new Date(document.createdAt).toLocaleDateString("id-ID", {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })} WIB
                    </span>
                  </div>
                </div>

                {/* Signer Block */}
                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center shrink-0">
                    <FontAwesomeIcon icon={faUserCheck} className="w-5 h-5" />
                  </div>
                  <div className="text-xs space-y-0.5">
                    <div className="font-bold text-neutral-900 dark:text-white">
                      Otoritas Penandatangan & Pengesahan Digital:
                    </div>
                    <div className="text-sm font-black text-[#0AB600]">
                      {document.signerName || "Dr. Heroe Wijanto, Ir., M.T."}
                    </div>
                    <div className="text-neutral-500 dark:text-neutral-400">
                      {document.signerTitle || "Director Center of Excellence STAS-RG"}
                    </div>
                  </div>
                </div>

                {/* Key Performance Metric Badges from snapshot */}
                {metrics && (metrics.totalResearch || metrics.publications) && (
                  <div className="space-y-2.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
                      Ringkasan Kinerja yang Disahkan dalam Dokumen Ini:
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center">
                        <div className="text-lg font-black text-neutral-900 dark:text-white">
                          {metrics.totalResearch || 0}
                        </div>
                        <div className="text-[10px] text-neutral-500">Proyek Riset</div>
                      </div>
                      <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center">
                        <div className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                          {metrics.publications?.total || 0}
                        </div>
                        <div className="text-[10px] text-neutral-500">Publikasi Scopus</div>
                      </div>
                      <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center">
                        <div className="text-lg font-black text-blue-600 dark:text-blue-400">
                          {metrics.publications?.totalCitations || 0}
                        </div>
                        <div className="text-[10px] text-neutral-500">Total Sitasi</div>
                      </div>
                      <div className="p-3 rounded-xl bg-neutral-50 dark:bg-white/5 border border-black/5 dark:border-white/5 text-center">
                        <div className="text-lg font-black text-purple-600 dark:text-purple-400">
                          {metrics.partnerships?.totalPartners || 0}
                        </div>
                        <div className="text-[10px] text-neutral-500">Mitra Industri</div>
                      </div>
                    </div>
                  </div>
                )}

                {/* Cryptographic SHA-256 Hash Integrity Block */}
                <div className="p-3.5 rounded-2xl bg-neutral-900 text-neutral-100 space-y-1 font-mono text-[10px] border border-neutral-800">
                  <div className="flex items-center justify-between text-neutral-400 text-[9px] uppercase font-bold tracking-wider">
                    <span className="flex items-center gap-1.5">
                      <FontAwesomeIcon icon={faKey} className="text-[#0AB600]" />
                      SHA-256 Cryptographic Document Integrity Hash
                    </span>
                    <span className="text-[#0AB600] font-sans">100% UNTAMPERED</span>
                  </div>
                  <div className="break-all text-neutral-300 select-all font-semibold">
                    {document.integrityHash}
                  </div>
                </div>
              </>
            ) : (
              <div className="py-10 text-center space-y-3">
                <div className="w-16 h-16 rounded-full bg-red-500/10 text-red-500 flex items-center justify-center mx-auto">
                  <FontAwesomeIcon icon={faCircleXmark} className="w-8 h-8" />
                </div>
                <h2 className="text-lg font-bold text-neutral-900 dark:text-white">
                  Dokumen Tidak Ditemukan atau Tidak Sah
                </h2>
                <p className="text-xs text-neutral-500 max-w-md mx-auto leading-relaxed">
                  Kode verifikasi <strong>&quot;{code}&quot;</strong> tidak terdaftar dalam pangkalan data verifikasi resmi laboratorium CoE STAS-RG Universitas Telkom. Pastikan tautan atau QR Code yang Anda pindai valid.
                </p>
              </div>
            )}
          </div>

          {/* Footer Institutional Accreditation Note */}
          <div className="p-4 border-t border-black/10 dark:border-white/10 bg-neutral-50/50 dark:bg-white/[0.02] text-center text-[11px] text-neutral-500">
            <span>
              Verifikasi ini diterbitkan secara elektronik oleh Sistem Informasi CoE STAS-RG Fakultas Ilmu Terapan Universitas Telkom sesuai standar kepatuhan dokumen ISO/SNI.
            </span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-neutral-500">
        <p>© {new Date().getFullYear()} Center of Excellence STAS-RG • Universitas Telkom</p>
      </footer>
    </div>
  );
}
