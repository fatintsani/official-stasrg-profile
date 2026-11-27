import type { Metadata } from "next";
import LegalDocumentViewer from "@/components/legal/LegalDocumentViewer";

export const metadata: Metadata = {
  title: "Ketentuan Layanan | CoE STAS-RG Telkom University",
  description:
    "Ketentuan Layanan resmi penggunaan portal, pendaftaran event, akses fasilitas laboratorium, dan pengelolaan HKI di CoE STAS-RG Fakultas Ilmu Terapan Universitas Telkom.",
};

export default function TermsPage() {
  return <LegalDocumentViewer initialTab="terms" />;
}
