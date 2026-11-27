import type { Metadata } from "next";
import LegalDocumentViewer from "@/components/legal/LegalDocumentViewer";

export const metadata: Metadata = {
  title: "Kebijakan Privasi | CoE STAS-RG Telkom University",
  description:
    "Kebijakan Privasi resmi Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) Fakultas Ilmu Terapan Universitas Telkom sesuai UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi.",
};

export default function PrivacyPage() {
  return <LegalDocumentViewer initialTab="privacy" />;
}
