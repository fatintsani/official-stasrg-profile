# 📋 Catatan Perubahan (Changelog) Portal CoE STAS-RG

Semua perubahan penting pada proyek Portal Resmi **CoE STAS-RG** akan dicatat dalam berkas ini. Format penulisan mengikuti pedoman [Keep a Changelog](https://keepachangelog.com/id/1.0.0/) dan menganut [Semantic Versioning](https://semver.org/).

---

## [0.1.0] - 2026-10-06

### 🚀 Rilis Awal (Initial Release Baseline)
Rilis perdana platform profil riset terpadu dan sistem administrasi laboratorium CoE STAS-RG Fakultas Ilmu Terapan, Universitas Telkom.

### 🌟 Fitur Utama
- **Profil Lab Publik Interaktif:**
  - Halaman Beranda lengkap dengan banner hero dinamis, statistik pencapaian, visi-misi, sejarah, dan bidang fokus riset.
  - Katalog Proyek Riset dengan pencarian, filter kategori, status TRL, dan galeri foto.
  - Katalog Publikasi Ilmiah dengan integrasi sitasi, venue Scopus/IEEE, dan tautan DOI.
  - Halaman Tim & Peneliti dengan struktur dosen, asisten riset, biografi, dan publikasi terkait.
  - Agenda Event & Program Lab (Open Mind, Kolokium, Workshop).
  - Berita & Liputan Media seputar capaian riset laboratorium.
  - Daftar Mitra Kerjasama Industri & BUMN Pertahanan.

- **Pusat Usulan Kolaborasi & Magang:**
  - Formulir pengajuan magang riset mahasiswa dan usulan kemitraan industri.
  - Kode pelacakan otomatis (*tracking code*) untuk memeriksa status review secara real-time.

- **Sistem Autentikasi & Keamanan:**
  - Registrasi akun dengan verifikasi 6-digit OTP melalui email (Nodemailer / Mailpit).
  - Sistem persetujuan akun (*Admin Approval Workflow*) sebelum pendaftar dapat masuk ke dasbor.
  - Autentikasi biometrik modern via Passkey (WebAuthn / FIDO2).
  - Sesi berbasis token JWT dan HTTP-Only cookie `stas_session`.
  - Middleware route protection untuk mengamankan area khusus Administrator.

- **Admin Command Center (`/dashboard/admin`):**
  - Manajemen penuh seluruh entitas data (Riset, Publikasi, Berita, Event, Tim, Mitra, Pengguna, Pengaturan).
  - Fitur persetujuan akun (Approve / ACC) dan pengelolaan peran pengguna.
  - Kategori navigasi ringkas: `MENU UTAMA`, `KONTEN & PROGRAM`, `PENGATURAN & AKUN`.
  - Modal Pencarian Global (*Command Palette*) yang dapat diakses dengan tombol cepat `Cmd/Ctrl + K`.
  - Dukungan tema Dark Mode / Light Mode dan dwi-bahasa (Bahasa Indonesia & English).

- **NARA AI Assistant:**
  - Widget asisten cerdas berbasis model Google Gemini.
  - Dilengkapi *contextual database grounding* untuk menjawab informasi seputar proyek dan publikasi lab secara akurat.
  - Render jawaban Markdown lengkap dengan format tebal, tautan, dan daftar butir.

### 🛠️ Infrastruktur Teknis
- **Next.js 16 (App Router)** & React 19.
- **PostgreSQL Database** dengan Prisma ORM 6.
- **Tailwind CSS v4** dengan palet warna brand resmi STAS-RG (`#0AB600`).
- **FontAwesome 6** & Framer Motion untuk interaksi dan animasi antarmuka.

---

## [Unreleased / Rencana Mendatang]

### [0.2.0]
- [ ] Dasbor khusus untuk Anggota/Peneliti Lab (Member Dashboard) untuk unggah laporan riset berkala.
- [ ] Notifikasi status review proposal via email otomatis saat admin mengubah status usulan.

### [0.3.0]
- [ ] Ekspor rekapitulasi data publikasi & riset ke format PDF / Microsoft Excel untuk kebutuhan akreditasi.
- [ ] Fitur preview dokumen proposal PDF langsung di dalam modal admin.

### [0.4.0]
- [ ] Integrasi penuh Google OAuth Sign-In sekali klik.
