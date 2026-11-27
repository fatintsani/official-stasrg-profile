# 📚 Dokumentasi Resmi Portal CoE STAS-RG (Versi 0.1.0)

**Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG)**  
*Fakultas Ilmu Terapan, Universitas Telkom*  
*Versi Dokumen: 0.1.0 (Initial Official Release Baseline)*  
*Tanggal Rilis: Oktober 2026*

---

## 📑 Daftar Isi
1. [Ringkasan Proyek](#1-ringkasan-proyek)
2. [Arsitektur & Tech Stack](#2-arsitektur--tech-stack)
3. [Struktur Direktori Proyek](#3-struktur-direktori-proyek)
4. [Skema Database & Prisma ORM](#4-skema-database--prisma-orm)
5. [Sistem Autentikasi & Keamanan](#5-sistem-autentikasi--keamanan)
6. [Struktur Modul Admin Dashboard](#6-struktur-modul-admin-dashboard)
7. [Daftar Endpoint API (REST API)](#7-daftar-endpoint-api-rest-api)
8. [Asisten Cerdas NARA AI (Google Gemini)](#8-asisten-cerdas-nara-ai-google-gemini)
9. [Panduan Konfigurasi & Menjalankan Aplikasi](#9-panduan-konfigurasi--menjalankan-aplikasi)
10. [Catatan Rilis v0.1.0 & Roadmap Mendatang](#10-catatan-rilis-v010--roadmap-mendatang)

---

## 1. Ringkasan Proyek

Portal Resmi **CoE STAS-RG** adalah platform terintegrasi yang berfungsi sebagai:
- **Profil Publik Interaktif:** Mempublikasikan profil riset unggulan, rekam jejak publikasi ilmiah Scopus/IEEE, berita kegiatan, struktur peneliti/dosen, serta mitra industri & BUMN strategis.
- **Pusat Pengajuan Kerjasama & Magang:** Memfasilitasi pendaftaran magang riset mahasiswa dan usulan kolaborasi industri dengan kode pelacakan (*tracking code*) real-time.
- **Pusat Kendali Admin (*Admin Command Center*):** Manajemen konten (*Content Management System*), approval pendaftaran akun pengguna, peninjauan proposal, serta kustomisasi konten beranda lab secara menyeluruh.
- **NARA AI Assistant:** Asisten riset cerdas berbasis model Google Gemini dengan pengetahuan terstruktur (*grounded context*) mengenai seluruh aktivitas lab STAS-RG.

---

## 2. Arsitektur & Tech Stack

| Layer | Teknologi | Deskripsi |
| :--- | :--- | :--- |
| **Frontend Framework** | **Next.js 16 (App Router)** | React 19, Server & Client Components |
| **Bahasa Pemrograman** | **TypeScript 5.x** | *Strict type checking*, interface data terpadu |
| **Styling & Desain** | **Tailwind CSS v4** | Dukungan Dark Mode, Desain Responsif, Palet Brand Hijau STAS (`#0AB600`) |
| **Animasi & Ikon** | **Framer Motion & FontAwesome 6** | Micro-interactions, transisi halaman, ikon SVG |
| **Database & ORM** | **PostgreSQL + Prisma ORM 6** | Relational Database dengan skema tersinkronisasi |
| **Autentikasi** | **JWT + Cookies + WebAuthn** | HTTP-Only session cookies, bcrypt hash, Passkey biometrik |
| **Email Service** | **Nodemailer + SMTP / Mailpit** | Verifikasi OTP pendaftaran akun & notifikasi |
| **AI Engine** | **Google Gemini (Generative AI)** | NARA AI Assistant dengan grounding database lab |

---

## 3. Struktur Direktori Proyek

```plaintext
stasrg_profile_official/
├── app/                              # Next.js App Router (Halaman & API Routes)
│   ├── (public)/                     # Halaman Publik (Beranda, Riset, Publikasi, Tim, dll.)
│   ├── api/                          # REST API Endpoints
│   │   ├── admin/                    # Endpoint khusus Admin (Users, Profile, Settings)
│   │   ├── ai/chat/                  # Endpoint NARA AI Assistant
│   │   ├── auth/                     # Autentikasi (Login, Register, OTP, Passkey, Logout)
│   │   ├── collaborations/           # Endpoint Pengajuan Kerjasama & Magang
│   │   ├── events/                   # Endpoint Program Lab
│   │   ├── news/                     # Endpoint Berita & Artikel
│   │   ├── partners/                 # Endpoint Mitra Kerjasama
│   │   ├── publications/             # Endpoint Publikasi Ilmiah
│   │   ├── research/                 # Endpoint Proyek Riset
│   │   ├── site-settings/            # Endpoint Pengaturan Beranda
│   │   └── team/                     # Endpoint Tim & Peneliti
│   ├── dashboard/                    # Dasbor Pengguna
│   │   └── admin/                    # Pusat Kendali Admin Laboratorium
│   ├── login/                        # Halaman Masuk Akun
│   ├── register/                     # Halaman Registrasi Pengguna
│   ├── verify-otp/                   # Halaman Verifikasi OTP Email
│   └── globals.css                   # Konfigurasi Tailwind & Global Styles
├── components/                       # Komponen UI Reusable
│   ├── dashboard/                    # Komponen Layout Dasbor & Admin Views
│   │   ├── admin/                    # Form Views, Detail Views, Skeletons, Global Search
│   │   └── DashboardLayout.tsx       # Sidebar, Topbar, dan Proteksi Peran
│   ├── elements/                     # MarkdownRenderer, RichTextEditor, TablePagination
│   ├── layout/                       # Navbar, Footer, ThemeToggle, LanguageToggle
│   └── modals/                       # Dialog & Modal Konfirmasi
├── context/                          # React Context Providers
│   ├── AuthContext.tsx               # State sesi pengguna, login, logout, passkey
│   ├── LanguageContext.tsx           # Dukungan Dwi-Bahasa (ID & EN)
│   └── ModalContext.tsx              # Toast & Dialog Modal Global
├── docs/                             # Dokumentasi & Desain Teknis Proyek
│   ├── CHANGELOG.md                  # Riwayat Perubahan per Versi
│   ├── design.md                     # Panduan Desain Halaman Publik
│   ├── design_admin.md               # Panduan Desain Admin Command Center
│   └── DOCUMENTATION_v0.1.md         # Dokumen Rilis ini
├── lib/                              # Utility & Server Helper
│   ├── auth.ts                       # JWT helper, bcrypt, verifikasi sesi admin
│   ├── mailer.ts                     # Nodemailer helper
│   ├── prisma.ts                     # Prisma Client Singleton Instance
│   └── webauthn.ts                   # Helper WebAuthn / Passkey encoding
├── prisma/                           # Database Schema & Seed Script
│   ├── schema.prisma                 # Definisi Tabel & Relasi PostgreSQL
│   └── seed.ts                       # Seeder Data Awal Riset, Tim, Publikasi, Admin
├── middleware.ts                     # Route Protection Middleware (Next.js)
├── package.json                      # Daftar Dependensi & Script
└── tsconfig.json                     # Konfigurasi TypeScript
```

---

## 4. Skema Database & Prisma ORM

Database menggunakan PostgreSQL dengan 10 entitas utama pada `prisma/schema.prisma`:

### 1. `User` (Tabel `users`)
Menyimpan kredensial dan hak akses pengguna portal.
- `id` (String, Primary Key)
- `name` (String): Nama lengkap pengguna / peneliti.
- `username` (String, Unique, Nullable): Username akun.
- `email` (String, Unique): Email resmi pengguna.
- `passwordHash` (String): Hash kata sandi menggunakan bcrypt.
- `role` (Enum `Role`: `ADMIN_LAB` / `USER_UMUM`): Peran akun.
- `isAdmin` (Boolean): Penanda hak akses penuh Admin Command Center.
- `isApproved` (Boolean): Status persetujuan (*approval*) oleh Admin Lab.
- `isVerified` (Boolean): Status verifikasi OTP email.
- `nimNip`, `institution`, `phone`, `avatar`: Profil tambahan.
- `passkeyData` (Text): Data kredensial biometrik WebAuthn.

### 2. `OtpVerification` (Tabel `otp_verifications`)
Menyimpan kode OTP verifikasi pendaftaran email 6-digit dengan masa kedaluwarsa.

### 3. `PasswordReset` (Tabel `password_resets`)
Menyimpan token pemulihan kata sandi.

### 4. `ResearchProject` (Tabel `research_projects`)
Proyek riset laboratorium, status TRL, spesifikasi teknis, mitra industri, dan tim peneliti.

### 5. `Publication` (Tabel `publications`)
Katalog publikasi jurnal bereputasi (Scopus Q1-Q4, IEEE, SINTA), prosiding konferensi, sitasi, dan DOI.

### 6. `News` (Tabel `news`)
Artikel berita, siaran pers, dan liputan kegiatan riset.

### 7. `Event` (Tabel `events`)
Agenda program riset, *Open Mind*, kolokium ilmiah, dan workshop teknis.

### 8. `TeamMember` (Tabel `team_members`)
Struktur peneliti, dosen pembimbing, asisten riset, rekam jejak akademik, dan tautan profil Scholar/LinkedIn.

### 9. `Partner` (Tabel `partners`)
Mitra industri, BUMN pertahanan, instansi kesehatan, dan universitas mitra.

### 10. `CollaborationProposal` (Tabel `collaboration_proposals`)
Pengajuan usulan riset dan magang masuk lengkap dengan kode tracking (contoh: `PROP-2609-AB12`) dan status review.

### 11. `SiteSetting` (Tabel `site_settings`)
Konfigurasi dinamis teks banner hero, visi-misi, statistik angka, dan sejarah lab pada halaman utama.

---

## 5. Sistem Autentikasi & Keamanan

### Alur Pendaftaran & Persetujuan Akun (*Account Approval Workflow*):
```mermaid
sequenceDiagram
    autonumber
    actor User as Pengguna Baru
    participant Web as Portal STAS-RG
    participant Mail as Mailpit / SMTP
    participant DB as PostgreSQL
    actor Admin as Admin Laboratorium

    User->>Web: Isi formulir registrasi akun
    Web->>DB: Buat user (isVerified=false, isApproved=false)
    Web->>Mail: Kirim 6-digit kode OTP
    User->>Web: Masukkan kode OTP
    Web->>DB: Verifikasi OTP (isVerified=true)
    Note over Web,DB: Akun berstatus PENDING ACC
    Admin->>Web: Buka Menu "Kelola Pengguna"
    Admin->>Web: Klik "Setujui / ACC"
    Web->>DB: Update user (isApproved=true)
    User->>Web: Login menggunakan Email & Password / Passkey
    Web->>User: Terbitkan JWT & Sesi Selesai (Akses Diberikan)
```

### Keamanan Sesi (*Session Security*):
- **HTTP-Only Cookies:** Cookie `stas_session` disimpan secara aman dan tidak dapat dibaca oleh script client (mencegah serangan XSS).
- **Middleware Guard (`middleware.ts`):** Rute `/dashboard/admin` dilindungi di tingkat server; akses non-admin dialihkan ke `/login?error=unauthorized`.
- **JWT Verification Helper (`lib/auth.ts`):** `verifyAdminSession` memverifikasi integritas payload token sebelum mengeksekusi operasi database sensitif.

---

## 6. Struktur Modul Admin Dashboard

Menu pada Admin Command Center (`/dashboard/admin`) dikelompokkan ke dalam 3 kategori ringkas:

```
├── 📌 MENU UTAMA
│   ├── Ringkasan            (Metrik lab, ringkasan data, grafik aktivitas)
│   ├── Pengajuan & Magang   (Review proposal industri & permohonan magang riset)
│   ├── Proyek Riset         (Kelola data proyek, status TRL, mitra, galeri)
│   └── Publikasi Ilmiah     (Katalog publikasi jurnal, konferensi, dan sitasi)
│
├── 📝 KONTEN & PROGRAM
│   ├── Berita & Artikel     (Penerbitan berita & siaran pers laboratorium)
│   ├── Program Lab          (Manajemen agenda riset, kolokium & workshop)
│   ├── Tim & Peneliti       (Struktur organisasi, dosen, asisten riset)
│   ├── Mitra Kerjasama      (Logos & profil mitra industri & BUMN)
│   └── Halaman Utama        (Kustomisasi teks banner, visi-misi & statistik)
│
└── ⚙️ PENGATURAN & AKUN
    ├── Kelola Pengguna      (Approval pendaftaran akun, edit role & hapus akun)
    └── Pengaturan           (Profil admin, ubah password & registrasi Passkey)
```

---

## 7. Daftar Endpoint API (REST API)

| Method | Endpoint | Akses | Deskripsi |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | Publik | Mendaftarkan akun baru |
| `POST` | `/api/auth/verify-otp` | Publik | Verifikasi OTP email pendaftar |
| `POST` | `/api/auth/login` | Publik | Autentikasi email & password |
| `POST` | `/api/auth/passkey/login` | Publik | Autentikasi biometrik Passkey |
| `POST` | `/api/auth/logout` | Authed | Menghapus sesi login |
| `GET` | `/api/admin/users` | Admin | Mengambil daftar seluruh pengguna |
| `PATCH` | `/api/admin/users/[id]` | Admin | Mengubah data, role, atau approval status |
| `DELETE` | `/api/admin/users/[id]` | Admin | Menghapus akun pengguna |
| `GET` | `/api/admin/profile` | Admin | Mengambil data profil admin aktif |
| `PUT` | `/api/admin/profile` | Admin | Memperbarui profil & passkey admin |
| `GET/POST` | `/api/research` | Publik / Admin | Mengambil / menambah proyek riset |
| `PUT/DELETE`| `/api/research/[id]` | Admin | Mengubah / menghapus proyek riset |
| `GET/POST` | `/api/publications` | Publik / Admin | Mengambil / menambah publikasi ilmiah |
| `GET/POST` | `/api/collaborations` | Publik / Admin | Mengajukan kerjasama / peninjauan admin |
| `POST` | `/api/ai/chat` | Publik | Chat responsif dengan NARA AI Assistant |

---

## 8. Asisten Cerdas NARA AI (Google Gemini)

NARA AI adalah asisten virtual resmi laboratorium STAS-RG yang diintegrasikan pada widget chat publik:
- **Model Utama:** Google Gemini (Generasi `gemini-2.5-flash` / `gemini-3.6-flash`).
- **Grounding Dinamis:** Setiap kali menjawab pertanyaan pengguna seputar proyek riset, nama peneliti, fasilitas lab, atau publikasi, backend `/api/ai/chat` menyematkan konteks database terkini ke dalam prompt sistem.
- **Rendering Respons:** Dilengkapi komponen `MarkdownRenderer` untuk format teks tebal, daftar poin, kutipan, dan tautan resmi.

---

## 9. Panduan Konfigurasi & Menjalankan Aplikasi

### Kebutuhan Sistem:
- **Node.js:** Versi 20.x atau 22.x+
- **PostgreSQL Database Server**
- **Google Gemini API Key** (didapatkan gratis di Google AI Studio)

### Langkah Instalasi:

1. **Clone & Masuk Direktori Proyek:**
   ```bash
   cd "d:/INTERN/STAS RG Profile/stasrg_profile_official"
   ```

2. **Pengaturan Variabel Lingkungan (`.env`):**
   Buat atau sesuaikan file `.env`:
   ```env
   DATABASE_URL="postgresql://postgres:password@localhost:5432/stas_db?schema=public"
   JWT_SECRET="kunci-rahasia-jwt-stas-rg-2026"
   GEMINI_API_KEY="AIzaSy..."
   GEMINI_MODEL="gemini-2.5-flash"
   SMTP_HOST="localhost"
   SMTP_PORT=1025
   SMTP_USER=""
   SMTP_PASS=""
   ```

3. **Sinkronisasi Database:**
   ```bash
   npx prisma generate
   npx prisma db push
   npx prisma db seed # (Opsional: mengisi data awal)
   ```

4. **Menjalankan Server Pengembangan:**
   ```bash
   npm run dev
   ```
   Aplikasi aktif di `http://localhost:3000`.

---

## 10. Catatan Rilis v0.1.0 & Roadmap Mendatang

### Fitur Tersedia pada v0.1.0:
- ✅ Seluruh katalog Riset, Publikasi, Berita, Event, Tim, dan Mitra terhubung penuh ke PostgreSQL.
- ✅ Autentikasi Lengkap: Registrasi + Verifikasi OTP + Approval Admin + Login Password + Passkey Biometrik.
- ✅ Admin Command Center dengan kategori navigasi ringkas dan modal pencarian global (Cmd+K).
- ✅ Asisten Cerdas NARA AI berbasis Google Gemini.
- ✅ Formulir usulan magang dan riset industri dengan kode pelacakan.
- ✅ Dukungan multi-bahasa penuh (Bahasa Indonesia & English) serta Dark/Light Mode.

### Rencana Pengembangan Mendatang (Roadmap):
- 📌 **v0.2.0:** Dasbor khusus untuk *Anggota / Peneliti Lab* (Member Dashboard) untuk upload laporan riset mandiri.
- 📌 **v0.3.0:** Ekspor laporan publikasi lab dalam format PDF / Excel otomatis untuk keperluan akreditasi.
- 📌 **v0.4.0:** Integrasi OAuth Google Sign-In secara langsung (Google Cloud Console Client ID).

---
*Dokumentasi ini dibuat dan diverifikasi oleh Tim Pengembang CoE STAS-RG pada versi 0.1.0.*
