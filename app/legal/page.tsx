import type { Metadata } from "next";
import LegalDocumentViewer from "@/components/legal/LegalDocumentViewer";

export const metadata: Metadata = {
  title: "Pusat Kebijakan & Ketentuan | CoE STAS-RG Telkom University",
  description:
    "Pusat Regulasi, Kebijakan Privasi, Ketentuan Layanan, dan Kode Etik Riset Center of Excellence STAS-RG Fakultas Ilmu Terapan Universitas Telkom.",
};

export default function LegalPage() {
  return <LegalDocumentViewer initialTab="privacy" />;
}
