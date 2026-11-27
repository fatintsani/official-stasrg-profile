export interface EmailBaseLayoutOptions {
  preheader?: string;
  badgeText?: string;
  badgeType?: "primary" | "secondary" | "dark" | "outline" | "warning";
  title: string;
  subtitle?: string;
  greeting?: string;
  mainContentHtml: string;
  ctaButton?: {
    text: string;
    url: string;
    color?: string;
  };
  secondaryButton?: {
    text: string;
    url: string;
  };
  highlightBox?: {
    title?: string;
    items: Array<{ label: string; value: string }>;
  };
  alertBox?: {
    type?: "info" | "warning" | "success" | "neutral";
    title?: string;
    message: string;
  };
  footerNote?: string;
  appUrl?: string;
}

export function renderEmailBaseLayout(options: EmailBaseLayoutOptions): string {
  const appUrl = options.appUrl || process.env.NEXT_PUBLIC_APP_URL || "https://stas-rg.telkomuniversity.ac.id";
  const year = new Date().getFullYear();

  // Clean, modern STAS RG Badge styling (no emotes, crisp typography)
  let badgeBg = "#0AB600";
  let badgeColor = "#FFFFFF";
  let badgeBorder = "#0AB600";

  if (options.badgeType === "dark") {
    badgeBg = "#000000";
    badgeColor = "#FFFFFF";
    badgeBorder = "#000000";
  } else if (options.badgeType === "outline") {
    badgeBg = "#FFFFFF";
    badgeColor = "#0AB600";
    badgeBorder = "#0AB600";
  } else if (options.badgeType === "secondary") {
    badgeBg = "#166000";
    badgeColor = "#FFFFFF";
    badgeBorder = "#166000";
  } else if (options.badgeType === "warning") {
    badgeBg = "#416442";
    badgeColor = "#FFFFFF";
    badgeBorder = "#416442";
  }

  // Alert Box Styling (STAS RG palette: #0AB600, #166000, #416442, #000000, #FFFFFF)
  let alertBg = "#FFFFFF";
  let alertBorder = "#0AB600";
  let alertColor = "#000000";
  let alertHeadingColor = "#166000";

  if (options.alertBox?.type === "warning") {
    alertBg = "#FFFFFF";
    alertBorder = "#416442";
    alertColor = "#000000";
    alertHeadingColor = "#416442";
  } else if (options.alertBox?.type === "info") {
    alertBg = "#FFFFFF";
    alertBorder = "#0AB600";
    alertColor = "#000000";
    alertHeadingColor = "#0AB600";
  } else if (options.alertBox?.type === "neutral") {
    alertBg = "#FFFFFF";
    alertBorder = "#000000";
    alertColor = "#000000";
    alertHeadingColor = "#000000";
  }

  return `
<!DOCTYPE html>
<html lang="id" xmlns="http://www.w3.org/1999/xhtml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="x-apple-disable-message-reformatting">
  <title>${options.title}</title>
  <!-- Google Font: Plus Jakarta Sans -->
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap" rel="stylesheet">
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800;900&display=swap');
    
    body {
      margin: 0;
      padding: 0;
      width: 100% !important;
      -webkit-text-size-adjust: 100%;
      -ms-text-size-adjust: 100%;
      background-color: #FFFFFF;
      font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      color: #000000;
    }
    table, td {
      border-collapse: collapse;
      mso-table-lspace: 0pt;
      mso-table-rspace: 0pt;
    }
    img {
      border: 0;
      height: auto;
      line-height: 100%;
      outline: none;
      text-decoration: none;
      -ms-interpolation-mode: bicubic;
    }
    .email-container {
      max-width: 620px;
      margin: 32px auto;
      background: #FFFFFF;
      border-radius: 24px;
      overflow: hidden;
      box-shadow: 0 10px 30px rgba(0, 0, 0, 0.06);
      border: 1px solid #416442;
    }
    /* Header with Pure Brand Primary Color #0AB600 */
    .header-bar {
      background-color: #0AB600;
      padding: 38px 28px 34px 28px;
      text-align: center;
      border-bottom: 3px solid #166000;
      position: relative;
    }
    .header-logo-badge {
      display: inline-block;
      background-color: #FFFFFF;
      color: #0AB600;
      padding: 5px 16px;
      border-radius: 20px;
      font-size: 11px;
      font-weight: 800;
      letter-spacing: 1.2px;
      text-transform: uppercase;
      margin-bottom: 12px;
    }
    .header-title {
      color: #FFFFFF;
      font-size: 22px;
      font-weight: 900;
      letter-spacing: 0.5px;
      margin: 0 0 6px 0;
      line-height: 1.25;
    }
    .header-subtitle {
      color: #FFFFFF;
      font-size: 12px;
      font-weight: 600;
      margin: 0;
      opacity: 0.95;
      letter-spacing: 0.3px;
    }
    .content-body {
      padding: 38px 32px;
      background-color: #FFFFFF;
    }
    .status-badge {
      display: inline-block;
      background-color: ${badgeBg};
      color: ${badgeColor};
      border: 1px solid ${badgeBorder};
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      padding: 6px 16px;
      border-radius: 20px;
      margin-bottom: 20px;
    }
    .main-heading {
      font-size: 22px;
      font-weight: 900;
      color: #000000;
      margin: 0 0 10px 0;
      line-height: 1.35;
    }
    .sub-heading {
      font-size: 13px;
      color: #416442;
      font-weight: 600;
      margin: 0 0 24px 0;
      line-height: 1.5;
    }
    .greeting-text {
      font-size: 16px;
      font-weight: 800;
      color: #000000;
      margin: 0 0 14px 0;
    }
    .prose-text {
      font-size: 14px;
      line-height: 1.7;
      color: #000000;
      margin: 0 0 22px 0;
    }
    .highlight-card {
      background-color: #FFFFFF;
      border: 1.5px solid #416442;
      border-radius: 16px;
      padding: 22px 24px;
      margin: 24px 0;
    }
    .highlight-card-title {
      font-size: 12px;
      font-weight: 900;
      text-transform: uppercase;
      letter-spacing: 0.8px;
      color: #166000;
      margin: 0 0 14px 0;
      border-bottom: 1px solid #416442;
      padding-bottom: 8px;
    }
    .highlight-label {
      font-size: 11px;
      font-weight: 800;
      color: #416442;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .highlight-value {
      font-size: 14px;
      font-weight: 700;
      color: #000000;
      margin-top: 2px;
    }
    .alert-card {
      background-color: ${alertBg};
      border: 1px solid #416442;
      border-left: 5px solid ${alertBorder};
      border-radius: 12px;
      padding: 16px 20px;
      margin: 26px 0;
      font-size: 13px;
      color: ${alertColor};
      line-height: 1.6;
    }
    .alert-card-title {
      font-weight: 900;
      margin-bottom: 4px;
      font-size: 13px;
      color: ${alertHeadingColor};
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .btn-cta-primary {
      display: inline-block;
      background-color: ${options.ctaButton?.color || "#0AB600"};
      color: #FFFFFF !important;
      font-weight: 800;
      font-size: 13px;
      letter-spacing: 0.4px;
      text-decoration: none;
      padding: 14px 28px;
      border-radius: 14px;
      margin: 8px 6px;
      text-align: center;
    }
    .btn-cta-secondary {
      display: inline-block;
      background-color: #000000;
      color: #FFFFFF !important;
      font-weight: 800;
      font-size: 13px;
      text-decoration: none;
      padding: 14px 26px;
      border-radius: 14px;
      margin: 8px 6px;
      text-align: center;
    }
    /* Footer styled in Brand Primary & Dark */
    .footer-section {
      background-color: #000000;
      padding: 36px 28px;
      text-align: center;
      border-top: 3px solid #0AB600;
      color: #FFFFFF;
    }
    .footer-brand {
      color: #FFFFFF;
      font-size: 15px;
      font-weight: 900;
      margin-bottom: 4px;
      letter-spacing: 0.4px;
    }
    .footer-sub {
      color: #0AB600;
      font-size: 11px;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1px;
      margin-bottom: 16px;
    }
    .footer-divider {
      height: 1px;
      background-color: #416442;
      width: 80px;
      margin: 16px auto;
    }
    .footer-text {
      font-size: 11px;
      line-height: 1.7;
      color: #FFFFFF;
      opacity: 0.85;
      max-width: 480px;
      margin: 0 auto;
    }
    .footer-links {
      margin-top: 18px;
    }
    .footer-link-item {
      display: inline-block;
      color: #0AB600;
      text-decoration: none;
      font-size: 11px;
      font-weight: 800;
      margin: 0 8px;
    }
    @media only screen and (max-width: 600px) {
      .email-container {
        margin: 0 !important;
        border-radius: 0 !important;
        width: 100% !important;
      }
      .content-body {
        padding: 26px 18px !important;
      }
      .header-bar {
        padding: 28px 18px !important;
      }
      .header-title {
        font-size: 19px !important;
      }
      .main-heading {
        font-size: 19px !important;
      }
      .btn-cta-primary, .btn-cta-secondary {
        display: block !important;
        margin: 8px 0 !important;
        width: 100% !important;
        box-sizing: border-box !important;
      }
    }
  </style>
</head>
<body>
  ${
    options.preheader
      ? `<div style="display:none;font-size:1px;color:#333333;line-height:1px;max-height:0px;max-width:0px;opacity:0;overflow:hidden;">
          ${options.preheader}
        </div>`
      : ""
  }

  <div class="email-container">
    <!-- Header with pure brand primary color #0AB600 -->
    <div class="header-bar">
      <div class="header-logo-badge">CoE STAS-RG • TELKOM UNIVERSITY</div>
      <h1 class="header-title">Center of Excellence STAS-RG</h1>
      <p class="header-subtitle">Satellite Transmission & Advanced Signal Processing Research Group</p>
    </div>

    <!-- Main Content Area -->
    <div class="content-body">
      ${
        options.badgeText
          ? `<div class="status-badge">${options.badgeText}</div>`
          : ""
      }

      ${options.title ? `<h2 class="main-heading">${options.title}</h2>` : ""}
      ${options.subtitle ? `<p class="sub-heading">${options.subtitle}</p>` : ""}

      ${options.greeting ? `<div class="greeting-text">${options.greeting}</div>` : ""}

      <!-- Custom Body HTML Content -->
      <div class="prose-text">
        ${options.mainContentHtml}
      </div>

      <!-- Highlights / Key-Value Info Card -->
      ${
        options.highlightBox && options.highlightBox.items?.length > 0
          ? `
          <div class="highlight-card">
            ${
              options.highlightBox.title
                ? `<div class="highlight-card-title">${options.highlightBox.title}</div>`
                : ""
            }
            <table width="100%" cellpadding="0" cellspacing="0" border="0">
              ${options.highlightBox.items
                .map(
                  (item) => `
                <tr>
                  <td style="padding: 6px 0;" valign="top">
                    <div class="highlight-label">${item.label}</div>
                    <div class="highlight-value">${item.value}</div>
                  </td>
                </tr>
              `
                )
                .join("")}
            </table>
          </div>
          `
          : ""
      }

      <!-- Alert Box -->
      ${
        options.alertBox
          ? `
          <div class="alert-card">
            ${
              options.alertBox.title
                ? `<div class="alert-card-title">${options.alertBox.title}</div>`
                : ""
            }
            <div>${options.alertBox.message}</div>
          </div>
          `
          : ""
      }

      <!-- Action Buttons -->
      ${
        options.ctaButton || options.secondaryButton
          ? `
          <div style="text-align: center; margin: 30px 0 10px 0;">
            ${
              options.ctaButton
                ? `<a href="${options.ctaButton.url}" class="btn-cta-primary" target="_blank">${options.ctaButton.text}</a>`
                : ""
            }
            ${
              options.secondaryButton
                ? `<a href="${options.secondaryButton.url}" class="btn-cta-secondary" target="_blank">${options.secondaryButton.text}</a>`
                : ""
            }
          </div>
          `
          : ""
      }

      ${
        options.footerNote
          ? `<div style="margin-top: 24px; font-size: 12px; color: #416442; line-height: 1.5; text-align: center; font-weight: 600;">${options.footerNote}</div>`
          : ""
      }
    </div>

    <!-- Footer in Official STAS RG Styling -->
    <div class="footer-section">
      <div class="footer-brand">Pusat Unggulan STAS-RG</div>
      <div class="footer-sub">Fakultas Ilmu Terapan • Universitas Telkom</div>
      <div class="footer-divider"></div>
      <p class="footer-text">
        Pusat Unggulan STAS-RG<br>
        Fakultas Ilmu Terapan, Universitas Telkom<br>
        Jl. Telekomunikasi No. 1, Terusan Buahbatu<br>
        Bandung, Jawa Barat 40257, Indonesia<br>
        Email: <a href="mailto:stas@telkomuniversity.ac.id" style="color: #0AB600; text-decoration: none; font-weight: 700;">stas@telkomuniversity.ac.id</a>
      </p>

      <div class="footer-links">
        <a href="${appUrl}" class="footer-link-item" target="_blank">Beranda Portal</a> •
        <a href="${appUrl}/programs" class="footer-link-item" target="_blank">Program & Inisiatif</a> •
        <a href="${appUrl}/research" class="footer-link-item" target="_blank">Proyek Riset</a> •
        <a href="${appUrl}/contact" class="footer-link-item" target="_blank">Hubungi Kami</a>
      </div>

      <div class="footer-divider"></div>
      <div style="font-size: 10px; color: #FFFFFF; opacity: 0.7; margin-top: 10px;">
        &copy; ${year} Pusat Unggulan STAS-RG Telkom University. Seluruh hak cipta dilindungi undang-undang.<br>
        Pesan ini dikirim secara otomatis oleh Automated Notification Engine laboratorium.
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}

// ----------------------------------------------------
// PRESET TEMPLATE GENERATORS
// ----------------------------------------------------

export interface OfficialAnnouncementData {
  recipientName: string;
  announcementTitle: string;
  categoryTag?: string;
  publishedDate?: string;
  summaryText: string;
  highlights?: Array<{ label: string; value: string }>;
  ctaText?: string;
  ctaUrl?: string;
}

export function generateAnnouncementTemplate(data: OfficialAnnouncementData, appUrl?: string): string {
  const contentHtml = `
    <p>Salam hangat Sivitas Akademika & Rekan Peneliti,</p>
    ${data.summaryText.trim().startsWith("<") ? data.summaryText : `<p>${data.summaryText}</p>`}
  `;

  return renderEmailBaseLayout({
    appUrl,
    preheader: `Pengumuman Resmi STAS-RG: ${data.announcementTitle}`,
    badgeText: data.categoryTag || "PENGUMUMAN RESMI LABORATORIUM",
    badgeType: "primary",
    title: data.announcementTitle,
    subtitle: `Dipublikasikan pada: ${data.publishedDate || new Date().toLocaleDateString("id-ID", { dateStyle: "long" })}`,
    greeting: `Yth. Rekan Peneliti / Mahasiswa (${data.recipientName}),`,
    mainContentHtml: contentHtml,
    highlightBox: data.highlights && data.highlights.length > 0 ? {
      title: "Rincian & Poin Penting",
      items: data.highlights,
    } : undefined,
    ctaButton: {
      text: data.ctaText || "Baca Selengkapnya di Portal",
      url: data.ctaUrl || `${appUrl || "https://stas-rg.telkomuniversity.ac.id"}/news`,
    },
    alertBox: {
      type: "info",
      title: "Informasi Penting:",
      message: "Seluruh jadwal dan agenda resmi dapat diakses dan disinkronkan secara langsung melalui portal resmi STAS-RG.",
    },
  });
}

export interface ProposalUpdateData {
  recipientName: string;
  proposalId: string;
  institution: string;
  projectTitle: string;
  proposalType: "Riset Kolaborasi" | "Magang Industri" | "Kunjungan Lab" | "Studi Independen";
  status: "APPROVED" | "REJECTED" | "IN_REVIEW" | "NEED_REVISION";
  reviewerNote?: string;
  scheduledDate?: string;
  contactPerson?: string;
  appUrl?: string;
}

export function generateProposalUpdateTemplate(data: ProposalUpdateData): string {
  let badgeText = "STATUS PENGAJUAN KERJASAMA";
  let badgeType: "primary" | "secondary" | "dark" | "outline" | "warning" = "primary";
  let statusText = "SEDANG DITINJAU (UNDER REVIEW)";
  let statusColor = "#166000";

  if (data.status === "APPROVED") {
    badgeText = "PENGAJUAN DISETUJUI (APPROVED)";
    badgeType = "primary";
    statusText = "DISETUJUI (ACCEPTED)";
    statusColor = "#0AB600";
  } else if (data.status === "REJECTED") {
    badgeText = "STATUS: DITOLAK / TIDAK DAPAT DIPROSES";
    badgeType = "dark";
    statusText = "DITOLAK / TIDAK DAPAT DIPROSES";
    statusColor = "#000000";
  } else if (data.status === "NEED_REVISION") {
    badgeText = "STATUS: PERLU REVISI BERKAS DOKUMEN";
    badgeType = "warning";
    statusText = "REVISI DIPERLUKAN (ACTION REQUIRED)";
    statusColor = "#416442";
  }

  const contentHtml = `
    <p>Terima kasih atas minat dan kepercayaan Anda untuk bermitra dengan <strong>Center of Excellence STAS-RG Telkom University</strong>.</p>
    <p>Berdasarkan hasil peninjauan dan evaluasi komite riset laboratorium terhadap proposal yang telah Anda ajukan, kami menyampaikan pembaruan status terkini sebagai berikut:</p>
  `;

  const highlights = [
    { label: "Nomor Registrasi Proposal", value: `<strong style="color: #0AB600; font-family: monospace;">#${data.proposalId}</strong>` },
    { label: "Jenis Kerjasama / Program", value: data.proposalType },
    { label: "Judul Kerjasama", value: data.projectTitle },
    { label: "Instansi / Lembaga Asal", value: data.institution },
    { label: "Status Evaluasi", value: `<span style="display:inline-block; font-weight:900; color:${statusColor};">${statusText}</span>` },
  ];

  if (data.scheduledDate) {
    highlights.push({ label: "Estimasi Waktu Pelaksanaan", value: data.scheduledDate });
  }

  return renderEmailBaseLayout({
    appUrl: data.appUrl,
    preheader: `Update Status Pengajuan: ${data.projectTitle} [${statusText}]`,
    badgeText,
    badgeType,
    title: `Pemberitahuan Status Usulan Kerjasama`,
    subtitle: `No. Berkas: #${data.proposalId} • ${data.institution}`,
    greeting: `Yth. ${data.recipientName},`,
    mainContentHtml: contentHtml,
    highlightBox: {
      title: "Rangkuman Berkas Pengajuan",
      items: highlights,
    },
    alertBox: {
      type: "info",
      title: data.status === "APPROVED" ? "Catatan Penerimaan & Langkah Selanjutnya:" : "Catatan Tim Reviewer:",
      message: data.reviewerNote || (data.status === "APPROVED" 
        ? "Selamat, usulan Anda telah disetujui. Tim operasional lab akan segera menghubungi Anda untuk penandatanganan berkas kesepakatan kerjasama."
        : "Silakan periksa detail perbaikan atau hubungi koordinator kemitraan kami melalui portal resmi."),
    },
    ctaButton: {
      text: "Lihat Detail Proposal di Dashboard",
      url: `${data.appUrl || "https://stas-rg.telkomuniversity.ac.id"}/collaborate?id=${data.proposalId}`,
    },
    secondaryButton: {
      text: "Hubungi Koordinator Lab",
      url: `${data.appUrl || "https://stas-rg.telkomuniversity.ac.id"}/contact`,
    },
  });
}

