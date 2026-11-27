# CoE STAS-RG Official Web Portal & Intelligence Ecosystem

<p align="center">
  <img src="public/assets/images/stas.png" alt="STAS-RG Logo" width="220" />
</p>

<p align="center">
  <strong>Center of Excellence for Smart Technology Applied Science</strong><br>
  <em>Faculty of Applied Sciences, Telkom University, Bandung, Indonesia</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-15.1.7_(Turbopack)-black?style=flat-square&logo=next.js" alt="Next.js 15" />
  <img src="https://img.shields.io/badge/React-19.0.0-blue?style=flat-square&logo=react" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/TailwindCSS-v4-38bdf8?style=flat-square&logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Prisma_ORM-6.4.1-2D3748?style=flat-square&logo=prisma" alt="Prisma ORM" />
  <img src="https://img.shields.io/badge/AI_Assistant-NARA_Gemini_AI-0AB600?style=flat-square&logo=google" alt="NARA AI" />
  <img src="https://img.shields.io/badge/Auth-Passkey_WebAuthn_&_JWT-166000?style=flat-square&logo=fido" alt="Passkey Auth" />
  <img src="https://img.shields.io/badge/Design_System-Modern_Dark_Soft_UI-416442?style=flat-square" alt="Design System" />
</p>

---

## 📌 Ringkasan Eksekutif (Executive Summary)

**Center of Excellence for Smart Technology Applied Science (CoE STAS-RG)** adalah pusat unggulan riset terapan di bawah naungan Fakultas Ilmu Terapan, Universitas Telkom. STAS-RG memimpin inisiatif riset nasional dan internasional di bidang elektronika pertahanan, telemetri taktis, radar maritim pita-C (*C-Band radar*), jaringan sensor cerdas IoT, mikroelektronika tersemat, dan instrumentasi biomedis berbasis kecerdasan buatan (*AI-powered biomedical engineering*).

Platform web resmi ini dirancang sebagai ekosistem digital terpadu yang mencakup portal publik interaktif, katalog purwarupa riset industri, repositori publikasi terindeks Scopus/IEEE, engine pendaftaran workshop & absensi berbasis QR Code, pelacak pengajuan proposal kemitraan industri & magang, serta pusat kendali administratif multi-peran dengan asisten cerdas **NARA AI** (*Navigation & Research Assistant*).

---

## ✨ Fitur & Modul Utama Platform

### 🌐 1. Portal Publik (Public Web Experience)

