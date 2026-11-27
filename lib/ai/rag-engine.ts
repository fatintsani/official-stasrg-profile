import prisma from "@/lib/prisma";

export interface GroundingSource {
  id: string;
  title: string;
  type: "research" | "publication" | "team" | "event" | "news" | "partner";
  category?: string;
  link: string;
  snippet?: string;
  year?: number;
  badgeText?: string;
  score: number;
}

export interface RagRetrievalResult {
  groundingContext: string;
  sources: GroundingSource[];
  matchedKeywords: string[];
}

// Common Stopwords in Indonesian & English to filter out for keyword extraction
const STOP_WORDS = new Set([
  // Indonesian
  "yang", "di", "ke", "dari", "pada", "dalam", "untuk", "dengan", "dan", "atau",
  "ini", "itu", "juga", "sudah", "akan", "bisa", "dapat", "ada", "adalah",
  "saya", "kami", "anda", "kamu", "mereka", "kita", "apa", "siapa", "bagaimana",
  "kapan", "mengapa", "kenapa", "tolong", "mohon", "jelaskan", "ceritakan",
  "sebutkan", "tampilkan", "apakah", "tentang", "mengenai", "terkait", "seputar",
  "halo", "hai", "nara", "saja", "secara", "lebih", "paling",
  // English
  "the", "a", "an", "and", "or", "but", "in", "on", "at", "to", "for", "with",
  "about", "against", "between", "into", "through", "during", "before", "after",
  "above", "below", "from", "up", "down", "of", "off", "over", "under", "again",
  "further", "then", "once", "here", "there", "when", "where", "why", "how",
  "all", "any", "both", "each", "few", "more", "most", "other", "some", "such",
  "no", "nor", "not", "only", "own", "same", "so", "than", "too", "very", "can",
  "will", "just", "should", "now", "tell", "me", "explain", "what", "which", "who",
]);

/**
 * Tokenize query text into meaningful search keywords and n-grams
 */
