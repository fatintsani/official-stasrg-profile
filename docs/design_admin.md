# 🛡️ STAS-RG Admin Dashboard Design System (`design_admin.md`)
> **Pusat Rekayasa & Standar Desain Antarmuka Dashboard Administrator**  
> *Center of Excellence — Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) Telkom University*

---

## 📑 Daftar Isi
1. [Filosofi & Prinsip Desain](#1-filosofi--prinsip-desain)
2. [Aturan Palet Warna (5-Color Strict Palette)](#2-aturan-palet-warna-5-color-strict-palette)
3. [Tipografi (Plus Jakarta Sans)](#3-tipografi-plus-jakarta-sans)
4. [Aturan Shadow & Kedalaman Elemen](#4-aturan-shadow--kedalaman-elemen)
5. [Standar Ikonografi (Ikon Vektor, Tanpa Emote)](#5-standar-ikonografi-ikon-vektor-tanpa-emote)
6. [Struktur Layout Dashboard (TailAdmin Inspired)](#6-struktur-layout-dashboard-tailadmin-inspired)
7. [Komponen Inti & Blueprint UI](#7-komponen-inti--blueprint-ui)
   - [7.1 Sidebar Navigation](#71-sidebar-navigation)
   - [7.2 Top Header & Navigation Bar](#72-top-header--navigation-bar)
   - [7.3 Metric & KPI Stat Cards](#73-metric--kpi-stat-cards)
   - [7.4 Target Achievement Gauge & Chart Cards](#74-target-achievement-gauge--chart-cards)
   - [7.5 Data Table & Management Grid](#75-data-table--management-grid)
   - [7.6 Forms & Input Fields](#76-forms--input-fields)
   - [7.7 Modal Dialogs](#77-modal-dialogs)
   - [7.8 Rich Text Editor Component](#78-rich-text-editor-component-richtexteditortsx)
8. [Sistem Skeleton Loading](#8-sistem-skeleton-loading)
9. [Status, Badges & Notification Badges](#9-status-badges--notification-badges)
10. [Panduan Implementasi Kode (Tailwind CSS Tokens)](#10-panduan-implementasi-kode-tailwind-css-tokens)

---

## 1. Filosofi & Prinsip Desain

Dashboard Administrator STAS-RG dirancang untuk menghadirkan pengalaman kontrol sistem laboratorium riset tingkat enterprise yang **presisi**, **cepat**, **modern**, dan **nyaman di mata**.

### Prinsip Utama:
* **Flat & Structured Surface**: Tampilan bersih dengan garis batas (*subtle borders*) datar tanpa efek elevasi berlebihan.
* **Button-Only Elevation**: Shadow **hanya** diizinkan pada tombol interaktif (CTA) untuk menegaskan kemampuan klik (*affordance*). Seluruh kartu, container, modal, dan tabel bebas dari drop shadow.
* **Vector Precision (Zero Emote)**: Tidak menggunakan karakter emoji Unicode. Seluruh indikator visual wajib menggunakan **FontAwesome SVG Icons** berbobot konsisten.
* **Fluid Responsiveness**: Layout adaptif mulai dari perangkat mobile layar kecil hingga monitor ultrawide workstation.
* **Skeleton-First UX**: Transisi pemuatan data tanpa layout shift (*zero Cumulative Layout Shift*) menggunakan animasi skeleton bergradasi halus.

---

## 2. Aturan Palet Warna (5-Color Strict Palette)

Dashboard mengadopsi sistem 5 warna resmi STAS-RG dengan variasi transparansi (*alpha channel*) terkontrol:

| Peran Warna | Hex Code | Deskripsi & Kegunaan |
| :--- | :--- | :--- |
| **Primary (Brand Accent)** | `#0AB600` | Aksen utama, tombol aktif, badge positif, border fokus, indikator aktif sidebar, link hover. |
| **Secondary (Deep Forest)** | `#166000` | State hover tombol primer, header aksen gelap, kontras tinggi. |
| **Third (Sage / Olive)** | `#416442` | Border sekunder, badge netral, teks sekunder kehijauan, garis divider halus. |
| **Light (Surface White)** | `#FFFFFF` | Background mode terang, teks utama mode gelap, background kartu light. |
| **Dark (Pure Black / Onyx)** | `#000000` | Background mode gelap, teks utama mode terang, surface background dark. |

### Color Tokens & Transparency Matrix:
```css
/* Mode Terang (Light Mode) */
--admin-bg: #FFFFFF;
--admin-surface: #FFFFFF;
--admin-surface-subtle: rgba(0, 0, 0, 0.03);
--admin-border: rgba(0, 0, 0, 0.08);
--admin-border-hover: rgba(10, 182, 0, 0.35);
--admin-text-main: #000000;
--admin-text-muted: rgba(0, 0, 0, 0.60);
--admin-text-dim: rgba(0, 0, 0, 0.40);

/* Mode Gelap (Dark Mode) */
--admin-bg-dark: #000000;
--admin-surface-dark: #000000;
--admin-surface-subtle-dark: rgba(255, 255, 255, 0.04);
--admin-border-dark: rgba(255, 255, 255, 0.10);
--admin-border-hover-dark: rgba(10, 182, 0, 0.50);
--admin-text-main-dark: #FFFFFF;
--admin-text-muted-dark: rgba(255, 255, 255, 0.65);
--admin-text-dim-dark: rgba(255, 255, 255, 0.40);

/* Primary Brand Variations */
--admin-primary: #0AB600;
--admin-primary-hover: #166000;
--admin-primary-soft: rgba(10, 182, 0, 0.10);
--admin-primary-border: rgba(10, 182, 0, 0.25);
```

---

## 3. Tipografi (Plus Jakarta Sans)

Font keluarga tunggal yang digunakan di seluruh dashboard admin adalah **Plus Jakarta Sans**.

```css
font-family: 'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif;
```

### Skala Hierarki Tipografi:
* **Display / Page Title**: `text-2xl` (24px) / `font-bold` (700) / `tracking-tight` (-0.025em)
* **Section Heading / Card Title**: `text-lg` (18px) – `text-xl` (20px) / `font-bold` (700)
* **Widget Subheading / Stat Label**: `text-xs` (12px) / `font-semibold` (600) / `tracking-wide` (0.025em)
* **Large Metric Numbers**: `text-2xl` (24px) – `text-3xl` (30px) / `font-extrabold` (800) / `tabular-nums`
* **Body Text**: `text-sm` (14px) / `font-normal` (400) atau `font-medium` (500) / `leading-relaxed`
* **Table Header / Badges / Micro Text**: `text-[11px]` (11px) – `text-xs` (12px) / `font-bold` (700) / `uppercase` (khusus badge & table head)

---

## 4. Aturan Shadow & Kedalaman Elemen

> ⚠️ **ATURAN WAJIB (STRICT RULE)**:  
> **DILARANG** menambahkan efek drop shadow (`box-shadow`, `shadow-sm`, `shadow-md`, `shadow-lg`, `shadow-xl`) pada **Container, Card, Sidebar, Header, Table, Modal, ataupun Badges**. Kedalaman tampilan dibangun secara flat melalui garis batas (`border`) dan kontras warna latar belakang.

### Shadow HANYA Diizinkan Pada Tombol Aksi (Buttons):
* **Primary Button**: `shadow-md shadow-[#0AB600]/20` (Hover: `hover:shadow-lg hover:shadow-[#0AB600]/30`)
* **Secondary / Danger Button**: `shadow-sm shadow-black/5 dark:shadow-none`
* **Card & Container**: `shadow-none border border-black/10 dark:border-white/10`

---

## 5. Standar Ikonografi (Ikon Vektor, Tanpa Emote)

Semua elemen grafis wajib menggunakan **FontAwesome Solid Icons (FAv6)** atau ikon SVG monokrom.

### Contoh Mapping Ikon Resmi:
| Kategori / Modul | Ikon FontAwesome | Class / Tag |
| :--- | :--- | :--- |
| **Ringkasan & Metrik** | `faShieldHalved` / `faChartPie` | `<FontAwesomeIcon icon={faShieldHalved} />` |
| **Pengajuan & Kerjasama** | `faHandshake` / `faFileContract` | `<FontAwesomeIcon icon={faHandshake} />` |
| **Proyek Riset** | `faFlask` / `faMicrochip` | `<FontAwesomeIcon icon={faFlask} />` |
| **Publikasi Ilmiah** | `faBookOpen` / `faScroll` | `<FontAwesomeIcon icon={faBookOpen} />` |
| **Berita & Pengumuman** | `faNewspaper` / `faBullhorn` | `<FontAwesomeIcon icon={faNewspaper} />` |
| **Program & Kalender Lab** | `faCalendarDays` / `faClock` | `<FontAwesomeIcon icon={faCalendarDays} />` |
| **Tim & Peneliti** | `faUsers` / `faUserTie` | `<FontAwesomeIcon icon={faUsers} />` |
| **Mitra Industri** | `faBuilding` / `faHandshakeAngle` | `<FontAwesomeIcon icon={faBuilding} />` |
| **Pengaturan Konten Web** | `faSliders` / `faGlobe` | `<FontAwesomeIcon icon={faSliders} />` |
| **Kelola Pengguna** | `faUserShield` / `faUsersGear` | `<FontAwesomeIcon icon={faUserShield} />` |
| **Profil & Passkey** | `faFingerprint` / `faKey` | `<FontAwesomeIcon icon={faFingerprint} />` |
| **Pencarian** | `faSearch` / `faMagnifyingGlass` | `<FontAwesomeIcon icon={faSearch} />` |
| **Notifikasi** | `faBell` | `<FontAwesomeIcon icon={faBell} />` |
| **Status Naik / Turun** | `faArrowTrendUp` / `faArrowTrendDown` | `<FontAwesomeIcon icon={faArrowTrendUp} />` |

---

## 6. Struktur Layout Dashboard (TailAdmin Inspired)

Layout mengadaptasi struktur administrative workspace multi-kolom yang ergonomis:

```
+-----------------------------------------------------------------------------------------------+
| SIDEBAR (280px Fixed)     | TOPBAR HEADER (Sticky 64px)                                       |
| [CoE STAS-RG Admin Logo]  | [Toggle] [Search Command Bar ⌘K]        [Theme] [Bell] [User Pill]|
|                           +-------------------------------------------------------------------+
| MENU                      | MAIN CONTENT AREA (Padded & Scrollable)                           |
| ▣ Metrik & Ringkasan      | +------------------------------------+--------------------------+ |
| ▣ Pengajuan Riset [4]     | | KPI CARD 1      | KPI CARD 2       | MONTHLY TARGET GAUGE     | |
| ▣ Proyek Riset            | | Rp 450M         | 28 Publikasi     | (●) 75.55% Target Selesai| |
| ▣ Publikasi Ilmiah        | | ↑ +11.01%       | ↓ -2.4%          | Target: 100%             | |
|                           | +-----------------+------------------+--------------------------+ |
| KONTEN & MEDIA            | | MONTHLY ACTIVITY / SALES BAR CHART                            | |
| ▣ Berita & Artikel [NEW]  | | [Jan] [Feb] [Mar] [Apr] [May] [Jun]...                        | |
| ▣ Program & Agenda Lab    | +---------------------------------------------------------------+ |
|                           | | DATA MANAGEMENT TABLE (Search, Filters, Rows, Actions)        | |
| PENGATURAN & AKUN         | |                                                               | |
| ▣ Profil & Passkey (FIDO2)| +---------------------------------------------------------------+ |
| ▣ Kelola Pengguna         |                                                                   |
|                           |                                                                   |
| [Admin Profile Mini Card] | FOOTER: CoE STAS-RG © 2026 Telkom University                     |
+-----------------------------------------------------------------------------------------------+
```

---

## 7. Komponen Inti & Blueprint UI

### 7.1 Sidebar Navigation
* **Lebar**: `w-72` (288px) di desktop, drawer sliding di mobile.
* **Gaya**: Background `#FFFFFF` (Dark: `#000000`), border kanan `border-r border-black/10 dark:border-white/10`.
* **Kategori Group Header**: Teks huruf kapital `text-[10px] font-extrabold tracking-widest text-[#000000]/40 dark:text-[#FFFFFF]/40 px-3 mb-2`.
* **Item Menu Navigasi**:
  * **Default State**: `text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl`
  * **Active State**: `bg-[#0AB600] text-[#FFFFFF] font-bold rounded-2xl shadow-sm shadow-[#0AB600]/25`
  * **Badge Pill ("NEW" / Count)**: `px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0AB600]/15 text-[#0AB600] border border-[#0AB600]/30`

```tsx
// Contoh Item Menu Sidebar
<button
  onClick={() => setActiveTab("research")}
  className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-semibold transition-all ${
    activeTab === "research"
      ? "bg-[#0AB600] text-[#FFFFFF] font-bold"
      : "text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5"
  }`}
>
  <div className="flex items-center gap-3">
    <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
    <span>Kelola Proyek Riset</span>
  </div>
  <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-white/20 text-white">
    15+
  </span>
</button>
```

---

### 7.2 Top Header & Navigation Bar
* **Tinggi**: `h-16` (64px) sticky top dengan backdrop blur `backdrop-blur-md bg-white/80 dark:bg-black/80 border-b border-black/10 dark:border-white/10`.
* **Komponen**:
  1. **Sidebar Toggle Button**: Icon `faBarsStaggered` dengan rounded pill.
  2. **Search Command Bar**: Input dengan ikon `faSearch` dan shortcut badge `⌘K` / `Ctrl+K`.
  3. **Theme Switcher**: Tombol toggle ikon `faSun` / `faMoon`.
  4. **Notification Center**: Ikon `faBell` dengan titik merah/hijau unread (`w-2 h-2 rounded-full bg-[#0AB600]`).
  5. **User Profile Capsule**: Foto avatar, nama admin, badge `Admin Lab`, dan dropdown chevron.

```tsx
// Contoh Search Bar di Header
<div className="relative w-72 sm:w-96">
  <FontAwesomeIcon icon={faSearch} className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#000000]/40 dark:text-[#FFFFFF]/40" />
  <input
    type="text"
    placeholder="Cari data riset, publikasi, proposal... (⌘K)"
    className="w-full pl-9 pr-12 py-2 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
  />
  <kbd className="absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 text-[10px] font-bold font-mono bg-black/10 dark:bg-white/10 text-[#000000]/60 dark:text-[#FFFFFF]/60 rounded-md border border-black/10 dark:border-white/10">
    ⌘K
  </kbd>
</div>
```

---

### 7.3 Metric & KPI Stat Cards
* **Struktur**: Card `bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-5 sm:p-6`.
* **Isi**:
  * Baris atas: Ikon dalam kotak aksen `w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center`.
  * Label: `text-xs font-semibold text-[#000000]/60 dark:text-[#FFFFFF]/60`.
  * Nilai Metrik: `text-2xl sm:text-3xl font-extrabold text-[#000000] dark:text-[#FFFFFF] tracking-tight`.
  * Tren Delta: Pill hijau `text-[#0AB600] bg-[#0AB600]/10` dengan ikon panah naik `faArrowTrendUp`.

```tsx
// Blueprint Stat Card
<div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
  <div className="flex items-center justify-between mb-3">
    <span className="text-xs font-semibold text-[#000000]/60 dark:text-[#FFFFFF]/60">
      Total Pengajuan Riset
    </span>
    <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
      <FontAwesomeIcon icon={faHandshake} className="w-4 h-4" />
    </div>
  </div>
  
  <div className="flex items-baseline justify-between gap-2">
    <h3 className="text-2xl sm:text-3xl font-extrabold text-[#000000] dark:text-[#FFFFFF]">
      3,782
    </h3>
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#0AB600]/10 text-[#0AB600]">
      <FontAwesomeIcon icon={faArrowTrendUp} className="w-2.5 h-2.5" />
      <span>+11.01%</span>
    </span>
  </div>
</div>
```

---

### 7.4 Target Achievement Gauge & Chart Cards
* **Half Gauge / Circular Progress**:
  * Representasi persentase capaian target bulanan/tahunan (misal: Capaian Riset 75.55%).
  * Border busur melengkung menggunakan aksen `#0AB600` dengan track netral `rgba(0,0,0,0.06)` / `rgba(255,255,255,0.08)`.
* **Activity / Bar Chart Card**:
  * Filter Interval: Tab pilihan interval ("Bulanan", "Kuartal", "Tahunan") + Date Range Selector.
  * Bar Grafik: Batang vertikal berwarna `#0AB600` dengan rounded top `rounded-t-lg`.

---

### 7.5 Data Table & Management Grid
* **Wrapper**: `border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden bg-white dark:bg-[#000000]`.
* **Table Header (`<thead>`)**:
  * `bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10`
  * `text-[11px] font-bold uppercase tracking-wider text-[#000000]/60 dark:text-[#FFFFFF]/60`
* **Table Body (`<tbody>`)**:
  * `divide-y divide-black/5 dark:divide-white/5`
  * Row Hover: `hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors`
* **Action Buttons**:
  * Tombol aksi mini: `p-2 rounded-xl bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 transition-colors`

---

### 7.6 Forms & Input Fields
* **Input, Select & Textarea**:
  * `w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-[#000000] dark:text-[#FFFFFF]`
  * Focus: `focus:outline-none focus:border-[#0AB600] focus:ring-1 focus:ring-[#0AB600]/30`
* **Label**:
  * `block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5`
* **Helper Text**:
  * `text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 mt-1`

---

### 7.7 Modal Dialogs
* **Backdrop**: `fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4`.
* **Dialog Container**: `bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl max-w-xl w-full p-6 sm:p-8 shadow-none`.
* **Header**: Judul bold dengan tombol close `p-2 rounded-xl text-[#000000]/50 hover:bg-black/5`.
* **Footer Action**: Baris tombol batal (ghost/secondary) dan tombol simpan (primary dengan shadow `#0AB600`).

---

### 7.8 Rich Text Editor Component (`RichTextEditor.tsx`)
* **Struktur**: Container editor terpadu dengan toolbar tombol formatting di bagian atas dan area editing `contentEditable` di bagian bawah.
* **Toolbar Controls**:
  * *Teks Style*: Bold (`faBold`), Italic (`faItalic`), Underline (`faUnderline`), Strikethrough (`faStrikethrough`).
  * *Heading & Struktur*: H1, H2, H3, Blockquote (`faQuoteLeft`), Code (`faCode`).
  * *Daftar List*: Bullet List (`faListUl`), Numbered List (`faListOl`).
  * *Interaktivitas*: Insert Link (`faLink`), Clear Formatting (`faRemoveFormat`), Undo (`faRotateLeft`), Redo (`faRotateRight`).
* **Styling Tokens**:
  * Container: `border border-black/10 dark:border-white/15 rounded-2xl overflow-hidden bg-white dark:bg-black focus-within:border-[#0AB600]`
  * Toolbar: `flex flex-wrap items-center gap-1 p-2 border-b border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03]`
  * Toolbar Button: `p-1.5 px-2 rounded-lg text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-black/5 dark:hover:bg-white/10 transition-colors`
  * Active Button: `bg-[#0AB600]/15 text-[#0AB600]`
  * Editor Surface: `p-3.5 text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none min-h-[140px] prose prose-xs dark:prose-invert max-w-none`

---

## 8. Sistem Skeleton Loading

Untuk menjamin antarmuka terlihat mulus saat proses fetch data asynchronous berlangsung, gunakan pola **Skeleton Loading** berbasis kelas `animate-pulse` dan geometri `rounded-2xl` / `rounded-3xl`:

### 8.1 Blueprint Skeleton Stat Card
```tsx
export function StatCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-5 sm:p-6 animate-pulse space-y-4">
      <div className="flex items-center justify-between">
        <div className="h-3 w-28 bg-black/10 dark:bg-white/10 rounded-md" />
        <div className="w-9 h-9 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>
      <div className="flex items-baseline justify-between gap-2 pt-2">
        <div className="h-8 w-24 bg-black/10 dark:bg-white/10 rounded-xl" />
        <div className="h-4 w-14 bg-black/10 dark:bg-white/10 rounded-full" />
      </div>
    </div>
  );
}
```

### 8.2 Blueprint Skeleton Data Table
```tsx
export function TableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div className="border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden bg-white dark:bg-[#000000] animate-pulse">
      {/* Table Head Skeleton */}
      <div className="h-11 bg-black/5 dark:bg-white/5 border-b border-black/10 dark:border-white/10 px-6 flex items-center gap-4">
        <div className="h-3 w-1/4 bg-black/10 dark:bg-white/10 rounded-md" />
        <div className="h-3 w-1/4 bg-black/10 dark:bg-white/10 rounded-md" />
        <div className="h-3 w-1/4 bg-black/10 dark:bg-white/10 rounded-md" />
        <div className="h-3 w-1/4 bg-black/10 dark:bg-white/10 rounded-md" />
      </div>
      
      {/* Table Rows Skeleton */}
      <div className="divide-y divide-black/5 dark:divide-white/5">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="p-4 sm:px-6 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-1/3">
              <div className="w-9 h-9 rounded-2xl bg-black/10 dark:bg-white/10 shrink-0" />
              <div className="space-y-1.5 w-full">
                <div className="h-3.5 w-3/4 bg-black/10 dark:bg-white/10 rounded-md" />
                <div className="h-2.5 w-1/2 bg-black/10 dark:bg-white/10 rounded-md" />
              </div>
            </div>
            <div className="h-3 w-20 bg-black/10 dark:bg-white/10 rounded-md" />
            <div className="h-5 w-16 bg-black/10 dark:bg-white/10 rounded-full" />
            <div className="flex gap-2">
              <div className="w-7 h-7 rounded-xl bg-black/10 dark:bg-white/10" />
              <div className="w-7 h-7 rounded-xl bg-black/10 dark:bg-white/10" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
```

### 8.3 Blueprint Skeleton Chart / Gauge
```tsx
export function ChartCardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 animate-pulse space-y-6">
      <div className="flex items-center justify-between">
        <div className="space-y-2">
          <div className="h-4 w-36 bg-black/10 dark:bg-white/10 rounded-md" />
          <div className="h-3 w-56 bg-black/10 dark:bg-white/10 rounded-md" />
        </div>
        <div className="h-8 w-48 bg-black/10 dark:bg-white/10 rounded-2xl" />
      </div>
      <div className="h-56 bg-black/5 dark:bg-white/5 rounded-2xl flex items-end justify-between p-4 gap-2">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="w-full bg-black/10 dark:bg-white/10 rounded-t-lg"
            style={{ height: `${20 + (i * 7) % 80}%` }}
          />
        ))}
      </div>
    </div>
  );
}
```

---

## 9. Status, Badges & Notification Badges

Semua status sistem diekspresikan dengan badge konsisten tanpa emote:

| Tipe Status | Label Standar | Kelas Tailwind | Ikon Rekomendasi |
| :--- | :--- | :--- | :--- |
| **Disetujui / Aktif** | `APPROVED` / `Aktif` | `bg-[#0AB600]/15 text-[#0AB600] border-[#0AB600]/30` | `faCheckCircle` |
| **Dalam Tinjauan** | `UNDER_REVIEW` | `bg-[#416442]/20 text-[#416442] dark:text-[#0AB600] border-[#416442]/30` | `faClock` |
| **Diajukan Baru** | `SUBMITTED` / `NEW` | `bg-blue-500/10 text-blue-600 dark:text-blue-400 border-blue-500/20` | `faInbox` |
| **Ditolak / Nonaktif** | `REJECTED` / `Nonaktif`| `bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20` | `faCircleXmark` |
| **Peran Administrator**| `Admin Laboratorium` | `bg-[#0AB600]/15 text-[#0AB600] border-[#0AB600]/30` | `faUserShield` |
| **Biometrik Passkey** | `Passkey FIDO2` | `bg-[#0AB600]/20 text-[#0AB600] border-[#0AB600]/40` | `faFingerprint` |

---

## 10. Panduan Implementasi Kode (Tailwind CSS Tokens)

Gunakan utilitas resmi berikut saat membangun atau merefaktor komponen admin:

```tsx
// 1. Kartu Container Standar
const cardClass = "bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8";

// 2. Tombol Aksi Utama (Hanya ini yang memiliki shadow)
const primaryBtnClass = "px-5 py-2.5 bg-[#0AB600] hover:bg-[#166000] text-[#FFFFFF] rounded-2xl text-xs font-bold transition-all shadow-md shadow-[#0AB600]/20 hover:shadow-lg hover:shadow-[#0AB600]/30 flex items-center gap-2 cursor-pointer disabled:opacity-50";

// 3. Tombol Aksi Sekunder (Tanpa shadow)
const secondaryBtnClass = "px-4 py-2.5 bg-black/5 hover:bg-black/10 dark:bg-white/5 dark:hover:bg-white/10 text-[#000000] dark:text-[#FFFFFF] rounded-2xl text-xs font-semibold border border-black/10 dark:border-white/10 transition-colors flex items-center gap-2 cursor-pointer";

// 4. Input Form Standar
const inputClass = "w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-xs text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 focus:outline-none focus:border-[#0AB600]";
```

---
*Dokumen ini merupakan standar baku resmi desain modul Administrator CoE STAS-RG Telkom University.*
