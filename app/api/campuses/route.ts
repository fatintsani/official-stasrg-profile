import { NextResponse } from "next/server";
import { INDONESIAN_CAMPUSES, GENERAL_STUDY_PROGRAMS, INDUSTRY_INSTITUTIONS } from "@/lib/data/indonesianCampuses";

// GET /api/campuses - Daftar perguruan tinggi & program studi di Indonesia
export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const query = searchParams.get("q")?.toLowerCase() || "";
    const type = searchParams.get("type"); // "campus" | "industry" | "all"

    if (type === "industry") {
      const filteredIndustry = query
        ? INDUSTRY_INSTITUTIONS.filter((name) => name.toLowerCase().includes(query))
        : INDUSTRY_INSTITUTIONS;

      return NextResponse.json({
        success: true,
        data: filteredIndustry,
      });
    }

    let results = INDONESIAN_CAMPUSES;

    if (query) {
      results = results.filter(
        (c) =>
          c.name.toLowerCase().includes(query) ||
          c.shortName.toLowerCase().includes(query) ||
          c.city.toLowerCase().includes(query)
      );
    }

    return NextResponse.json({
      success: true,
      data: results,
      generalPrograms: GENERAL_STUDY_PROGRAMS,
    });
  } catch (error) {
    console.error("Fetch Campuses Error:", error);
    return NextResponse.json(
      { success: false, error: "Gagal memuat data kampus." },
      { status: 500 }
    );
  }
}
