import { PDFDocument, rgb, StandardFonts } from "pdf-lib";
import QRCode from "qrcode";
import fs from "fs";
import path from "path";

export interface CertificateData {
  ticketCode: string;
  fullName: string;
  institution: string;
  studyProgram?: string | null;
  occupation?: string | null;
  eventTitle: string;
  eventCategory: string;
  eventDate: Date | string;
  timeString?: string | null;
  location: string;
  isOnline?: boolean;
  status: string;
  registeredAt?: Date | string;
}

/**
 * Format a Date object to Indonesian date format
 */
function formatDateIndo(dateInput: Date | string): string {
  const d = typeof dateInput === "string" ? new Date(dateInput) : dateInput;
  if (isNaN(d.getTime())) return "Tanggal Tidak Valid";
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

/**
 * Wrap text to fit max width
 */
function wrapText(text: string, maxCharsPerLine = 65): string[] {
  if (text.length <= maxCharsPerLine) return [text];
  const words = text.split(" ");
  const lines: string[] = [];
  let currentLine = "";

  for (const word of words) {
    if ((currentLine + " " + word).trim().length > maxCharsPerLine) {
      lines.push(currentLine.trim());
      currentLine = word;
    } else {
      currentLine += (currentLine ? " " : "") + word;
    }
  }
  if (currentLine) lines.push(currentLine.trim());
  return lines;
}

/**
 * Generate a single or multi-page PDF E-Certificate
 */
export async function generateCertificatePdf(
  dataList: CertificateData[],
  baseUrl = "https://stas-rg.telkomuniversity.ac.id"
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();

  // Load standard fonts
  const fontHelvetica = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontHelveticaBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontHelveticaOblique = await pdfDoc.embedFont(StandardFonts.HelveticaOblique);
  const fontTimesRomanBold = await pdfDoc.embedFont(StandardFonts.TimesRomanBold);
  const fontTimesRomanItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  // Attempt to load logo if available
  let logoImage: any = null;
  try {
    const logoPath = path.join(process.cwd(), "public", "assets", "images", "stas.png");
    if (fs.existsSync(logoPath)) {
      const logoBytes = fs.readFileSync(logoPath);
      logoImage = await pdfDoc.embedPng(logoBytes);
    }
  } catch (err) {
    console.warn("Logo stas.png not loaded for certificate:", err);
  }

  // Attempt to load Telkom University logo
  let teluImage: any = null;
  try {
    const teluPath = path.join(process.cwd(), "public", "assets", "images", "telu.png");
    if (fs.existsSync(teluPath)) {
      const teluBytes = fs.readFileSync(teluPath);
      teluImage = await pdfDoc.embedPng(teluBytes);
    }
  } catch (err) {
    console.warn("Logo telu.png not loaded for certificate:", err);
  }

  // A4 Landscape dimensions: 841.89 x 595.28 points
  const pageWidth = 841.89;
  const pageHeight = 595.28;

  for (const data of dataList) {
    const page = pdfDoc.addPage([pageWidth, pageHeight]);

    // Background base
    page.drawRectangle({
      x: 0,
      y: 0,
      width: pageWidth,
      height: pageHeight,
      color: rgb(0.99, 1.0, 0.99), // Very subtle emerald tint
    });

    // Outer Border (Emerald Dark)
    const margin = 20;
    page.drawRectangle({
      x: margin,
      y: margin,
      width: pageWidth - margin * 2,
      height: pageHeight - margin * 2,
      borderColor: rgb(0.07, 0.63, 0.18), // #0AB600
      borderWidth: 3.5,
    });

    // Inner Border (Gold Accent)
    const innerMargin = 26;
    page.drawRectangle({
      x: innerMargin,
      y: innerMargin,
      width: pageWidth - innerMargin * 2,
      height: pageHeight - innerMargin * 2,
      borderColor: rgb(0.85, 0.7, 0.22), // #D9B338 Gold
      borderWidth: 1.2,
    });

    // Thin Frame
    const thinMargin = 30;
    page.drawRectangle({
      x: thinMargin,
      y: thinMargin,
      width: pageWidth - thinMargin * 2,
      height: pageHeight - thinMargin * 2,
      borderColor: rgb(0.07, 0.63, 0.18),
      borderWidth: 0.5,
    });

    // Decorative corner flourishes
    const drawCorner = (cx: number, cy: number, dx: number, dy: number) => {
      page.drawLine({
        start: { x: cx, y: cy },
        end: { x: cx + dx * 30, y: cy },
        color: rgb(0.85, 0.7, 0.22),
        thickness: 2,
      });
      page.drawLine({
        start: { x: cx, y: cy },
        end: { x: cx, y: cy + dy * 30 },
        color: rgb(0.85, 0.7, 0.22),
        thickness: 2,
      });
    };
    drawCorner(innerMargin + 4, innerMargin + 4, 1, 1);
    drawCorner(pageWidth - innerMargin - 4, innerMargin + 4, -1, 1);
    drawCorner(innerMargin + 4, pageHeight - innerMargin - 4, 1, -1);
    drawCorner(pageWidth - innerMargin - 4, pageHeight - innerMargin - 4, -1, -1);

    // --- Header Section ---
    // Logos if present
    if (teluImage) {
      try {
        const teluDims = teluImage.scale(0.18);
        page.drawImage(teluImage, {
          x: 48,
          y: pageHeight - 88,
          width: Math.min(100, teluDims.width),
          height: Math.min(42, teluDims.height),
        });
      } catch {}
    }

    if (logoImage) {
      try {
        const logoDims = logoImage.scale(0.22);
        page.drawImage(logoImage, {
          x: pageWidth - 140,
          y: pageHeight - 88,
          width: Math.min(92, logoDims.width),
          height: Math.min(42, logoDims.height),
        });
      } catch {}
    }

    // Header Title
    const headerOrg = "TELKOM UNIVERSITY";
    const headerSub = "CENTER OF EXCELLENCE SATELLITE TRANSMISSION & ADVANCED SIGNAL PROCESSING";
    const headerLab = "CoE STAS-RG LABORATORY";

    const drawCenteredText = (
      text: string,
      y: number,
      font: any,
      size: number,
      color: any = rgb(0.1, 0.15, 0.2)
    ) => {
      const textWidth = font.widthOfTextAtSize(text, size);
      const x = (pageWidth - textWidth) / 2;
      page.drawText(text, { x, y, size, font, color });
    };

    drawCenteredText(headerOrg, pageHeight - 52, fontHelveticaBold, 11, rgb(0.6, 0.1, 0.1));
    drawCenteredText(headerSub, pageHeight - 66, fontHelvetica, 8.5, rgb(0.3, 0.35, 0.4));
    drawCenteredText(headerLab, pageHeight - 79, fontHelveticaBold, 9.5, rgb(0.07, 0.63, 0.18));

    // Divider Line
    page.drawLine({
      start: { x: 120, y: pageHeight - 88 },
      end: { x: pageWidth - 120, y: pageHeight - 88 },
      color: rgb(0.85, 0.7, 0.22),
      thickness: 1.5,
    });

    // --- Main Certificate Title ---
    drawCenteredText("SERTIFIKAT PENGHARGAAN", pageHeight - 122, fontTimesRomanBold, 26, rgb(0.07, 0.63, 0.18));
    drawCenteredText("CERTIFICATE OF APPRECIATION", pageHeight - 138, fontTimesRomanItalic, 11, rgb(0.7, 0.55, 0.15));

    // Certificate Number
    const certYear = new Date(data.eventDate).getFullYear() || 2026;
    const certMonth = String(new Date(data.eventDate).getMonth() + 1).padStart(2, "0");
    const certNumber = `No: CERT/STAS-RG/${certYear}/${certMonth}/${data.ticketCode.toUpperCase()}`;
    drawCenteredText(certNumber, pageHeight - 156, fontHelvetica, 9, rgb(0.45, 0.5, 0.55));

    // "Diberikan Kepada:"
    drawCenteredText("Diberikan kepada / Awarded to:", pageHeight - 182, fontTimesRomanItalic, 12, rgb(0.35, 0.35, 0.35));

    // Recipient Name (Big & Bold)
    const recipientName = data.fullName.toUpperCase();
    const nameFontSize = recipientName.length > 35 ? 20 : 24;
    drawCenteredText(recipientName, pageHeight - 215, fontTimesRomanBold, nameFontSize, rgb(0.06, 0.12, 0.22));

    // Underline below name
    const nameWidth = fontTimesRomanBold.widthOfTextAtSize(recipientName, nameFontSize);
    const lineX1 = Math.max(160, (pageWidth - nameWidth) / 2 - 20);
    const lineX2 = Math.min(pageWidth - 160, (pageWidth + nameWidth) / 2 + 20);
    page.drawLine({
      start: { x: lineX1, y: pageHeight - 222 },
      end: { x: lineX2, y: pageHeight - 222 },
      color: rgb(0.07, 0.63, 0.18),
      thickness: 1.5,
    });

    // Institution / Program Studi
    const instDetails = [data.institution, data.studyProgram].filter(Boolean).join(" • ");
    if (instDetails) {
      drawCenteredText(instDetails, pageHeight - 240, fontHelveticaBold, 11, rgb(0.25, 0.45, 0.35));
    }

    // Role Statement
    drawCenteredText(
      "Sebagai PESERTA (Participant) dalam kegiatan:",
      pageHeight - 268,
      fontHelvetica,
      11.5,
      rgb(0.25, 0.25, 0.25)
    );

    // Event Title (Multi-line wrap support)
    const wrappedEventTitles = wrapText(data.eventTitle, 60);
    let currentY = pageHeight - 296;
    for (const line of wrappedEventTitles) {
      drawCenteredText(`"${line}"`, currentY, fontTimesRomanBold, 17, rgb(0.07, 0.55, 0.16));
      currentY -= 22;
    }

    // Event Date & Location description
    const formattedDate = formatDateIndo(data.eventDate);
    const locationText = data.isOnline
      ? `Diselenggarakan secara Daring (Online Webinar) pada tanggal ${formattedDate}`
      : `Diselenggarakan pada tanggal ${formattedDate} di ${data.location}`;
    drawCenteredText(locationText, currentY - 6, fontHelveticaOblique, 10, rgb(0.35, 0.35, 0.4));

    // --- Footer Section: QR Code Verification (Left) & Signatures (Right) ---
    const footerY = 70;

    // Generate Verification QR Code
    try {
      const verifyUrl = `${baseUrl}/events/verify-certificate?code=${encodeURIComponent(data.ticketCode)}`;
      const qrDataUrl = await QRCode.toDataURL(verifyUrl, {
        margin: 1,
        width: 140,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      });
      const qrImageBytes = Buffer.from(qrDataUrl.split(",")[1], "base64");
      const embeddedQr = await pdfDoc.embedPng(qrImageBytes);

      page.drawImage(embeddedQr, {
        x: 52,
        y: footerY - 14,
        width: 68,
        height: 68,
      });

      // QR Code description & verification info
      page.drawText("VERIFIKASI DIGITAL", {
        x: 128,
        y: footerY + 38,
        size: 8,
        font: fontHelveticaBold,
        color: rgb(0.07, 0.63, 0.18),
      });
      page.drawText(`Kode Tiket: ${data.ticketCode}`, {
        x: 128,
        y: footerY + 26,
        size: 7.5,
        font: fontHelvetica,
        color: rgb(0.3, 0.3, 0.3),
      });
      page.drawText("Pindai untuk memvalidasi", {
        x: 128,
        y: footerY + 15,
        size: 7,
        font: fontHelveticaOblique,
        color: rgb(0.45, 0.45, 0.45),
      });
      page.drawText("keaslian sertifikat ini.", {
        x: 128,
        y: footerY + 5,
        size: 7,
        font: fontHelveticaOblique,
        color: rgb(0.45, 0.45, 0.45),
      });
    } catch (qrErr) {
      console.warn("QR code generation error in certificate:", qrErr);
    }

    // Right Side: Official Signatures
    const sigX = pageWidth - 250;
    page.drawText(`Bandung, ${formattedDate}`, {
      x: sigX,
      y: footerY + 48,
      size: 9.5,
      font: fontHelvetica,
      color: rgb(0.2, 0.2, 0.2),
    });
    page.drawText("Ketua Center of Excellence STAS-RG", {
      x: sigX,
      y: footerY + 34,
      size: 9,
      font: fontHelveticaBold,
      color: rgb(0.07, 0.63, 0.18),
    });

    // Stamp & Signature space
    page.drawText("( Ditandatangani secara Elektronik )", {
      x: sigX,
      y: footerY + 10,
      size: 7.5,
      font: fontTimesRomanItalic,
      color: rgb(0.5, 0.5, 0.5),
    });

    page.drawText("Dr. Ir. Heroe Wijanto, M.T.", {
      x: sigX,
      y: footerY - 6,
      size: 10,
      font: fontHelveticaBold,
      color: rgb(0.1, 0.1, 0.1),
    });
    page.drawText("NIP. 94690014 / CoE STAS-RG", {
      x: sigX,
      y: footerY - 18,
      size: 8,
      font: fontHelvetica,
      color: rgb(0.4, 0.4, 0.4),
    });

    // Security watermark code at the absolute bottom
    const securityCode = `STAS-SEC-${Buffer.from(data.ticketCode + ":" + data.fullName).toString("base64").slice(0, 14)}`;
    page.drawText(`Security Hash: ${securityCode} | Valid Official Document Issued by CoE STAS-RG Telkom University`, {
      x: 52,
      y: 12,
      size: 6.5,
      font: fontHelvetica,
      color: rgb(0.65, 0.65, 0.65),
    });
  }

  return await pdfDoc.save();
}
