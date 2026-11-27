/**
 * STAS RG Projects Platform API Integration Service
 * Endpoint Base: https://project.stas-rg.com/api/v1
 * Documentation: https://project.stas-rg.com/#overview
 */

export interface StasProjectListItem {
  id: number | string;
  name: string;
  slug: string;
  title: string;
  subtitle?: string | null;
  category: string;
  doc_format?: string | null;
  layout_preset?: string | null;
  main_image_url?: string | null;
  lab_affiliation?: string | null;
  patent_number?: string | null;
  publication_doi?: string | null;
  showcase_url?: string | null;
  api_detail_url?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface StasProjectDetailSection {
  title?: string;
  content: string;
}

export interface StasProjectProblemSolution {
  title?: string;
  problem: string;
  solution: string;
}

export interface StasProjectDetail extends StasProjectListItem {
  description: string;
  design_style?: string | null;
  color_theme?: string | null;
  benefits?: StasProjectDetailSection | string[] | null;
  specifications?: StasProjectDetailSection | string[] | null;
  problem_solution?: StasProjectProblemSolution | string[] | null;
  research_team?: Array<{ name: string; role: string }>;
  project_url?: string | null;
  qr_code_url?: string | null;
  qr_tracking_url?: string | null;
  partner_logos?: string[];
  social_links?: {
    website?: string;
    instagram?: string;
    youtube?: string;
  } | null;
  content_en?: {
    title?: string;
    subtitle?: string;
    category?: string;
    description?: string;
    benefits?: StasProjectDetailSection;
    specifications?: StasProjectDetailSection;
    problem_solution?: StasProjectProblemSolution;
  } | null;
}

export interface StasProjectsApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  meta?: {
    current_page: number;
    from: number;
    last_page: number;
    per_page: number;
    to: number;
    total: number;
  };
  links?: {
    first: string;
    last: string;
    prev: string | null;
    next: string | null;
  };
}

export interface StasProjectQueryParams {
  search?: string;
  category?: string;
  format?: "a4_flyer" | "trifold_brochure" | string;
  sort?: "latest" | "oldest" | "alphabetical" | string;
  page?: number;
  per_page?: number;
}

const STAS_PROJECTS_BASE_URL =
  process.env.STAS_PROJECTS_API_URL || "https://project.stas-rg.com/api/v1";

/**
 * Fetch list of published research projects from STAS RG Projects API
 */
export async function getStasProjects(
  params: StasProjectQueryParams = {}
): Promise<{
  success: boolean;
  data: StasProjectListItem[];
  meta?: StasProjectsApiResponse<any>["meta"];
  error?: string;
}> {
  try {
    const searchParams = new URLSearchParams();
    if (params.search) searchParams.set("search", params.search);
    if (params.category && params.category !== "all" && params.category !== "Semua") {
      searchParams.set("category", params.category);
    }
    if (params.format) searchParams.set("format", params.format);
    if (params.sort) searchParams.set("sort", params.sort);
    if (params.page) searchParams.set("page", String(params.page));
    if (params.per_page) searchParams.set("per_page", String(params.per_page));

    const url = `${STAS_PROJECTS_BASE_URL}/projects${
      searchParams.toString() ? `?${searchParams.toString()}` : ""
    }`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 }, // 60s cache revalidation
    });

    if (!res.ok) {
      return {
        success: false,
        data: [],
        error: `STAS Projects API responded with status ${res.status}`,
      };
    }

    const payload: StasProjectsApiResponse<StasProjectListItem[]> = await res.json();
    return {
      success: payload.success ?? true,
      data: Array.isArray(payload.data) ? payload.data : [],
      meta: payload.meta,
    };
  } catch (error: any) {
    console.warn("Failed to fetch STAS Projects from remote API:", error?.message || error);
    return {
      success: false,
      data: [],
      error: error?.message || "Failed to reach STAS Projects platform",
    };
  }
}

/**
 * Fetch detailed attributes for a specific research project by slug
 */
export async function getStasProjectDetail(
  slug: string
): Promise<{
  success: boolean;
  data: StasProjectDetail | null;
  error?: string;
}> {
  try {
    if (!slug) {
      return { success: false, data: null, error: "Slug is required" };
    }

    const cleanSlug = encodeURIComponent(slug.trim());
    const url = `${STAS_PROJECTS_BASE_URL}/projects/${cleanSlug}`;

    const res = await fetch(url, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      if (res.status === 404) {
        return { success: false, data: null, error: "Project not found on STAS Projects platform" };
      }
      return {
        success: false,
        data: null,
        error: `STAS Projects API responded with status ${res.status}`,
      };
    }

    const payload: StasProjectsApiResponse<StasProjectDetail> = await res.json();
    return {
      success: payload.success ?? true,
      data: payload.data || null,
    };
  } catch (error: any) {
    console.warn(`Failed to fetch STAS Project [${slug}]:`, error?.message || error);
    return {
      success: false,
      data: null,
      error: error?.message || "Failed to fetch project detail",
    };
  }
}

/**
 * Comprehensive HTML tag stripper and entity decoder
 */
export function stripHtml(input: any): string {
  if (!input && input !== 0) return "";
  if (typeof input !== "string") return String(input);
  return input
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/p>/gi, "\n")
    .replace(/<\/li>/gi, "\n")
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/\n\s*\n/g, "\n")
    .trim();
}