| Rute Halaman | Nama Modul | Fitur & Keunggulan |
| :--- | :--- | :--- |
| `/` | **Beranda (Landing Portal)** | Video reel interaktif laboratorium, penghitung metrik database *real-time*, karosel mitra industri strategis (PT Pindad, PT Len, Bio Farma), sorotan purwarupa riset terapan, etalase publikasi Scopus, kartu program berdesain tiket perforasi (*perforated ticket*), dan warta berita terbaru. |
| `/about` | **Tentang Laboratorium** | Sejarah & tonggak pencapaian lab, pilar visi & misi strategis, fokus riset terapan, struktur kepemimpinan, fasilitas pengujian standar internasional (*Anechoic Chamber*, *RF Shielded Room*, *Edge-AI Computing Lab*), serta kartu CTA maskot `profile_cs`. |
| `/research` | **Katalog Proyek Riset** | Direktori purwarupa terapan (Smart Mannequin, Radar Maritim Pita-C, Smart Weapon Rack, Sistem UHF-RFID, dll.) lengkap dengan Tingkat Kesiapan Terapan (TRL), standar militer (Mil-Std), filter domain, dan tombol konsultasi. |
| `/research/[slug]` | **Detail Proyek Riset** | Uraian teknis mendalam, arsitektur sistem, tim peneliti utama, mitra industri terkait, matriks spesifikasi hardware, galeri pengujian, dan keterkaitan publikasi ilmiah. |
| `/publications` | **Publikasi Ilmiah** | Repositori makalah ilmiah terindeks Scopus (Q1/Q2), prosiding konferensi internasional IEEE, filter tahun & indeksasi, pencarian judul/penulis, dan tautan langsung DOI / Google Scholar. |
| `/publications/[id]` | **Detail Publikasi & Sitasi** | Metadata naskah lengkap, generator sitasi otomatis (format IEEE, APA, dan BibTeX) dengan tombol salin 1-klik, abstrak terformat rich text, kontribusi terapan, validasi peer-reviewed, dampak hilirisasi industri, serta integrasi konsultasi AI NARA. |
| `/news` | **Berita & Warta Laboratorium** | Siaran pers resmi, liputan kunjungan delegasi industri & pertahanan, pengumuman hibah riset, filter kategori, dan kartu ringkasan berita. |
| `/news/[slug]` | **Detail Berita & Artikel** | Pembaca artikel dwibahasa (ID/EN), banner hero melengkung asimetris dengan aksen garis konsentris, highlight box excerpt terformat rich text, dan naskah lengkap berita. |
| `/events` | **Program & Workshop Lab** | Desain tiket perforasi minimalis (*Ticket-style pass cards*) untuk seminar, workshop teknis, dan kuliah tamu dengan pelacak kuota kursi *real-time*. |
| `/programs/[id]` | **Detail Program & RSVP** | Agenda lengkap kegiatan, profil pemateri/mentor, detail venue luring/daring, formulir registrasi peserta, dan generator e-tiket ber-QR Code. |
| `/team` | **Struktur Tim & Peneliti** | Susunan Dewan Pengarah, Peneliti Utama (*Lead Researchers*), *Research Fellows*, dan asisten riset dengan grafik avatar standar (`profile_dev.png`). |
| `/team/[id]` | **Profil Lengkap Peneliti** | Biografi akademik, metrik Scopus/Scholar, tautan LinkedIn & GitHub, daftar publikasi yang terafiliasi, serta proyek riset yang dipimpin. |
| `/collaborate` | **Pengajuan Kerjasama & Magang** | Formulir digital pengajuan kemitraan industri, proyek BUMN, dan program magang mahasiswa dengan upload proposal PDF, pembuatan kode pelacak unik (`PROP-XXXX`), dan notifikasi email otomatis. |
| `/nara` | **NARA AI Portal** | Portal interaktif konsultasi kecerdasan buatan laboratorium berbasis Google Gemini dengan 4 mode spesialisasi dan kontrol input suara. |
| `/contact` | **Hubungi Kami** | Titik koordinat fisik laboratorium di Fakultas Ilmu Terapan Universitas Telkom, email resmi, jam operasional, integrasi peta Google Maps, dan formulir kirim pesan cepat. |

---

### 🔐 2. Keamanan & Autentikasi Modern (Security & Auth Suite)

- **FIDO2 / WebAuthn Biometric Passkey**: Mendukung login instan dan aman menggunakan TouchID, FaceID, Windows Hello, atau Kunci Keamanan Perangkat Keras FIDO2.
- **Autentikasi Kredensial Standar**: Login menggunakan Email & Password dengan enkripsi hash kuat `bcryptjs` dan proteksi JWT session cookie (`httpOnly`, `sameSite`, `secure`).
- **Gating Approval Akun**: Registrasi pengguna baru dilengkapi sistem verifikasi manual admin (*Account Approval Gating*) untuk menjaga integritas data riset.
- **Alur Pemulihan Sandi**: Fitur Lupa Sandi (`/forgot-password`) & Reset Sandi (`/reset-password`) aman berbasis token waktu terbatas via SMTP Email.
- **Profil Admin & Pengaturan Akun**: Pengaturan profil, pergantian kata sandi, dan pendaftaran Kunci Sandi Biometrik (*Register Passkey*) langsung dari tab akun dashboard.

---

### 🎛️ 3. Dashboard Admin & Pusat Kendali Laboratorium (`/dashboard/admin`)

Dashboard administrator dibangun dengan filosofi **TailAdmin inspired**, mengedepankan performa tinggi, navigasi halus, konsistensi warna gelap modern, dan **Skeleton Loading di seluruh halaman** (*Zero Cumulative Layout Shift*):

