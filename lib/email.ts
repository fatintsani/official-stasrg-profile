import nodemailer from "nodemailer";
import {
  renderEmailBaseLayout,
  generateAnnouncementTemplate,
  generateProposalUpdateTemplate,
  generateWelcomeApprovalTemplate,
  OfficialAnnouncementData,
  ProposalUpdateData,
  WelcomeApprovalData,
} from "./email-templates";

const smtpHost = process.env.SMTP_HOST || "localhost";
const smtpPort = parseInt(process.env.SMTP_PORT || "1025", 10);
const smtpUser = process.env.SMTP_USER || "";
const smtpPass = process.env.SMTP_PASS || "";
const smtpFrom =
  process.env.SMTP_FROM ||
  "Pusat Unggulan STAS-RG Telkom University <no-reply@stas.telkomuniversity.ac.id>";

export const transporter = nodemailer.createTransport({
  host: smtpHost,
  port: smtpPort,
  secure: false, // true for 465, false for other ports (Mailpit uses 1025)
  auth: smtpUser ? { user: smtpUser, pass: smtpPass } : undefined,
  tls: {
    rejectUnauthorized: false,
  },
});

export async function verifySmtpConnection() {
  try {
    await transporter.verify();
    return {
      connected: true,
      host: smtpHost,
      port: smtpPort,
      from: smtpFrom,
    };
  } catch (error) {
    return {
      connected: false,
      host: smtpHost,
      port: smtpPort,
      from: smtpFrom,
      error: (error as Error).message,
    };
  }
}

// -----------------------------------------------------------------
// GENERIC / TEST EMAIL SENDER
// -----------------------------------------------------------------
export interface SendCustomEmailParams {
  to: string;
  subject: string;
  html: string;
  attachments?: Array<{
    filename: string;
    content: string | Buffer;
    contentType?: string;
  }>;
}

export async function sendCustomEmail({ to, subject, html, attachments }: SendCustomEmailParams) {
  try {
    const info = await transporter.sendMail({
      from: smtpFrom,
      to,
      subject,
      html,
      attachments,
    });
    console.log(`[MAILPIT] Email sent to ${to}. Subject: "${subject}". MessageId: ${info.messageId}`);
    return { success: true, messageId: info.messageId };
  } catch (error) {
    console.warn(`[MAILPIT] Could not send email to ${to}:`, error);
    return { success: false, error: (error as Error).message };
  }
}

// -----------------------------------------------------------------
// OTP VERIFICATION EMAIL
// -----------------------------------------------------------------
export interface SendOtpEmailParams {
  to: string;
  name: string;
  otpCode: string;
}

export async function sendOtpEmail({ to, name, otpCode }: SendOtpEmailParams) {
  const subject = `[STAS-RG] Kode Verifikasi OTP: ${otpCode}`;

  const htmlContent = renderEmailBaseLayout({
    preheader: `Kode verifikasi OTP akun CoE STAS-RG: ${otpCode}`,
    badgeText: "KEAMANAN & AUTENTIKASI AKUN",
    badgeType: "primary",
    title: "Verifikasi Kode OTP Akun",
    subtitle: "Gunakan kode ini untuk mengonfirmasi identitas atau pendaftaran akun Anda",
    greeting: `Halo, ${name}!`,
    mainContentHtml: `
      <p>Terima kasih telah menggunakan portal resmi <strong>Center of Excellence STAS-RG Telkom University</strong>.</p>
      <p>Untuk memverifikasi tindakan autentikasi akun Anda, silakan masukkan kode OTP resmi 6-digit berikut ini:</p>
      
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
      message: "Jangan pernah memberitahukan kode verifikasi ini kepada siapapun. Tim STAS-RG tidak akan pernah meminta kode rahasia ini.",
    },
    footerNote: "Jika Anda tidak melakukan permintaan verifikasi ini, silakan abaikan email ini atau hubungi tim administrasi lab.",
  });

  return sendCustomEmail({ to, subject, html: htmlContent });
}

// -----------------------------------------------------------------
// RESET PASSWORD EMAIL
// -----------------------------------------------------------------
export interface SendResetPasswordEmailParams {
  to: string;
  name: string;
  resetUrl: string;
}

export async function sendResetPasswordEmail({
  to,
  name,
  resetUrl,
}: SendResetPasswordEmailParams) {
  const subject = `[STAS-RG] Permintaan Pemulihan Kata Sandi Akun`;

  const htmlContent = renderEmailBaseLayout({
    preheader: "Instruksi pengaturan ulang kata sandi akun CoE STAS-RG Telkom University",
    badgeText: "PEMULIHAN KATA SANDI",
    badgeType: "primary",
    title: "Atur Ulang Kata Sandi Akun",
    subtitle: "Permintaan pemulihan akses akun portal STAS-RG",
    greeting: `Halo, ${name}!`,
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

  return sendCustomEmail({ to, subject, html: htmlContent });
}

// -----------------------------------------------------------------
// EXPORT HELPER FUNCTIONS FOR ANNOUNCEMENT, PROPOSAL & WELCOME
// -----------------------------------------------------------------
export async function sendAnnouncementEmail(to: string, data: OfficialAnnouncementData, appUrl?: string) {
  const subject = `[STAS-RG Pengumuman] ${data.announcementTitle}`;
  const html = generateAnnouncementTemplate(data, appUrl);
  return sendCustomEmail({ to, subject, html });
}

export async function sendProposalUpdateEmail(to: string, data: ProposalUpdateData) {
  const subject = `[STAS-RG] Update Status Proposal: ${data.projectTitle} (#${data.proposalId})`;
  const html = generateProposalUpdateTemplate(data);
  return sendCustomEmail({ to, subject, html });
}

export async function sendWelcomeApprovalEmail(to: string, data: WelcomeApprovalData) {
  const subject = `[STAS-RG] Akun Anda Telah Disetujui - Selamat Bergabung!`;
  const html = generateWelcomeApprovalTemplate(data);
  return sendCustomEmail({ to, subject, html });
}
