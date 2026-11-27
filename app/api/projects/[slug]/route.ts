import { NextResponse } from "next/server";
import {
  getStasProjectDetail,
  normalizeStasProjectToUnified,
} from "@/lib/services/stas-projects-service";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    if (!slug) {
      return NextResponse.json(
        { success: false, error: "Slug proyek wajib disertakan." },
        { status: 400 }
      );
    }

    const res = await getStasProjectDetail(slug);
    if (!res.success || !res.data) {
      return NextResponse.json(
        {
          success: false,
          error: res.error || "Proyek riset tidak ditemukan di STAS RG Projects Platform.",
        },
        { status: 404 }
      );
    }

    const unified = normalizeStasProjectToUnified(res.data);

    return NextResponse.json({
      success: true,
      message: "Project detail retrieved successfully from STAS RG Projects Platform.",
      data: unified,
      raw: res.data,
    });
  } catch (error: any) {
    console.error("STAS Project Detail Route Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Terjadi kendala saat mengambil detail proyek STAS.",
      },
      { status: 500 }
    );
  }
}