```
Dashboard Admin STAS-RG (12 Modul Kendali):
├── 1.  Metrik & Ringkasan      -> Statistik database real-time, grafik TRL, Scopus index, & health check
├── 2.  Proposal Kerjasama      -> Review proposal industri/magang, filter status, disposisi, & Ekspor XLSX
├── 3.  Proyek Riset Terapan    -> CRUD prototipe, Mil-Std, spesifikasi hardware, & toggle status beranda
├── 4.  Publikasi Ilmiah        -> CRUD Scopus/IEEE, DOI, BibTeX, & Rich Text Editor (Abstrak, Kontribusi, Dampak)
├── 5.  Berita & Warta Lab      -> CRUD artikel berita dwibahasa, cover upload, & Rich Text Editor (Excerpt & Isi)
├── 6.  Program & Workshop      -> CRUD event, kuota kursi, manajemen peserta, & Modal Scanner QR Absensi
├── 7.  Struktur Tim Peneliti   -> CRUD anggota tim, nomor urut tampil, jabatan, & profil akademik
├── 8.  Mitra & Afiliasi        -> CRUD logo mitra industri/BUMN & Rich Text Editor lingkup kerjasama
├── 9.  Konten Halaman Utama    -> Live Editor teks hero, statistik beranda, milestone sejarah, & kontak lab
├── 10. Log Email & Notifikasi  -> Monitoring status pengiriman email notifikasi SMTP & tes kirim email
├── 11. Manajemen Pengguna      -> Daftar akun, verifikasi persetujuan (ACC), perubahan role, & reset akses
└── 12. Akun & Keamanan         -> Profil administrator, ubah password, & pendaftaran Passkey Biometrik
```

#### Modul & Dialog Unggulan Dashboard:
1. **Rich Text Editor Terintegrasi (`RichTextEditor.tsx`)**:
   - Toolbar formatting lengkap: Bold, Italic, Underline, Strikethrough, Heading 1–3, Bullet List, Numbered List, Blockquote, Inline Code, Link Insertion, Clean Format, serta Undo/Redo.
   - Diterapkan pada seluruh input esensial: Deskripsi Program, Abstrak Publikasi, Kontribusi Keilmuan, Validasi Peer-Reviewed, Relevansi Hilirisasi Industri, Excerpt Berita, Konten Berita, dan Lingkup Kerjasama Mitra.
2. **Scanner QR Code Absensi Kamera Langsung (`EventQrScannerModal.tsx`)**:
   - Memanfaatkan library `html5-qrcode` untuk memindai tiket QR Code peserta acara secara instan melalui webcam/kamera smartphone guna validasi absensi *real-time*.
3. **Pencarian Global Instan (`AdminGlobalSearchModal.tsx`)**:
   - Pintasan keyboard `Ctrl + K` atau `Cmd + K` untuk mencari dan berpindah ke data riset, publikasi, proposal, tim, atau berita dari mana saja di dalam dashboard.
4. **Ekspor Data Proposal ke Spreadsheet (`xlsx`)**:
   - Mengunduh rekapitulasi data pengajuan kerjasama industri dan magang mahasiswa ke format Excel `.xlsx` atau `.csv` dengan sekali klik.

---

### 🤖 4. NARA AI (Navigation & Research Assistant)

**NARA** adalah asisten kecerdasan buatan resmi CoE STAS-RG yang ditenagai oleh **Google Gemini API** (`@google/genai`):

- **4 Mode Konsultasi Khusus**:
  1. *Profil Lab*: Visi, misi, sejarah pencapaian, sarana prasarana pengujian, dan fokus riset.
  2. *Riset & Inovasi*: Purwarupa pertahanan, Smart Mannequin, radar maritim, dan instrumentasi IoT.
  3. *Publikasi & Paten*: Makalah Scopus Q1, prosiding IEEE, indeks sitasi, dan hak cipta.
  4. *Kemitraan & Layanan*: Alur pengajuan kerjasama, pengujian perangkat di lab, dan program magang.
- **Interaksi Suara Dua Arah (STT & TTS)**:
  - *Speech-to-Text*: Pengenalan suara bahasa Indonesia/Inggris melalui Web Speech API.
  - *Text-to-Speech*: Sintesis suara natural untuk membacakan jawaban asisten.