/**
 * Helper to transform HTML string or array to string array for specifications
 */
export function extractSpecsList(
  specs: StasProjectDetail["specifications"]
): string[] {
  if (!specs) return [];
  if (Array.isArray(specs)) {
    return specs.map((s) => (typeof s === "string" ? stripHtml(s) : stripHtml((s as any).content || ""))).filter(Boolean);
  }
  if (typeof specs === "object" && specs.content) {
    const content = specs.content;
    const matches = content.match(/<li>(.*?)<\/li>/gi);
    if (matches && matches.length > 0) {
      return matches.map((item) => stripHtml(item)).filter(Boolean);
    }
    return stripHtml(content)
      .split(/(?<=\.)\s+|\n/)
      .map((s) => s.trim())
      .filter((s) => s.length > 3);
  }
  return [];
}

/**
 * Helper to normalize STAS Projects into unified Research Project format
 */
export function normalizeStasProjectToUnified(
  p: StasProjectListItem | StasProjectDetail
) {
  const detail = p as StasProjectDetail;
  const rawDescription = detail.description || p.subtitle || p.title;
  const cleanDescription = stripHtml(rawDescription);

  const specsList = extractSpecsList(detail.specifications);

  // Clean problem & solution
  let cleanProblemSolution: { title?: string; problem: string; solution: string } | null = null;
  if (detail.problem_solution) {
    if (typeof detail.problem_solution === "object" && !Array.isArray(detail.problem_solution)) {
      cleanProblemSolution = {
        title: stripHtml((detail.problem_solution as any).title),
        problem: stripHtml((detail.problem_solution as any).problem),
        solution: stripHtml((detail.problem_solution as any).solution),
      };
    } else if (Array.isArray(detail.problem_solution) && detail.problem_solution.length > 0) {
      const first = detail.problem_solution[0];
      if (typeof first === "object") {
        cleanProblemSolution = {
          title: stripHtml((first as any).title),
          problem: stripHtml((first as any).problem),
          solution: stripHtml((first as any).solution),
        };
      }
    }
  }

  // Clean benefits
  let cleanBenefits: Array<{ title?: string; content: string }> | null = null;
  if (detail.benefits) {
    if (Array.isArray(detail.benefits)) {
      cleanBenefits = detail.benefits.map((b: any) => {
        if (typeof b === "string") return { title: "", content: stripHtml(b) };
        return {
          title: stripHtml(b.title),
          content: stripHtml(b.content),
        };
      }).filter((b) => Boolean(b.content || b.title));
    } else if (typeof detail.benefits === "object" && (detail.benefits.content || detail.benefits.title)) {
      cleanBenefits = [
        {
          title: stripHtml((detail.benefits as any).title),
          content: stripHtml((detail.benefits as any).content),
        },
      ];
    }
  }

  return {
    id: String(p.id),
    slug: p.slug,
    title: stripHtml(p.title || p.name),
    titleEn: detail.content_en?.title ? stripHtml(detail.content_en.title) : null,
    subtitle: p.subtitle ? stripHtml(p.subtitle) : null,
    subtitleEn: detail.content_en?.subtitle ? stripHtml(detail.content_en.subtitle) : null,
    category: stripHtml(p.category || "Applied Research"),
    partner: stripHtml(p.lab_affiliation || "Center of Excellence STAS-RG"),
    description: cleanDescription,
    descriptionEn: detail.content_en?.description ? stripHtml(detail.content_en.description) : null,
    specs: specsList,
    image: p.main_image_url || "/assets/images/event/18082025.png",
    year: p.created_at ? new Date(p.created_at).getFullYear() : new Date().getFullYear(),
    leadAuthor:
      detail.research_team && detail.research_team.length > 0
        ? stripHtml(detail.research_team[0].name)
        : stripHtml(p.lab_affiliation || "CoE STAS-RG"),
    teamMembers: (detail.research_team || []).map((m) => stripHtml(m.name)),
    tags: [p.category, p.doc_format || "A4 Flyer", "STAS Projects"].filter(Boolean).map((t) => stripHtml(t)) as string[],
    status: "ACTIVE",
    featured: true,
    link: p.showcase_url || `https://project.stas-rg.com/showcase/${p.slug}`,
    // Rich attributes from STAS Projects Platform
    isExternalStasProject: true,
    sourcePlatform: "STAS RG Projects",
    showcaseUrl: p.showcase_url || `https://project.stas-rg.com/showcase/${p.slug}`,
    docFormat: p.doc_format || "a4_flyer",
    layoutPreset: p.layout_preset || "visual_heavy",
    patentNumber: p.patent_number || null,
    publicationDoi: p.publication_doi || null,
    qrCodeUrl: detail.qr_code_url || null,
    qrTrackingUrl: detail.qr_tracking_url || null,
    benefits: cleanBenefits,
    problemSolution: cleanProblemSolution,
    contentEn: detail.content_en || null,
    socialLinks: detail.social_links || null,
    partnerLogos: detail.partner_logos || [],
    createdAt: p.created_at || new Date().toISOString(),
    updatedAt: p.updated_at || new Date().toISOString(),
  };
}
