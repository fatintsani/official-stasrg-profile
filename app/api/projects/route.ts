import { NextResponse } from "next/server";
import {
  getStasProjects,
  normalizeStasProjectToUnified,
} from "@/lib/services/stas-projects-service";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const search = searchParams.get("search") || searchParams.get("q") || undefined;
    const category = searchParams.get("category") || undefined;
    const format = searchParams.get("format") || undefined;
    const sort = searchParams.get("sort") || "latest";
    const page = searchParams.get("page") ? parseInt(searchParams.get("page")!, 10) : 1;
    const perPage = searchParams.get("per_page") ? parseInt(searchParams.get("per_page")!, 10) : 20;

    const res = await getStasProjects({
      search,
      category,
      format,
      sort,
      page,
      per_page: perPage,
    });

    if (!res.success) {
      return NextResponse.json(
        {
          success: false,
          error: res.error || "Gagal memuat katalog proyek dari STAS RG Projects Platform.",
          data: [],
        },
        { status: 502 }
      );
    }

    const unifiedProjects = (res.data || []).map(normalizeStasProjectToUnified);

    return NextResponse.json({
      success: true,
      message: "Published research projects retrieved successfully from STAS RG Projects Platform.",
      count: unifiedProjects.length,
      data: unifiedProjects,
      raw: res.data,
      meta: res.meta,
    });
  } catch (error: any) {
    console.error("STAS Projects Route Error:", error);
    return NextResponse.json(
      {
        success: false,
        error: error?.message || "Terjadi kesalahan saat memproses data proyek STAS.",
        data: [],
      },
      { status: 500 }
    );
  }
}