- **Dukungan Analisis Multimodal**:
  - Unggah dan analisis dokumen PDF, dataset CSV, file teks, maupun foto skema sirkuit/diagram hardware riset.
- **Format Markdown Kaya**: Rendering format teks, tabel perbandingan, dan *code block* dengan tombol salin otomatis.

---

## 🎨 Sistem Desain: Modern Dark Soft UI

Platform menerapkan spesifikasi desain resmi yang didokumentasikan di [`docs/design.md`](docs/design.md) dan [`docs/design_admin.md`](docs/design_admin.md):

### 1. Palet 5-Warna Resmi (Strict 5-Color Palette)

| Token Semantik | Hex Code | Nama Warna | Peran Desain |
| :--- | :--- | :--- | :--- |
| **`primary`** | **`#0AB600`** | Vibrant Green | Aksen utama brand, tombol CTA primer, badge aktif, ring fokus input, indikator tab aktif |
| **`secondary`** | **`#166000`** | Dark Forest Green | State hover tombol primer, kedalaman kontras tinggi, border badge aksen |
| **`third`** | **`#416442`** | Sage / Olive Green | Garis batas (*subtle border*), teks keterangan halus, pembatas kartu |
| **`light`** | **`#FFFFFF`** | Pure White | Background kanvas mode terang, permukaan kartu light, teks putih pada mode gelap |
| **`dark`** | **`#000000`** | Pure Black | Background kanvas mode gelap, permukaan kartu dark, teks hitam pada mode terang |

### 2. Standar Geometri & Interaksi
- **Radius Tombol & Input**: `rounded-2xl` untuk kontrol input form, search box, dan action button.
- **Radius Kontainer Kartu & Modal**: `rounded-3xl` untuk wrapper kartu, tabel data, dan dialog modal.
- **Bentuk Asimetris Modern**: Sudut lengkung besar (`rounded-tr-[80px]`, `rounded-bl-[80px]`, `rounded-tl-[72px]`) pada banner hero dan CTA card.
- **Aksen Garis Konsentris**: Garis cincin lingkaran vektor dekoratif di seluruh banner hero halaman utama.
- **Bebas Shadow Berlebih (*Zero Blossom Shadows*)**: Elevasi taktil neumorphic lembut dengan border presisi 1px tanpa drop shadow bergradasi lebar.

---

## 🛠️ Arsitektur Teknologi & Dependensi

