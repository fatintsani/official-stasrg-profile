import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
  req: NextRequest,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    if (!code) {
      return NextResponse.json(
        { success: false, error: "Document verification code is required" },
        { status: 400 }
      );
    }

    const docClient = (prisma as any).documentVerification;
    if (!docClient?.findFirst) {
      return NextResponse.json(
        { success: false, error: "Verification service temporarily unavailable" },
        { status: 503 }
      );
    }

    // Lookup by documentNumber or id
    const document = await docClient.findFirst({
      where: {
        OR: [
          { documentNumber: code },
          { id: code },
          { documentNumber: { equals: code, mode: "insensitive" } },
        ],
      },
    });

    if (!document) {
      return NextResponse.json(
        {
          success: false,
          isValid: false,
          error: "Dokumen tidak ditemukan atau kode verifikasi tidak valid dalam basis data resmi CoE STAS-RG.",
        },
        { status: 404 }
      );
    }

    // Increment download/view count and update lastAccessedAt
    try {
      await docClient.update({
        where: { id: document.id },
        data: {
          downloadCount: { increment: 1 },
          lastAccessedAt: new Date(),
        },
      });
    } catch (updateErr) {
      console.warn("Failed to update access metrics:", updateErr);
    }

    // Parse metrics summary
    let parsedMetrics = {};
    try {
      if (document.metricsSummary) {
        parsedMetrics = JSON.parse(document.metricsSummary);
      }
    } catch (e) {}

    return NextResponse.json({
      success: true,
      isValid: document.documentStatus === "VALID",
      document: {
        id: document.id,
        documentNumber: document.documentNumber,
        title: document.title,
        reportType: document.reportType,
        reportingYear: document.reportingYear,
        generatedBy: document.generatedBy,
        signerName: document.signerName,
        signerTitle: document.signerTitle,
        integrityHash: document.integrityHash,
        documentStatus: document.documentStatus,
        metricsSummary: parsedMetrics,
        downloadCount: document.downloadCount + 1,
        issuedAt: document.createdAt,
        institution: "Center of Excellence Sustainable Technology & Applied Sciences (CoE STAS-RG)",
        university: "Fakultas Ilmu Terapan, Universitas Telkom",
        securityStandard: "ISO/SNI & BAN-PT Cryptographic Document Verification",
      },
    });
  } catch (error: any) {
    console.error("GET Document Verification Error:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Internal server error during verification" },
      { status: 500 }
    );
  }
}
