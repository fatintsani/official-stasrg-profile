import { NextResponse } from "next/server";
import { verifyJwt } from "@/lib/auth";
import {
  sendCustomEmail,
  sendOtpEmail,
  sendResetPasswordEmail,
  sendAnnouncementEmail,
  sendProposalUpdateEmail,
  sendWelcomeApprovalEmail,
} from "@/lib/email";
import {
  renderEmailBaseLayout,
  generateAnnouncementTemplate,
  generateProposalUpdateTemplate,
  generateWelcomeApprovalTemplate,
} from "@/lib/email-templates";

export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    let token = authHeader ? authHeader.replace("Bearer ", "") : null;

    if (!token) {
      const cookieHeader = req.headers.get("cookie");
      const match = cookieHeader?.match(/stas_session=([^;]+)/);
      token = match ? match[1] : null;
    }

    if (!token) {
      return NextResponse.json({ success: false, error: "Unauthorized" }, { status: 401 });
    }

    const payload = verifyJwt(token);
    if (!payload || (!payload.isAdmin && !payload.isDeveloper)) {
      return NextResponse.json(
        { success: false, error: "Akses ditolak: Hanya Admin atau Developer yang dapat menguji email." },
        { status: 403 }
      );
    }

    const body = await req.json();
    const {
      templateType,
      to = "tester@stas-rg.internal",
      subject,
      recipientName = "Fatin Pengembang STAS",
      customData,
    } = body;

    let sendResult: { success: boolean; messageId?: string; error?: string };
    let generatedHtml = "";

    const appUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    switch (templateType) {
      case "otp": {
        const otpCode = customData?.otpCode || Math.floor(100000 + Math.random() * 900000).toString();
        sendResult = await sendOtpEmail({
          to,
          name: recipientName,
          otpCode,
        });
        break;
      }

      case "reset_password": {
        const resetUrl = customData?.resetUrl || `${appUrl}/reset-password?token=sample-reset-token-xyz-123`;
        sendResult = await sendResetPasswordEmail({
          to,
          name: recipientName,
          resetUrl,
        });
        break;
      }

      case "announcement": {
        const announcementTitle = customData?.announcementTitle || "Panggilan Terbuka: Rekrutmen Peneliti Muda & Asisten Riset 2026/2027";
        const summaryText =
          customData?.summaryText ||
          "Center of Excellence STAS-RG membuka kesempatan emas bagi mahasiswa dan lulusan baru berbakat untuk bergabung dalam proyek riset satelit berstandar industri internasional.";
        const categoryTag = customData?.categoryTag || "PENGUMUMAN RESMI LABORATORIUM";
        const highlights = customData?.highlights || [
          { label: "Posisi Terbuka", value: "Research Assistant (AI / RF / Embedded System)" },
          { label: "Batas Pendaftaran", value: "31 Oktober 2026" },
          { label: "Fasilitas", value: "Akses Lab 24/7, Honor Riset, Publikasi Scopus & IEEE" },
        ];

        sendResult = await sendAnnouncementEmail(
          to,
          {
            recipientName,
            announcementTitle,
            categoryTag,
            summaryText,
            highlights,
            ctaText: customData?.ctaText || "Daftar & Lihat Ketentuan",
            ctaUrl: customData?.ctaUrl || `${appUrl}/programs`,
          },
          appUrl
        );
        break;
      }

      case "proposal": {
        const proposalId = customData?.proposalId || `PROP-${Math.floor(1000 + Math.random() * 9000)}`;
        const institution = customData?.institution || "PT. Telkom Satelit Indonesia";
        const projectTitle = customData?.projectTitle || "Pengembangan Antena Phased Array Satelit LEO";
        const proposalType = customData?.proposalType || "Riset Kolaborasi";
        const status = customData?.status || "APPROVED";
        const reviewerNote =
          customData?.reviewerNote ||
          "Proposal sangat komprehensif dan memiliki keselarasan roadmap riset dengan STAS-RG. Silakan berkoordinasi dengan sekretariat lab untuk penandatanganan PKS.";

        sendResult = await sendProposalUpdateEmail(to, {
          recipientName,
          proposalId,
          institution,
          projectTitle,
          proposalType,
          status,
          reviewerNote,
          scheduledDate: customData?.scheduledDate || "November 2026 - April 2027",
          appUrl,
        });
        break;
      }

      case "welcome": {
        const roleTitle = customData?.roleTitle || "Peneliti / Anggota Aktif Lab";
        const institution = customData?.institution || "Fakultas Teknik Elektro, Telkom University";

        sendResult = await sendWelcomeApprovalEmail(to, {
          recipientName,
          email: to,
          roleTitle,
          institution,
          loginUrl: `${appUrl}/login`,
          appUrl,
        });
        break;
      }

      case "custom":
      default: {
        const customSubject = subject || `[STAS-RG Lab Test] ${customData?.title || "Uji Coba Pengiriman Email Mailpit"}`;
        const mainContentHtml =
          customData?.mainContentHtml ||
          `<p>Ini adalah pesan uji coba resmi yang dikirim langsung dari <strong>Admin Dashboard CoE STAS-RG</strong> melalui protokol SMTP Mailpit lokal.</p>
           <p>Semua layout, tipografi <em>Plus Jakarta Sans</em>, tombol CTA, dan palet warna disesuaikan dengan pedoman brand resmi laboratorium.</p>`;

        const renderedHtml = renderEmailBaseLayout({
          appUrl,
          preheader: customData?.preheader || "Pesan uji coba email resmi STAS-RG Telkom University",
          badgeText: customData?.badgeText || "UJI COBA EMAIL LABORATORIUM",
          badgeType: "primary",
          title: customData?.title || "Uji Coba Sistem Notifikasi Mailpit",
          subtitle: customData?.subtitle || `Waktu Uji: ${new Date().toLocaleString("id-ID")}`,
          greeting: `Halo, ${recipientName}!`,
          mainContentHtml,
          highlightBox: customData?.highlightBox || {
            title: "Parameter Pengujian",
            items: [
              { label: "Protokol Pengiriman", value: "SMTP Mailpit (Port 1025)" },
              { label: "Target Penerima", value: to },
              { label: "Status Enkripsi", value: "TLS Handshake Ready" },
            ],
          },
          alertBox: customData?.alertBox || {
            type: "info",
            title: "Pemeriksaan Sistem Berhasil:",
            message: "Konfigurasi Mailpit Anda bekerja dengan sempurna dan siap digunakan untuk skenario produksi.",
          },
          ctaButton: {
            text: customData?.ctaText || "Buka Portal STAS-RG",
            url: customData?.ctaUrl || appUrl,
          },
        });

        generatedHtml = renderedHtml;
        sendResult = await sendCustomEmail({
          to,
          subject: customSubject,
          html: renderedHtml,
        });
        break;
      }
    }

    if (!sendResult.success) {
      return NextResponse.json(
        {
          success: false,
          error: sendResult.error || "Gagal mengirim email ke Mailpit.",
          mailpitWebUrl: "http://localhost:8025",
        },
        { status: 500 }
      );
    }

    return NextResponse.json({
      success: true,
      message: `Email berhasil dikirim ke ${to} melalui Mailpit!`,
      messageId: sendResult.messageId,
      templateType,
      mailpitWebUrl: "http://localhost:8025",
    });
  } catch (error) {
    console.error("Send test email error:", error);
    return NextResponse.json(
      { success: false, error: (error as Error).message },
      { status: 500 }
    );
  }
}