- **Framework Inti**: [Next.js 15.1.7 (App Router)](https://nextjs.org/) dengan compiler **Turbopack**
- **Library Antarmuka**: [React 19.0.0](https://react.dev/)
- **Bahasa Pemrograman**: [TypeScript 5.0](https://www.typescriptlang.org/)
- **Database ORM**: [Prisma ORM 6.4.1](https://www.prisma.io/) (Mendukung PostgreSQL dan SQLite)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) dengan `@tailwindcss/postcss`
- **Animasi & Transisi**: [Framer Motion 12](https://www.framer.com/motion/)
- **Ikonografi Vektor**: [Font Awesome 6 (Free Solid, Regular, Brands)](https://fontawesome.com/)
- **AI Engine**: Google Gemini API via `@google/genai`
- **Pemindai QR & Generator**: `html5-qrcode` & `qrcode`
- **Pengolah Spreadsheet**: `xlsx` (SheetJS)
- **Pengolah Dokumen PDF**: `pdf-lib`
- **Layanan Notifikasi Email**: `nodemailer`
- **Kriptografi & Sesi**: `bcryptjs`, `jsonwebtoken`
- **WebAuthn Passkey**: `@simplewebauthn/browser` & `@simplewebauthn/server`

---

## 📂 Struktur Direktori Repositori

```
stasrg_profile_official/
├── app/                              # Next.js App Router (Halaman & Endpoint API)
│   ├── api/                          # REST API Endpoints
│   │   ├── ai/chat/route.ts          # Endpoint Gemini NARA AI
│   │   ├── auth/                     # Endpoint Login, Register, Session, & Passkey
│   │   ├── collaborations/           # Endpoint Proposal & Ekspor XLSX
│   │   ├── events/                   # Endpoint Event, RSVP, & QR Check-in
│   │   ├── news/                     # Endpoint CRUD Berita
│   │   ├── partners/                 # Endpoint CRUD Mitra Industri
│   │   ├── publications/             # Endpoint CRUD Publikasi Ilmiah
│   │   ├── research/                 # Endpoint CRUD Proyek Riset
│   │   ├── site-settings/            # Endpoint Pengaturan Konten Web
│   │   ├── team/                     # Endpoint CRUD Tim Peneliti
│   │   └── users/                    # Endpoint Manajemen Akun & Approval
│   ├── (public pages)                # about, collaborate, contact, events, nara, news, etc.
│   ├── dashboard/                    # Multi-Role Workspace
│   │   ├── admin/page.tsx            # Pusat Kendali Administrator
│   │   ├── developer/page.tsx        # Dashboard Diagnostik Sistem
│   │   ├── researcher/page.tsx       # Workspace Peneliti
│   │   ├── student/page.tsx          # Workspace Mahasiswa/Magang
│   │   └── user/page.tsx             # Workspace Anggota Umum
│   ├── globals.css                   # Desain token, styling global, & utilitas CSS
│   └── layout.tsx                    # Root layout (Header, Footer, NARA Widget)
├── components/                       # Komponen UI Terstruktur & Reusable
│   ├── auth/                         # Layout autentikasi dengan split banner artwork
│   ├── dashboard/                    # Komponen Dashboard Admin
│   │   ├── DashboardLayout.tsx       # Sidebar, Topbar, Profile switcher
│   │   ├── admin/                    # Form views spesifik (Event, News, Publication, Partner, etc.)
│   │   ├── CollaborationProposalModal.tsx # Modal review proposal & disposisi
│   │   ├── EventParticipantModal.tsx # Modal manajemen peserta workshop
│   │   ├── EventQrScannerModal.tsx   # Modal scanner QR absensi kamera
│   │   └── AdminGlobalSearchModal.tsx# Modal pencarian cepat (Ctrl+K)
│   ├── elements/                     # UI Primitives & Widget
│   │   ├── AiChatWidget.tsx          # Widget mengambang NARA AI
│   │   ├── RichTextEditor.tsx        # Editor teks kaya terintegrasi
│   │   ├── CustomSelect.tsx          # Dropdown kustom bergaya dark soft UI
│   │   ├── ImageUploadInput.tsx      # Komponen upload & preview gambar
│   │   ├── SkeletonLoading.tsx       # Komponen skeleton loading bebas layout shift
│   │   └── ErrorDisplay.tsx          # Komponen tampilan error terpadu
│   ├── layout/                       # Komponen Navigasi Utama
│   │   ├── Header.tsx                # Sticky navbar responsif & menu mobile
│   │   ├── Footer.tsx                # Footer institusional standar
│   │   ├── LanguageToggle.tsx        # Sakelar bahasa dwibahasa ID/EN
│   │   └── ThemeToggle.tsx           # Sakelar mode terang/gelap
│   └── main/                         # Bagian-bagian halaman beranda
├── context/                          # State Management React Context
│   ├── AuthContext.tsx               # Status autentikasi pengguna & RBAC
│   ├── LanguageContext.tsx           # Provider multibahasa (ID/EN)
│   └── ModalContext.tsx              # Provider dialog modal & konfirmasi global
├── docs/                             # Dokumentasi Teknis & Panduan Desain
│   ├── design.md                     # Spesifikasi Desain Portal Publik
│   └── design_admin.md               # Spesifikasi Desain Dashboard Admin
├── prisma/                           # Skema Database & Migrasi
│   ├── schema.prisma                 # Definisi relasi database & model Prisma
│   └── seed.ts                       # Script pengisi data awal (*initial seeder*)
├── public/assets/                    # Aset Statis (Gambar, Ikon, Video Reel)
│   ├── images/                       # Logo STAS, avatar tim, maskot profile_cs
│   └── videos/v2.mp4                 # Video profil laboratorium
└── README.md                         # Dokumentasi Lengkap Proyek
```

---

## 🚀 Panduan Instalasi & Menjalankan Aplikasi

### Kebutuhan Lingkungan (Prerequisites)
- **Node.js**: Versi `v20.0.0` atau lebih baru
- **Package Manager**: `npm`, `pnpm`, atau `yarn`
- **Database**: PostgreSQL (direkomendasikan untuk produksi) atau SQLite (untuk pengujian cepat lokal)

### Langkah-langkah Setup:

1. **Clone repositori dan pasang seluruh dependensi**:
   ```bash
   git clone https://github.com/CoE-STAS-RG/stas-profile.git
   cd stas-profile
   npm install
   ```

2. **Konfigurasi Variabel Lingkungan (`.env`)**:
   Salin berkas `.env.example` menjadi `.env` pada direktori utama:
   ```bash
   cp .env.example .env
   ```
   Lengkapi variabel konfigurasi berikut:
   ```env
   # Koneksi Database (PostgreSQL / SQLite)
   DATABASE_URL="postgresql://postgres:postgres@localhost:5432/stasrg_profile?schema=public"

   # Secret Key JWT untuk Sesi Autentikasi
   JWT_SECRET="stas-rg-super-secret-jwt-key-2025-telkom-university"

   # URL Aplikasi
   NODE_ENV="development"
   NEXT_PUBLIC_APP_URL="http://localhost:3000"

   # Google Gemini API Key (Untuk NARA AI Assistant)
   GEMINI_API_KEY="your-google-gemini-api-key"

   # Konfigurasi SMTP Email (Untuk Pengiriman Notifikasi & Token Reset Password)
   SMTP_HOST="smtp.gmail.com"
   SMTP_PORT=587
   SMTP_USER="your-lab-email@telkomuniversity.ac.id"
   SMTP_PASS="your-app-specific-password"
   SMTP_FROM="CoE STAS-RG Telkom University <no-reply@stas.telkomuniversity.ac.id>"
   ```

3. **Inisialisasi & Pengisian Data Awal Database**:
   ```bash
   # Generate Prisma Client
   npm run db:generate

   # Terapkan skema ke database
   npm run db:push

   # Jalankan seeder data riset, publikasi, tim, dan akun admin awal
   npm run db:seed
   ```

4. **Jalankan Server Development**:
   ```bash
   npm run dev
   ```

5. **Akses Web Portal**:
   Buka peramban (*web browser*) dan arahkan ke [http://localhost:3000](http://localhost:3000).

---

## 📦 Daftar Perintah CLI (Available Scripts)

| Perintah | Deskripsi Perintah |
| :--- | :--- |
| `npm run dev` | Menjalankan Next.js development server dengan kompilasi cepat Turbopack. |
| `npm run build` | Melakukan *type check* dan kompilasi bundle produksi teroptimasi. |
| `npm run start` | Menjalankan server aplikasi pada mode produksi. |
| `npm run lint` | Menjalankan audit kualitas kode menggunakan ESLint. |
| `npm run db:generate` | Men-generate TypeScript types terbaru untuk Prisma Client. |
| `npm run db:push` | Mensinkronkan skema `schema.prisma` ke basis data aktif. |
| `npm run db:studio` | Membuka antarmuka grafis Prisma Studio GUI di browser (`localhost:5555`). |
| `npm run db:seed` | Mengisi data awal terverifikasi (proyek riset, publikasi Scopus, anggota tim, akun admin). |

---

## 🏛️ Akun Standar Administrator (Hasil Seeder)

Setelah menjalankan `npm run db:seed`, akun administrator lab siap digunakan untuk menguji dashboard:

- **URL Login**: [http://localhost:3000/login](http://localhost:3000/login)
- **Email**: `admin@stas.telkomuniversity.ac.id`
- **Kata Sandi**: `AdminSTAS2025!`
- **Role**: `ADMIN`

---

## 📄 Lisensi & Hak Cipta

© 2025–2026 **Center of Excellence for Smart Technology Applied Science (CoE STAS-RG)**  
Fakultas Ilmu Terapan, Universitas Telkom, Bandung, Jawa Barat, Indonesia.  
Seluruh hak cipta dilindungi undang-undang.