export function extractKeywords(text: string): string[] {
  const cleaned = text
    .toLowerCase()
    .replace(/[^\w\s-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!cleaned) return [];

  const rawTokens = cleaned.split(" ").filter((t) => t.length > 1 && !STOP_WORDS.has(t));
  const keywords = new Set<string>();

  for (const t of rawTokens) {
    keywords.add(t);
  }

  // Add 2-word n-grams for compound terms (e.g. "smart mannequin", "bio farma", "c-band", "rfid", "scopus q1")
  const words = cleaned.split(" ");
  for (let i = 0; i < words.length - 1; i++) {
    const bigram = `${words[i]} ${words[i + 1]}`.trim();
    if (bigram.length > 4 && !STOP_WORDS.has(words[i]) && !STOP_WORDS.has(words[i + 1])) {
      keywords.add(bigram);
    }
  }

  return Array.from(keywords);
}

/**
 * Calculate weighted relevance score for a document
 */
function scoreDocument(
  fields: { text: string; weight: number }[],
  keywords: string[],
  fullQuery: string
): number {
  if (keywords.length === 0) return 0;

  let totalScore = 0;
  const lowerQuery = fullQuery.toLowerCase();

  for (const { text, weight } of fields) {
    if (!text) continue;
    const lowerText = text.toLowerCase();

    // Exact query phrase boost
    if (lowerQuery.length > 4 && lowerText.includes(lowerQuery)) {
      totalScore += 25 * weight;
    }

    // Keyword presence and frequency
    for (const kw of keywords) {
      if (lowerText.includes(kw)) {
        // Boost for short high-value keywords (e.g. "q1", "ieee", "doi", "rfid", "pindad")
        const termBoost = kw.length <= 4 ? 1.5 : 1.0;
        const occurrences = (lowerText.match(new RegExp(kw.replace(/[-\/\\^$*+?.()|[\]{}]/g, "\\$&"), "g")) || []).length;
        totalScore += Math.min(occurrences, 4) * 3.5 * weight * termBoost;
      }
    }
  }

  return totalScore;
}

/**
 * Core Verified Company Profile of CoE STAS-RG
 */
export function getCoreCompanyProfileKnowledge(): string {
  return `=== PROFIL RESMI: COE STAS-RG TELKOM UNIVERSITY ===
• Nama Lembaga: Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG)
• Fakultas / Universitas: Fakultas Ilmu Terapan, Universitas Telkom (Telkom University), Bandung, Jawa Barat, Indonesia
• Alamat: Gedung Selaru Lt. 2, Fakultas Ilmu Terapan, Universitas Telkom, Jl. Telekomunikasi No. 1, Terusan Buahbatu, Bandung, Jawa Barat 40257, Indonesia
• Email Resmi: stas@telkomuniversity.ac.id
• Telepon / Kontak: +62 22 756 4108
• Jam Layanan: Senin - Jumat (08:30 - 17:00 WIB)

• Peran Utama CoE STAS-RG:
  1. Research (Riset Terapan Berdampak Tinggi)
  2. Consulting (Konsultasi Teknis & Industri)
  3. Project Implementation (Implementasi Proyek Industri & BUMN)
  4. SCM Software Solution (Solusi Perangkat Lunak Supply Chain Management)
  5. Customization (Kustomisasi Sistem & Perangkat Keras)
  6. Industrial Attachment & Certification (Magang Industri & Sertifikasi Profesional)
  7. Training For Professional & Student (Pelatihan Mahasiswa & Profesional)
  8. Seminar & Expo (Penyelenggaraan Seminar & Pameran Inovasi)
  9. Gathering & Book Review (Temu Ilmiah & Bedah Buku)
  10. Publikasi serta Tindak Lanjut Obyektif Ilmiah (Jurnal Scopus Q1/Q2, Paten DJKI)

• Mandat Peningkatan Kinerja Universitas Telkom:
  - Peningkatan Research Income
  - Pelaksanaan Kegiatan Sumber Non-Tuition Fee (NTF)
  - Penguatan Kerja Sama Bisnis
  - Pengembangan Produk-Produk untuk NTF
  - Peningkatan Reputasi Institusi di Tingkat Nasional & Internasional

• Visi: Menjadi pusat unggulan bertaraf internasional dalam bidang teknologi berkelanjutan, sains terapan, dan inovasi industri yang berdaya saing global serta memberikan kontribusi nyata bagi institusi dan bangsa.
• Fasilitas Laboratorium:
  - Anechoic Chamber Gelombang Mikro & RF Testing
  - Bench Riset Komputasi Edge-AI & TinyML NPU
  - Stasiun Uji Sensorik & Telemetri CAN-Bus / LoRaWAN
  - Laboratorium Fabrikasi PCB Milling & Soldering Station
  - Stasiun Uji Biomekanik & Uji Ergonomi Alutsista

• Layanan & Kemitraan:
  - Validasi & Uji Lapangan Prototipe Keras (Hardware Prototype Validation)
  - Riset Bersama Industri (Joint Research & Development)
  - Program Magang Riset Mahasiswa (Research Fellowship & Internship)
  - Konsultasi Teknis & Inkubasi Produk Siap Komersialisasi
  - Pengajuan Kerjasama Digital dapat dilakukan melalui menu /collaborate dengan sistem kode pelacakan (Tracking Code).`;
}

/**
 * Execute Hybrid RAG Retrieval across all STAS-RG entities in Prisma PostgreSQL
 */
export async function retrieveRagKnowledge(
  query: string,
  mode: string = "general",
  maxCitations: number = 5
): Promise<RagRetrievalResult> {
  const keywords = extractKeywords(query);
  const sources: GroundingSource[] = [];
  let dynamicContext = "";

  try {
    // 1. Fetch data from DB in parallel
    const [projects, publications, teamMembers, events, news, partners] = await Promise.all([
      prisma.researchProject.findMany({
        orderBy: { year: "desc" },
      }),
      prisma.publication.findMany({
        orderBy: { citations: "desc" },
      }),
      prisma.teamMember.findMany({
        orderBy: { displayOrder: "asc" },
      }),
      (prisma as any).event?.findMany
        ? (prisma as any).event.findMany({ orderBy: { createdAt: "desc" } })
        : Promise.resolve([]),
      prisma.news.findMany({
        where: { isPublished: true },
        orderBy: { publishedAt: "desc" },
      }),
      prisma.partner.findMany(),
    ]);

    // 2. Score and Rank Publications (Scopus, IEEE, Patents)
    const scoredPubs = (publications as any[])
      .map((pub) => {
        const score = scoreDocument(
          [
            { text: pub.title || "", weight: 3.5 },
            { text: pub.abstract || "", weight: 2.2 },
            { text: pub.contribution || "", weight: 2.0 },
            { text: pub.authors || "", weight: 2.5 },
            { text: pub.venue || "", weight: 2.0 },
            { text: pub.indexing || "", weight: 2.0 },
            { text: pub.type || "", weight: 1.5 },
            { text: pub.impact || "", weight: 1.8 },
            { text: pub.validation || "", weight: 1.8 },
            { text: pub.doi || "", weight: 1.5 },
          ],
          keywords,
          query
        );
        return { item: pub, score };
      })
      .sort((a, b) => b.score - a.score);

    // 3. Score and Rank Research Projects
    const scoredProjects = (projects as any[])
      .map((proj) => {
        const specsText = Array.isArray(proj.specs) ? proj.specs.join(" ") : "";
        const tagsText = Array.isArray(proj.tags) ? proj.tags.join(" ") : "";
        const membersText = Array.isArray(proj.teamMembers) ? proj.teamMembers.join(" ") : "";
        const score = scoreDocument(
          [
            { text: proj.title || "", weight: 3.5 },
            { text: proj.titleEn || "", weight: 3.0 },
            { text: proj.description || "", weight: 2.2 },
            { text: proj.category || "", weight: 2.0 },
            { text: proj.partner || "", weight: 2.5 },
            { text: proj.leadAuthor || "", weight: 2.2 },
            { text: membersText, weight: 1.8 },
            { text: specsText, weight: 2.0 },
            { text: tagsText, weight: 1.8 },
            { text: proj.standards || "", weight: 2.0 },
            { text: proj.impact || "", weight: 2.0 },
            { text: proj.trl || "", weight: 1.8 },
            { text: proj.facility || "", weight: 1.5 },
          ],
          keywords,
          query
        );
        return { item: proj, score };
      })
      .sort((a, b) => b.score - a.score);

    // 4. Score and Rank Team Members
    const scoredTeam = (teamMembers as any[])
      .map((member) => {
        const expertiseText = Array.isArray(member.expertise) ? member.expertise.join(" ") : "";
        const awardsText = Array.isArray(member.awards) ? member.awards.join(" ") : "";
        const eduText = Array.isArray(member.education) ? member.education.join(" ") : "";
        const score = scoreDocument(
          [
            { text: member.name || "", weight: 3.5 },
            { text: member.role || "", weight: 2.5 },
            { text: member.title || "", weight: 2.0 },
            { text: member.bio || "", weight: 2.0 },
            { text: expertiseText, weight: 2.5 },
            { text: awardsText, weight: 1.8 },
            { text: eduText, weight: 1.5 },
          ],
          keywords,
          query
        );
        return { item: member, score };
      })
      .sort((a, b) => b.score - a.score);

    // 5. Score and Rank Events & Programs
    const scoredEvents = (events as any[])
      .map((ev) => {
        const score = scoreDocument(
          [
            { text: ev.title || "", weight: 3.0 },
            { text: ev.description || "", weight: 1.8 },
            { text: ev.category || "", weight: 2.0 },
            { text: ev.speaker || "", weight: 2.0 },
          ],
          keywords,
          query
        );
        return { item: ev, score };
      })
      .sort((a, b) => b.score - a.score);

    // 6. Score and Rank News
    const scoredNews = (news as any[])
      .map((n) => {
        const score = scoreDocument(
          [
            { text: n.title || "", weight: 3.0 },
            { text: n.titleEn || "", weight: 2.5 },
            { text: n.excerpt || "", weight: 2.0 },
            { text: n.content || "", weight: 1.5 },
            { text: n.category || "", weight: 1.8 },
          ],
          keywords,
          query
        );
        return { item: n, score };
      })
      .sort((a, b) => b.score - a.score);

    // 7. Score and Rank Partners
    const scoredPartners = (partners as any[])
      .map((p) => {
        const score = scoreDocument(
          [
            { text: p.name || "", weight: 3.0 },
            { text: p.category || "", weight: 2.0 },
            { text: p.description || "", weight: 1.8 },
          ],
          keywords,
          query
        );
        return { item: p, score };
      })
      .sort((a, b) => b.score - a.score);

    // Collect Top Chunks for Grounding Context
    const matchedPubs = scoredPubs.filter((p) => p.score > 3).slice(0, 4);
    const matchedProjects = scoredProjects.filter((p) => p.score > 3).slice(0, 4);
    const matchedTeam = scoredTeam.filter((t) => t.score > 3).slice(0, 3);
    const matchedEvents = scoredEvents.filter((e) => e.score > 3).slice(0, 2);
    const matchedNews = scoredNews.filter((n) => n.score > 3).slice(0, 2);
    const matchedPartners = scoredPartners.filter((p) => p.score > 3).slice(0, 2);

    // Build Grounding Context based on Matches or Fallback Top-Highlights
    const ragSections: string[] = [];

    // --- Grounded Publications ---
    const pubsToInclude = matchedPubs.length > 0 ? matchedPubs.map((p) => p.item) : publications.slice(0, 4);
    if (pubsToInclude.length > 0) {
      let pubText = "=== [RAG] DATA PUBLIKASI ILMIAH & PATEN TERVERIFIKASI ===\n";
      for (const pub of pubsToInclude) {
        pubText += `📄 Judul: "${pub.title}" (${pub.year})\n`;
        pubText += `   • Penulis: ${pub.authors}\n`;
        pubText += `   • Tipe / Venue: ${pub.type} | ${pub.venue} (Sitasi: ${pub.citations})\n`;
        pubText += `   • Indeksasi: ${pub.indexing || "Scopus / IEEE"}\n`;
        if (pub.doi) pubText += `   • DOI: ${pub.doi}\n`;
        if (pub.abstract) pubText += `   • Abstrak / Ringkasan: ${pub.abstract.slice(0, 450)}...\n`;
        if (pub.contribution) pubText += `   • Kontribusi Keilmuan: ${pub.contribution}\n`;
        if (pub.impact) pubText += `   • Dampak Hilirisasi: ${pub.impact}\n`;
        if (pub.validation) pubText += `   • Validasi: ${pub.validation}\n`;
        pubText += "\n";

        // Register as citation source if score is significant or mode is publication
        if (matchedPubs.some((p) => p.item.id === pub.id) || mode === "publication") {
          sources.push({
            id: pub.id,
            title: pub.title,
            type: "publication",
            category: pub.indexing || pub.type,
            link: `/publications/${pub.id}`,
            snippet: pub.abstract ? pub.abstract.slice(0, 140) + "..." : undefined,
            year: pub.year,
            badgeText: `${pub.venue} (${pub.year})`,
            score: scoredPubs.find((p) => p.item.id === pub.id)?.score || 5,
          });
        }
      }
      ragSections.push(pubText);
    }

    // --- Grounded Research Projects ---
    const projectsToInclude = matchedProjects.length > 0 ? matchedProjects.map((p) => p.item) : projects.slice(0, 4);
    if (projectsToInclude.length > 0) {
      let projText = "=== [RAG] DATA PROYEK RISET & PURWARUPA TERAPAN TERVERIFIKASI ===\n";
      for (const p of projectsToInclude) {
        projText += `🛡️ Proyek: [${p.category}] ${p.title} (${p.year})\n`;
        projText += `   • Status: ${p.status} | Kesiapan Teknologi (TRL): ${p.trl || "TRL 7-8"}\n`;
        projText += `   • Mitra Industri: ${p.partner || "Internal STAS-RG Lab"}\n`;
        projText += `   • Ketua Peneliti: ${p.leadAuthor}\n`;
        if (Array.isArray(p.teamMembers) && p.teamMembers.length) projText += `   • Tim Peneliti: ${p.teamMembers.join(", ")}\n`;
        projText += `   • Deskripsi: ${p.description}\n`;
        if (Array.isArray(p.specs) && p.specs.length) projText += `   • Spesifikasi Hardware/Sistem: ${p.specs.join("; ")}\n`;
        if (p.standards) projText += `   • Standar Kepatuhan: ${p.standards}\n`;
        if (p.impact) projText += `   • Dampak & Implementasi: ${p.impact}\n`;
        if (p.facility) projText += `   • Fasilitas Lab: ${p.facility}\n`;
        projText += "\n";

        if (matchedProjects.some((mp) => mp.item.id === p.id) || mode === "research") {
          sources.push({
            id: p.id,
            title: p.title,
            type: "research",
            category: p.category,
            link: `/research/${p.slug}`,
            snippet: p.description ? p.description.slice(0, 140) + "..." : undefined,
            year: p.year,
            badgeText: `${p.category} • ${p.partner || "STAS-RG"}`,
            score: scoredProjects.find((mp) => mp.item.id === p.id)?.score || 5,
          });
        }
      }
      ragSections.push(projText);
    }

    // --- Grounded Team Members ---
    const teamToInclude = matchedTeam.length > 0 ? matchedTeam.map((t) => t.item) : teamMembers.slice(0, 4);
    if (teamToInclude.length > 0) {
      let teamText = "=== [RAG] DATA DEWAN PENELITI & REKAYASAWAN LAB ===\n";
      for (const m of teamToInclude) {
        teamText += `👤 ${m.name}, ${m.title} (${m.role})\n`;
        teamText += `   • Posisi: ${m.category}\n`;
        if (m.bio) teamText += `   • Profil & Fokus: ${m.bio}\n`;
        if (Array.isArray(m.expertise) && m.expertise.length) teamText += `   • Keahlian: ${m.expertise.join(", ")}\n`;
        if (Array.isArray(m.awards) && m.awards.length) teamText += `   • Penghargaan/Paten: ${m.awards.join("; ")}\n`;
        if (m.email) teamText += `   • Email: ${m.email}\n`;
        teamText += "\n";

        if (matchedTeam.some((t) => t.item.id === m.id)) {
          sources.push({
            id: m.id,
            title: `${m.name}, ${m.title}`,
            type: "team",
            category: m.role,
            link: `/team/${m.id}`,
            snippet: m.bio ? m.bio.slice(0, 120) + "..." : undefined,
            badgeText: m.role,
            score: scoredTeam.find((t) => t.item.id === m.id)?.score || 5,
          });
        }
      }
      ragSections.push(teamText);
    }

    // --- Grounded Partners ---
    const partnersToInclude = matchedPartners.length > 0 ? matchedPartners.map((p) => p.item) : partners.slice(0, 3);
    if (partnersToInclude.length > 0) {
      let partnerText = "=== [RAG] MITRA STRATEGIS INDUSTRI & BUMN ===\n";
      for (const p of partnersToInclude) {
        partnerText += `🤝 ${p.name} (${p.category}): ${p.description || "Mitra riset dan hilirisasi"}\n`;
        if (p.websiteUrl) partnerText += `   • Website: ${p.websiteUrl}\n`;
      }
      ragSections.push(partnerText + "\n");
    }

    // --- Grounded Events / Programs ---
    if (matchedEvents.length > 0) {
      let evText = "=== [RAG] AGENDA PROGRAM & WORKSHOP TERKAIT ===\n";
      for (const { item: ev } of matchedEvents) {
        evText += `📅 [${ev.category}] ${ev.title} (Status: ${ev.status})\n   • Deskripsi: ${ev.description}\n   • Pemateri: ${ev.speaker || "Tim STAS-RG"}\n\n`;
        sources.push({
          id: ev.id,
          title: ev.title,
          type: "event",
          category: ev.category,
          link: `/programs/${ev.id}`,
          snippet: ev.description ? ev.description.slice(0, 120) + "..." : undefined,
          badgeText: `Program: ${ev.category}`,
          score: 5,
        });
      }
      ragSections.push(evText);
    }

    // --- Grounded News ---
    if (matchedNews.length > 0) {
      let newsText = "=== [RAG] WARTA & BERITA LAB TERKAIT ===\n";
      for (const { item: n } of matchedNews) {
        newsText += `📰 [${n.category}] ${n.title} (${n.publishedAt ? new Date(n.publishedAt).toISOString().split("T")[0] : ""})\n   • Ringkasan: ${n.excerpt}\n\n`;
        sources.push({
          id: n.id,
          title: n.title,
          type: "news",
          category: n.category,
          link: `/news/${n.slug}`,
          snippet: n.excerpt ? n.excerpt.slice(0, 120) + "..." : undefined,
          badgeText: `Berita: ${n.category}`,
          score: 5,
        });
      }
      ragSections.push(newsText);
    }

    dynamicContext = ragSections.join("\n");
  } catch (err) {
    console.error("[RAG Engine] Retrieval error:", err);
  }

  // Sort sources by score descending and deduplicate by link/id
  const uniqueSources: GroundingSource[] = [];
  const seenIds = new Set<string>();

  for (const src of sources.sort((a, b) => b.score - a.score)) {
    if (!seenIds.has(src.id)) {
      seenIds.add(src.id);
      uniqueSources.push(src);
    }
  }

  return {
    groundingContext: dynamicContext,
    sources: uniqueSources.slice(0, maxCitations),
    matchedKeywords: keywords,
  };
}