export interface WelcomeApprovalData {
  recipientName: string;
  email: string;
  roleTitle: string;
  institution: string;
  loginUrl?: string;
  appUrl?: string;
}

export function generateWelcomeApprovalTemplate(data: WelcomeApprovalData): string {
  const contentHtml = `
    <p>Akun Anda untuk portal resmi <strong>Center of Excellence STAS-RG Telkom University</strong> telah berhasil ditinjau dan <strong>disetujui oleh Administrator Laboratorium</strong>.</p>
    <p>Sekarang Anda telah memiliki akses penuh ke sistem fasilitas riset, repositori publikasi ilmiah, dan agenda kegiatan terintegrasi.</p>
  `;

  return renderEmailBaseLayout({
    appUrl: data.appUrl,
    preheader: `Akun Anda di CoE STAS-RG Telkom University telah disetujui`,
    badgeText: "AKUN RESMI DISETUJUI",
    badgeType: "primary",
    title: "Selamat Bergabung di Portal STAS-RG",
    subtitle: "Akses akun Anda kini telah aktif sepenuhnya",
    greeting: `Halo, ${data.recipientName}!`,
    mainContentHtml: contentHtml,
    highlightBox: {
      title: "Detail Kredensial Akun",
      items: [
        { label: "Nama Lengkap", value: data.recipientName },
        { label: "Email Terdaftar", value: data.email },
        { label: "Hak Akses / Peran", value: `<strong style="color: #0AB600;">${data.roleTitle}</strong>` },
        { label: "Afiliasi / Instansi", value: data.institution },
      ],
    },
    alertBox: {
      type: "info",
      title: "Panduan Keamanan:",
      message: "Untuk kenyamanan dan perlindungan akun, Anda dapat mengaktifkan Passkey / Sensor Biometrik pada menu profil akun setelah berhasil login.",
    },
    ctaButton: {
      text: "Masuk ke Dashboard Sekarang",
      url: data.loginUrl || `${data.appUrl || "https://stas-rg.telkomuniversity.ac.id"}/login`,
    },
  });
}
