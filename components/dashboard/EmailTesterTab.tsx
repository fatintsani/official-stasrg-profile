"use client";

import React, { useState, useEffect, useMemo } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEnvelope,
  faPaperPlane,
  faRotateRight,
  faServer,
  faDesktop,
  faMobileScreen,
  faCode,
  faCopy,
  faCheck,
  faCircleCheck,
  faTriangleExclamation,
  faArrowUpRightFromSquare,
  faBullhorn,
  faHandshake,
  faShieldHalved,
  faKey,
  faUserCheck,
  faSliders,
  faSpinner,
  faEye,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

import {
  renderEmailBaseLayout,
  generateAnnouncementTemplate,
  generateProposalUpdateTemplate,
  generateWelcomeApprovalTemplate,
} from "@/lib/email-templates";
import RichTextEditor from "@/components/elements/RichTextEditor";
import { useLanguage } from "@/context/LanguageContext";

interface SmtpStatus {
  connected: boolean;
  host: string;
  port: number;
  from: string;
  error?: string;
}

interface DispatchLog {
  id: string;
  templateType: string;
  to: string;
  subject: string;
  time: string;
  messageId?: string;
  success: boolean;
}

export default function EmailTesterTab() {
  const { language } = useLanguage();
  const isId = language !== "en";

  const [activeTemplate, setActiveTemplate] = useState<
    "announcement" | "proposal" | "otp" | "reset_password" | "welcome" | "custom"
  >("announcement");

  const [viewportMode, setViewportMode] = useState<"desktop" | "mobile" | "code">("desktop");
  const [smtpStatus, setSmtpStatus] = useState<SmtpStatus | null>(null);
  const [isLoadingStatus, setIsLoadingStatus] = useState(false);
  const [isSending, setIsSending] = useState(false);
  const [copied, setCopied] = useState(false);
  const [sendSuccessMessage, setSendSuccessMessage] = useState<string | null>(null);
  const [sendErrorMessage, setSendErrorMessage] = useState<string | null>(null);
  const [dispatchLogs, setDispatchLogs] = useState<DispatchLog[]>([]);

  // Common Form State
  const [recipientEmail, setRecipientEmail] = useState("tester@stas-rg.internal");
  const [recipientName, setRecipientName] = useState("Fatin Pengembang STAS");

  // Template-Specific Form States (CLEAN BRAND STYLING)
  // 1. Announcement
  const [announcementTitle, setAnnouncementTitle] = useState(
    "Panggilan Terbuka: Rekrutmen Peneliti Muda & Asisten Riset 2026/2027"
  );
  const [announcementTag, setAnnouncementTag] = useState("PENGUMUMAN RESMI LABORATORIUM");
  const [announcementSummary, setAnnouncementSummary] = useState(
    "Center of Excellence STAS-RG membuka kesempatan emas bagi mahasiswa tingkat akhir dan lulusan baru berbakat untuk bergabung dalam proyek riset satelit berstandar internasional didanai oleh industri dan kementerian."
  );
  const [announcementCtaText, setAnnouncementCtaText] = useState("Daftar & Lihat Ketentuan Program");
  const [announcementCtaUrl, setAnnouncementCtaUrl] = useState("https://stas-rg.telkomuniversity.ac.id/programs");

  // 2. Proposal
  const [proposalId, setProposalId] = useState("PROP-2026-402");
  const [proposalPartner, setProposalPartner] = useState("PT. Telkom Satelit Indonesia (Telkomsat)");
  const [proposalTitle, setProposalTitle] = useState("Kolaborasi Pengembangan Modul Ground Station LEO Satelit");
  const [proposalType, setProposalType] = useState<"Riset Kolaborasi" | "Magang Industri" | "Kunjungan Lab" | "Studi Independen">(
    "Riset Kolaborasi"
  );
  const [proposalStatus, setProposalStatus] = useState<"APPROVED" | "REJECTED" | "IN_REVIEW" | "NEED_REVISION">(
    "APPROVED"
  );
  const [reviewerNote, setReviewerNote] = useState(
    "Usulan telah ditinjau dan dinyatakan memenuhi kualifikasi riset strategis STAS-RG. Tim teknis lab akan segera mengatur sesi kick-off meeting bersama perwakilan mitra."
  );

  // 3. OTP
  const [otpCode, setOtpCode] = useState("748291");

  // 4. Reset Password
  const [resetUrl, setResetUrl] = useState("https://stas-rg.telkomuniversity.ac.id/reset-password?token=sample-token-abc-987");

  // 5. Welcome / Approval
  const [welcomeRole, setWelcomeRole] = useState("Research Assistant / Asisten Peneliti");
  const [welcomeInstitution, setWelcomeInstitution] = useState("School of Electrical Engineering, Telkom University");

  // 6. Custom Builder
  const [customTitle, setCustomTitle] = useState("Pemberitahuan Resmi Sivitas Laboratorium");
  const [customBadge, setCustomBadge] = useState("PEMBERITAHUAN RESMI");
  const [customBody, setCustomBody] = useState(
    "<p>Ini adalah pesan resmi yang diformat dengan tipografi <strong>Plus Jakarta Sans</strong> dan palet warna brand resmi <strong>CoE STAS-RG</strong>.</p><p>Sistem ini memungkinkan Anda membuat email berkelas dengan integrasi tombol CTA, highlight data, dan informasi penting.</p>"
  );
  const [customCtaText, setCustomCtaText] = useState("Buka Dashboard Peneliti");
  const [customCtaUrl, setCustomCtaUrl] = useState("https://stas-rg.telkomuniversity.ac.id/dashboard");
  const [customAlert, setCustomAlert] = useState(
    "Harap pastikan semua luaran riset bulanan telah diunggah sebelum tanggal 25 bulan ini."
  );

  // Check SMTP connection on load
  const fetchSmtpStatus = async () => {
    setIsLoadingStatus(true);
    try {
      const res = await fetch("/api/admin/email/status");
      const data = await res.json();
      if (data.success && data.smtp) {
        setSmtpStatus(data.smtp);
      } else {
        setSmtpStatus({
          connected: false,
          host: "localhost",
          port: 1025,
          from: "no-reply@stas.telkomuniversity.ac.id",
          error: data.error || "Gagal menghubungi SMTP Mailpit.",
        });
      }
    } catch {
      setSmtpStatus({
        connected: false,
        host: "localhost",
        port: 1025,
        from: "no-reply@stas.telkomuniversity.ac.id",
        error: "Server offline atau endpoint tidak dapat diakses.",
      });
    } finally {
      setIsLoadingStatus(false);
    }
  };

  useEffect(() => {
    fetchSmtpStatus();
  }, []);

  // Generate Email HTML dynamically for the active template
  const generatedHtml = useMemo(() => {
    const appUrl = typeof window !== "undefined" ? window.location.origin : "https://stas-rg.telkomuniversity.ac.id";

    switch (activeTemplate) {
      case "announcement": {
        return generateAnnouncementTemplate(
          {
            recipientName,
            announcementTitle,
            categoryTag: announcementTag,
            summaryText: announcementSummary,
            highlights: [
              { label: "Kategori Pengumuman", value: announcementTag },
              { label: "Target Peserta", value: "Mahasiswa, Dosen, & Peneliti Terbuka" },
              { label: "Status Akses", value: "Publik / Terbuka" },
            ],
            ctaText: announcementCtaText,
            ctaUrl: announcementCtaUrl,
          },
          appUrl
        );
      }

      case "proposal": {
        return generateProposalUpdateTemplate({
          recipientName,
          proposalId,
          institution: proposalPartner,
          projectTitle: proposalTitle,
          proposalType,
          status: proposalStatus,
          reviewerNote,
          appUrl,
        });
      }

      case "otp": {
        return renderEmailBaseLayout({
          appUrl,
          preheader: `Kode verifikasi OTP akun CoE STAS-RG: ${otpCode}`,
          badgeText: "KEAMANAN & AUTENTIKASI AKUN",
          badgeType: "primary",
          title: "Verifikasi Kode OTP Akun",
          subtitle: "Gunakan kode ini untuk mengonfirmasi identitas atau pendaftaran akun Anda",
          greeting: `Halo, ${recipientName}!`,
          mainContentHtml: `
            <p>Terima kasih telah menggunakan portal resmi <strong>Center of Excellence STAS-RG Telkom University</strong>.</p>
            <p>Untuk memverifikasi tindakan autentikasi akun Anda, silakan gunakan kode OTP resmi 6-digit berikut ini:</p>
            
            <div style="background: #FFFFFF; border: 2px dashed #0AB600; border-radius: 16px; padding: 24px; text-align: center; margin: 24px 0;">
              <div style="font-size: 11px; text-transform: uppercase; letter-spacing: 1.5px; color: #166000; font-weight: 800; margin-bottom: 8px;">
                Kode Verifikasi Resmi
              </div>
              <div style="font-size: 38px; font-weight: 900; letter-spacing: 10px; color: #0AB600; font-family: 'Plus Jakarta Sans', monospace; margin: 0;">
                ${otpCode}
              </div>
              <div style="font-size: 11px; color: #416442; margin-top: 10px; font-weight: 700;">
                Masa berlaku kode: 15 menit
              </div>
            </div>
          `,
          alertBox: {
            type: "warning",
            title: "Peringatan Keamanan:",
            message:
              "Jangan pernah memberitahukan kode verifikasi ini kepada siapapun. Tim STAS-RG tidak akan pernah meminta kode rahasia ini.",
          },
          footerNote:
            "Jika Anda tidak melakukan permintaan verifikasi ini, Anda dapat mengabaikan email ini atau segera hubungi tim administrasi lab.",
        });
      }

      case "reset_password": {
        return renderEmailBaseLayout({
          appUrl,
          preheader: "Instruksi pengaturan ulang kata sandi akun CoE STAS-RG Telkom University",
          badgeText: "PEMULIHAN KATA SANDI",
          badgeType: "primary",
          title: "Atur Ulang Kata Sandi Akun",
          subtitle: "Permintaan pemulihan akses akun portal STAS-RG",
          greeting: `Halo, ${recipientName}!`,
          mainContentHtml: `
            <p>Kami menerima permintaan untuk mereset kata sandi akun Anda pada portal resmi <strong>Center of Excellence STAS-RG</strong>.</p>
            <p>Untuk melanjutkan pembuatan kata sandi baru yang aman, silakan klik tombol di bawah ini:</p>
          `,
          ctaButton: {
            text: "Atur Ulang Kata Sandi Saya",
            url: resetUrl,
            color: "#0AB600",
          },
          alertBox: {
            type: "info",
            title: "Batas Waktu Tautan:",
            message: "Tautan reset kata sandi ini bersifat rahasia dan akan kedaluwarsa secara otomatis dalam waktu 1 jam.",
          },
          footerNote: "Jika Anda tidak pernah meminta perubahan kata sandi ini, mohon abaikan email ini. Akun Anda tetap aman.",
        });
      }

      case "welcome": {
        return generateWelcomeApprovalTemplate({
          recipientName,
          email: recipientEmail,
          roleTitle: welcomeRole,
          institution: welcomeInstitution,
          loginUrl: `${appUrl}/login`,
          appUrl,
        });
      }

      case "custom": {
        return renderEmailBaseLayout({
          appUrl,
          preheader: "Pemberitahuan resmi Center of Excellence STAS-RG",
          badgeText: customBadge,
          badgeType: "primary",
          title: customTitle,
          subtitle: `Dipublikasikan pada: ${new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}`,
          greeting: `Halo, ${recipientName}!`,
          mainContentHtml: customBody,
          alertBox: customAlert
            ? {
                type: "info",
                title: "Catatan Tindak Lanjut:",
                message: customAlert,
              }
            : undefined,
          ctaButton: customCtaText
            ? {
                text: customCtaText,
                url: customCtaUrl,
                color: "#0AB600",
              }
            : undefined,
        });
      }
    }
  }, [
    activeTemplate,
    recipientEmail,
    recipientName,
    announcementTitle,
    announcementTag,
    announcementSummary,
    announcementCtaText,
    announcementCtaUrl,
    proposalId,
    proposalPartner,
    proposalTitle,
    proposalType,
    proposalStatus,
    reviewerNote,
    otpCode,
    resetUrl,
    welcomeRole,
    welcomeInstitution,
    customTitle,
    customBadge,
    customBody,
    customCtaText,
    customCtaUrl,
    customAlert,
  ]);

  // Dispatch Test Email to Mailpit via API
  const handleSendTestEmail = async () => {
    setIsSending(true);
    setSendSuccessMessage(null);
    setSendErrorMessage(null);

    let customPayload: Record<string, any> = {};

    if (activeTemplate === "announcement") {
      customPayload = {
        announcementTitle,
        categoryTag: announcementTag,
        summaryText: announcementSummary,
        ctaText: announcementCtaText,
        ctaUrl: announcementCtaUrl,
      };
    } else if (activeTemplate === "proposal") {
      customPayload = {
        proposalId,
        institution: proposalPartner,
        projectTitle: proposalTitle,
        proposalType,
        status: proposalStatus,
        reviewerNote,
      };
    } else if (activeTemplate === "otp") {
      customPayload = { otpCode };
    } else if (activeTemplate === "reset_password") {
      customPayload = { resetUrl };
    } else if (activeTemplate === "welcome") {
      customPayload = {
        roleTitle: welcomeRole,
        institution: welcomeInstitution,
      };
    } else if (activeTemplate === "custom") {
      customPayload = {
        title: customTitle,
        badgeText: customBadge,
        mainContentHtml: customBody,
        ctaText: customCtaText,
        ctaUrl: customCtaUrl,
        alertBox: customAlert ? { type: "info", title: "Penting:", message: customAlert } : undefined,
      };
    }

    try {
      const res = await fetch("/api/admin/email/send-test", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateType: activeTemplate,
          to: recipientEmail,
          recipientName,
          subject:
            activeTemplate === "announcement"
              ? `[STAS-RG Pengumuman] ${announcementTitle}`
              : activeTemplate === "proposal"
              ? `[STAS-RG] Update Status Proposal: ${proposalTitle} (#${proposalId})`
              : activeTemplate === "otp"
              ? `[STAS-RG] Kode Verifikasi OTP: ${otpCode}`
              : activeTemplate === "reset_password"
              ? `[STAS-RG] Permintaan Pemulihan Kata Sandi Akun`
              : activeTemplate === "welcome"
              ? `[STAS-RG] Akun Anda Telah Disetujui - Selamat Bergabung!`
              : `[STAS-RG Test] ${customTitle}`,
          customData: customPayload,
        }),
      });

      const data = await res.json();

      if (data.success) {
        setSendSuccessMessage(
          `Email berhasil dikirim ke Mailpit! Target: ${recipientEmail} (ID: ${data.messageId || "ok"})`
        );
        setDispatchLogs((prev) => [
          {
            id: String(Date.now()),
            templateType: activeTemplate.toUpperCase(),
            to: recipientEmail,
            subject: activeTemplate,
            time: new Date().toLocaleTimeString("id-ID"),
            messageId: data.messageId,
            success: true,
          },
          ...prev.slice(0, 7),
        ]);
      } else {
        setSendErrorMessage(data.error || "Gagal mengirim email ke Mailpit.");
        setDispatchLogs((prev) => [
          {
            id: String(Date.now()),
            templateType: activeTemplate.toUpperCase(),
            to: recipientEmail,
            subject: activeTemplate,
            time: new Date().toLocaleTimeString("id-ID"),
            success: false,
          },
          ...prev.slice(0, 7),
        ]);
      }
    } catch (err) {
      setSendErrorMessage((err as Error).message || "Terjadi kesalahan jaringan saat mengirim email.");
    } finally {
      setIsSending(false);
    }
  };

  const handleCopyHtml = () => {
    navigator.clipboard.writeText(generatedHtml);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* 1. TOP HEADER & MAILPIT STATUS BAR */}
      <div className="bg-[#0AB600] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg shadow-[#0AB600]/20">
        <div className="flex-1 min-w-0">
          <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
            {isId ? "Email Studio & Pengujian Mailpit" : "Email Studio & Mailpit Testing"}
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
            {isId ? "Pusat Pengujian & Generator Template Email STAS-RG" : "STAS-RG Email Template Testing & Generator"}
          </h2>
          <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
            {isId
              ? "Uji coba dan tinjau seluruh template email resmi laboratorium secara visual menggunakan server SMTP Mailpit lokal."
              : "Visually test and preview all official laboratory email templates using the local Mailpit SMTP server."}
          </p>
        </div>

        {/* Mailpit Live Status Badge & Link */}
        <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
          <div
            className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold ${
              smtpStatus?.connected
                ? "bg-white text-[#0AB600] shadow-sm"
                : "bg-black text-red-400 border border-red-500/30"
            }`}
          >
            <FontAwesomeIcon
              icon={smtpStatus?.connected ? faCircleCheck : faTriangleExclamation}
              className={smtpStatus?.connected ? "text-[#0AB600]" : "text-red-500"}
            />
            <span>
              SMTP {smtpStatus?.connected ? "Ready" : "Offline"} ({smtpStatus?.host || "localhost"}:{smtpStatus?.port || 1025})
            </span>
            <button
              onClick={fetchSmtpStatus}
              disabled={isLoadingStatus}
              className="ml-1 text-[#0AB600] hover:text-black dark:hover:text-black transition cursor-pointer"
              title={isId ? "Refresh status SMTP" : "Refresh SMTP status"}
            >
              <FontAwesomeIcon icon={faRotateRight} className={isLoadingStatus ? "animate-spin" : ""} />
            </button>
          </div>

          <a
            href="http://localhost:8025"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-black hover:bg-white hover:text-black text-white px-4 py-2.5 rounded-2xl text-xs font-extrabold transition shadow-sm cursor-pointer"
          >
            <FontAwesomeIcon icon={faServer} />
            <span>{isId ? "Buka Mailpit Web UI (8025)" : "Open Mailpit Web UI (8025)"}</span>
            <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="text-[10px] opacity-80" />
          </a>
        </div>
      </div>

      {/* Feedback Alert Banners */}
      {sendSuccessMessage && (
        <div className="p-4 bg-[#0AB600]/10 border border-[#0AB600]/20 rounded-2xl text-xs font-bold text-[#0AB600] flex items-center justify-between shadow-sm">
          <div className="flex items-center gap-2">
            <FontAwesomeIcon icon={faCheck} className="text-base text-[#0AB600]" />
            <span>{sendSuccessMessage}</span>
          </div>
          <a
            href="http://localhost:8025"
            target="_blank"
            rel="noopener noreferrer"
            className="underline font-black hover:opacity-80"
          >
            {isId ? "Lihat di Mailpit Inbox →" : "View in Mailpit Inbox →"}
          </a>
        </div>
      )}

      {sendErrorMessage && (
        <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 rounded-2xl text-xs font-bold flex items-center gap-2 shadow-sm">
          <FontAwesomeIcon icon={faTriangleExclamation} className="text-base" />
          <span>{sendErrorMessage}</span>
        </div>
      )}

      {/* 2. TEMPLATE SELECTOR TABS */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 no-scrollbar">
        {[
          { id: "announcement", label: isId ? "Pengumuman Resmi" : "Official Announcement", icon: faBullhorn },
          { id: "proposal", label: isId ? "Proposal Kerjasama" : "Partnership Proposal", icon: faHandshake },
          { id: "otp", label: isId ? "Verifikasi OTP" : "OTP Verification", icon: faShieldHalved },
          { id: "reset_password", label: isId ? "Reset Sandi" : "Password Reset", icon: faKey },
          { id: "welcome", label: isId ? "Persetujuan Akun" : "Account Approval", icon: faUserCheck },
          { id: "custom", label: isId ? "Custom Studio" : "Custom Studio", icon: faSliders },
        ].map((tpl) => (
          <button
            key={tpl.id}
            onClick={() => setActiveTemplate(tpl.id as any)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold transition flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer ${
              activeTemplate === tpl.id
                ? "bg-[#0AB600] text-white shadow-md shadow-[#0AB600]/25"
                : "bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:border-[#0AB600] hover:text-[#0AB600]"
            }`}
          >
            <FontAwesomeIcon icon={tpl.icon} className={activeTemplate === tpl.id ? "text-white" : "text-[#0AB600]"} />
            <span>{tpl.label}</span>
          </button>
        ))}
      </div>

      {/* 3. MAIN SPLIT SCREEN: CONTROL FORM (LEFT) vs LIVE PREVIEW (RIGHT) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* LEFT PANEL: CONFIGURATION FORM (5 COLS) */}
        <div className="lg:col-span-5 bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                <FontAwesomeIcon icon={faSliders} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Parameter Template" : "Template Parameters"}
                </h3>
                <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId ? "Konfigurasi data template email dinamis" : "Configure dynamic email template variables"}
                </p>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-[#0AB600]/10 text-[#0AB600] border border-[#0AB600]/20 uppercase">
              {activeTemplate}
            </span>
          </div>

          {/* Common Target Fields */}
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                {isId ? "Email Penerima (Target Mailpit)" : "Recipient Email (Mailpit Target)"} <span className="text-[#0AB600]">*</span>
              </label>
              <input
                type="email"
                value={recipientEmail}
                onChange={(e) => setRecipientEmail(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                placeholder="misal: tester@stas-rg.internal"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                {isId ? "Nama Penerima (Greeting Name)" : "Recipient Name (Greeting)"} <span className="text-[#0AB600]">*</span>
              </label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                placeholder={isId ? "Nama Lengkap" : "Full Name"}
              />
            </div>
          </div>

          {/* Dynamic Template Specific Inputs */}
          <div className="pt-4 border-t border-black/10 dark:border-white/10 space-y-4">
            {activeTemplate === "announcement" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Judul Pengumuman" : "Announcement Title"}
                  </label>
                  <input
                    type="text"
                    value={announcementTitle}
                    onChange={(e) => setAnnouncementTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Badge Tag / Kategori" : "Badge Tag / Category"}
                  </label>
                  <input
                    type="text"
                    value={announcementTag}
                    onChange={(e) => setAnnouncementTag(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <RichTextEditor
                    label={isId ? "Isi Ringkasan Berita" : "News Summary Content"}
                    value={announcementSummary}
                    onChange={setAnnouncementSummary}
                    placeholder={isId ? "Tulis ringkasan pengumuman resmi..." : "Write official announcement summary..."}
                    minHeight="120px"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                      {isId ? "Label Tombol CTA" : "CTA Button Label"}
                    </label>
                    <input
                      type="text"
                      value={announcementCtaText}
                      onChange={(e) => setAnnouncementCtaText(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                      {isId ? "URL Tombol CTA" : "CTA Button URL"}
                    </label>
                    <input
                      type="text"
                      value={announcementCtaUrl}
                      onChange={(e) => setAnnouncementCtaUrl(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                    />
                  </div>
                </div>
              </>
            )}

            {activeTemplate === "proposal" && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                      {isId ? "Nomor Registrasi" : "Registration Number"}
                    </label>
                    <input
                      type="text"
                      value={proposalId}
                      onChange={(e) => setProposalId(e.target.value)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] font-mono font-bold focus:outline-hidden focus:border-[#0AB600]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                      {isId ? "Status Keputusan" : "Decision Status"}
                    </label>
                    <select
                      value={proposalStatus}
                      onChange={(e) => setProposalStatus(e.target.value as any)}
                      className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] font-bold focus:outline-hidden focus:border-[#0AB600]"
                    >
                      <option value="APPROVED">{isId ? "APPROVED (Disetujui)" : "APPROVED (Approved)"}</option>
                      <option value="IN_REVIEW">{isId ? "IN REVIEW (Sedang Ditinjau)" : "IN REVIEW (Under Review)"}</option>
                      <option value="NEED_REVISION">{isId ? "NEED REVISION (Perlu Revisi)" : "NEED REVISION (Revision Needed)"}</option>
                      <option value="REJECTED">{isId ? "REJECTED (Ditolak)" : "REJECTED (Rejected)"}</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Instansi / Lembaga Pengusul" : "Proposing Institution / Organization"}
                  </label>
                  <input
                    type="text"
                    value={proposalPartner}
                    onChange={(e) => setProposalPartner(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Judul Kerjasama Riset" : "Research Collaboration Title"}
                  </label>
                  <input
                    type="text"
                    value={proposalTitle}
                    onChange={(e) => setProposalTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <RichTextEditor
                    label={isId ? "Catatan Tim Reviewer" : "Reviewer Team Notes"}
                    value={reviewerNote}
                    onChange={setReviewerNote}
                    placeholder={isId ? "Tulis catatan evaluasi atau instruksi perbaikan..." : "Write evaluation notes or revision instructions..."}
                    minHeight="100px"
                  />
                </div>
              </>
            )}

            {activeTemplate === "otp" && (
              <div>
                <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                  {isId ? "Kode OTP 6-Digit" : "6-Digit OTP Code"}
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-lg font-black text-[#0AB600] tracking-widest font-mono text-center focus:outline-hidden focus:border-[#0AB600]"
                  />
                  <button
                    onClick={() => setOtpCode(Math.floor(100000 + Math.random() * 900000).toString())}
                    className="px-4 py-2.5 bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold rounded-2xl transition cursor-pointer shrink-0"
                  >
                    {isId ? "Acak" : "Randomize"}
                  </button>
                </div>
              </div>
            )}

            {activeTemplate === "reset_password" && (
              <div>
                <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                  {isId ? "URL Token Pemulihan" : "Recovery Token URL"}
                </label>
                <input
                  type="text"
                  value={resetUrl}
                  onChange={(e) => setResetUrl(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                />
              </div>
            )}

            {activeTemplate === "welcome" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Peran / Jabatan Disetujui" : "Approved Role / Position"}
                  </label>
                  <input
                    type="text"
                    value={welcomeRole}
                    onChange={(e) => setWelcomeRole(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Afiliasi / Instansi" : "Affiliation / Institution"}
                  </label>
                  <input
                    type="text"
                    value={welcomeInstitution}
                    onChange={(e) => setWelcomeInstitution(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
              </>
            )}

            {activeTemplate === "custom" && (
              <>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    {isId ? "Judul Heading" : "Heading Title"}
                  </label>
                  <input
                    type="text"
                    value={customTitle}
                    onChange={(e) => setCustomTitle(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                    Badge Text
                  </label>
                  <input
                    type="text"
                    value={customBadge}
                    onChange={(e) => setCustomBadge(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <RichTextEditor
                    label={isId ? "Isi Pesan Resmi (Rich Text / Visual)" : "Official Message Content (Rich Text / Visual)"}
                    value={customBody}
                    onChange={setCustomBody}
                    placeholder={isId ? "Tulis format paragraf, poin, atau tebalkan teks..." : "Write paragraph formatting, bullet points, or bold text..."}
                    minHeight="140px"
                  />
                </div>
                <div>
                  <RichTextEditor
                    label={isId ? "Kotak Peringatan / Alert Note" : "Alert Note Box"}
                    value={customAlert}
                    onChange={setCustomAlert}
                    placeholder={isId ? "Pesan catatan penting / highlight..." : "Important notes / highlights message..."}
                    minHeight="80px"
                  />
                </div>
              </>
            )}
          </div>

          {/* Action Dispatch Buttons */}
          <div className="pt-4 border-t border-black/10 dark:border-white/10 flex flex-col gap-3">
            <button
              onClick={handleSendTestEmail}
              disabled={isSending}
              className="w-full px-6 py-3 bg-[#0AB600] hover:bg-[#166000] text-white rounded-2xl text-sm font-semibold transition-all shadow-md shadow-[#0AB600]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <FontAwesomeIcon icon={isSending ? faSpinner : faPaperPlane} className={isSending ? "animate-spin" : ""} />
              <span>{isSending ? (isId ? "Mengirim ke Mailpit..." : "Sending to Mailpit...") : (isId ? "Kirim Email Uji Coba ke Mailpit" : "Send Test Email to Mailpit")}</span>
            </button>

            <button
              onClick={handleCopyHtml}
              className="w-full px-6 py-2.5 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 border border-black/10 dark:border-white/10 text-[#000000] dark:text-[#FFFFFF] rounded-2xl text-sm font-semibold transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <FontAwesomeIcon icon={copied ? faCheck : faCopy} className={copied ? "text-[#0AB600]" : ""} />
              <span>{copied ? (isId ? "Kode HTML Disalin!" : "HTML Code Copied!") : (isId ? "Salin Kode HTML Template" : "Copy Template HTML Code")}</span>
            </button>
          </div>
        </div>

        {/* RIGHT PANEL: INTERACTIVE LIVE PREVIEW (7 COLS) */}
        <div className="lg:col-span-7 bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                <FontAwesomeIcon icon={faEye} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Pratinjau Email Interaktif" : "Live Email Preview"}
                </h3>
                <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId ? "Pratinjau visual template email secara real-time" : "Real-time visual rendering of the email template"}
                </p>
              </div>
            </div>

            {/* Viewport Toggles */}
            <div className="flex items-center bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-1 gap-1">
              <button
                onClick={() => setViewportMode("desktop")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  viewportMode === "desktop"
                    ? "bg-[#0AB600] text-white shadow-sm font-bold"
                    : "text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:text-[#0AB600]"
                }`}
              >
                <FontAwesomeIcon icon={faDesktop} />
                <span>Desktop</span>
              </button>
              <button
                onClick={() => setViewportMode("mobile")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  viewportMode === "mobile"
                    ? "bg-[#0AB600] text-white shadow-sm font-bold"
                    : "text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:text-[#0AB600]"
                }`}
              >
                <FontAwesomeIcon icon={faMobileScreen} />
                <span>Mobile</span>
              </button>
              <button
                onClick={() => setViewportMode("code")}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                  viewportMode === "code"
                    ? "bg-[#0AB600] text-white shadow-sm font-bold"
                    : "text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:text-[#0AB600]"
                }`}
              >
                <FontAwesomeIcon icon={faCode} />
                <span>HTML</span>
              </button>
            </div>
          </div>

          {/* Email Virtual Meta Info Box */}
          <div className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-4 text-xs space-y-1.5">
            <div className="flex gap-2">
              <span className="font-semibold text-[#000000]/60 dark:text-[#FFFFFF]/60 w-16 shrink-0">From:</span>
              <span className="text-[#000000] dark:text-[#FFFFFF] font-medium truncate">
                {smtpStatus?.from || "CoE STAS-RG <no-reply@stas.telkomuniversity.ac.id>"}
              </span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold text-[#000000]/60 dark:text-[#FFFFFF]/60 w-16 shrink-0">To:</span>
              <span className="text-[#000000] dark:text-[#FFFFFF] font-medium truncate">
                {recipientName} &lt;{recipientEmail}&gt;
              </span>
            </div>
            <div className="flex gap-2">
              <span className="font-semibold text-[#000000]/60 dark:text-[#FFFFFF]/60 w-16 shrink-0">Subject:</span>
              <span className="text-[#000000] dark:text-[#FFFFFF] font-bold">
                {activeTemplate === "announcement"
                  ? `[STAS-RG ${isId ? "Pengumuman" : "Announcement"}] ${announcementTitle}`
                  : activeTemplate === "proposal"
                  ? `[STAS-RG] ${isId ? "Update Status Proposal" : "Proposal Status Update"}: ${proposalTitle} (#${proposalId})`
                  : activeTemplate === "otp"
                  ? `[STAS-RG] ${isId ? "Kode Verifikasi OTP" : "OTP Verification Code"}: ${otpCode}`
                  : activeTemplate === "reset_password"
                  ? `[STAS-RG] ${isId ? "Permintaan Pemulihan Kata Sandi Akun" : "Account Password Recovery Request"}`
                  : activeTemplate === "welcome"
                  ? `[STAS-RG] ${isId ? "Akun Anda Telah Disetujui - Selamat Bergabung!" : "Your Account Has Been Approved - Welcome!"}`
                  : `[STAS-RG Test] ${customTitle}`}
              </span>
            </div>
          </div>

          {/* Render Screen Container */}
          <div className="bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-2xl p-4 flex justify-center items-start min-h-[580px] max-h-[740px] overflow-y-auto">
            {viewportMode === "code" ? (
              <pre className="w-full bg-[#000000] text-[#0AB600] p-5 rounded-2xl text-xs font-mono overflow-x-auto select-all max-h-[660px]">
                {generatedHtml}
              </pre>
            ) : (
              <div
                className={`transition-all duration-300 bg-white rounded-2xl shadow-xl overflow-hidden ${
                  viewportMode === "mobile" ? "w-[375px]" : "w-full max-w-[620px]"
                }`}
              >
                <iframe
                  title="Live Email Preview"
                  srcDoc={generatedHtml}
                  className="w-full h-[650px] border-0"
                  sandbox="allow-same-origin"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* 4. RECENT DISPATCH LOGS TABLE */}
      {dispatchLogs.length > 0 && (
        <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                <FontAwesomeIcon icon={faClock} className="w-4 h-4" />
              </div>
              <div>
                <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Riwayat Pengujian Sesi Ini" : "Current Session Dispatch Logs"}
                </h3>
                <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {isId ? "Log email terkirim ke server Mailpit lokal selama sesi aktif" : "Logs of emails dispatched to local Mailpit server during this active session"}
                </p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#0AB600]/10 text-[#0AB600] border border-[#0AB600]/20">
              {dispatchLogs.length} {isId ? "Pengiriman" : "Dispatched"}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="border-b border-black/10 dark:border-white/10 text-[#000000]/60 dark:text-[#FFFFFF]/60 font-semibold">
                  <th className="py-3 px-4">{isId ? "Waktu" : "Time"}</th>
                  <th className="py-3 px-4">{isId ? "Template" : "Template"}</th>
                  <th className="py-3 px-4">{isId ? "Tujuan" : "Destination"}</th>
                  <th className="py-3 px-4">{isId ? "Status" : "Status"}</th>
                  <th className="py-3 px-4 text-right">{isId ? "Aksi" : "Action"}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-black/5 dark:divide-white/5 text-[#000000] dark:text-[#FFFFFF]">
                {dispatchLogs.map((log) => (
                  <tr key={log.id} className="hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
                    <td className="py-3.5 px-4 font-mono text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">{log.time}</td>
                    <td className="py-3.5 px-4">
                      <span className="inline-block px-2.5 py-0.5 rounded-2xl text-[10px] font-bold bg-[#0AB600]/10 text-[#0AB600] border border-[#0AB600]/20">
                        {log.templateType}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-medium">{log.to}</td>
                    <td className="py-3.5 px-4">
                      {log.success ? (
                        <span className="text-[#0AB600] font-bold flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faCircleCheck} /> Sent to Mailpit
                        </span>
                      ) : (
                        <span className="text-red-500 font-bold flex items-center gap-1.5">
                          <FontAwesomeIcon icon={faTriangleExclamation} /> Failed
                        </span>
                      )}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <a
                        href="http://localhost:8025"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#0AB600] hover:underline font-bold text-xs"
                      >
                        {isId ? "Buka di Mailpit →" : "Open in Mailpit →"}
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
