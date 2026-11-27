export interface LegalSection {
  id: string;
  number: string;
  title: string;
  badge?: string;
  summary: string;
  content: string[];
  subsections?: {
    subtitle: string;
    points: string[];
  }[];
  callout?: {
    type: "info" | "warning" | "security" | "success";
    title: string;
    message: string;
  };
}

export interface LegalDocument {
  id: "privacy" | "terms" | "ethics";
  title: string;
  badge: string;
  description: string;
  effectiveDate: string;
  lastUpdated: string;
  version: string;
  sections: LegalSection[];
}

export const legalDataId: Record<"privacy" | "terms" | "ethics", LegalDocument> = {
  privacy: {
    id: "privacy",
    title: "Kebijakan Privasi Portal STAS-RG",
    badge: "Pelindungan Data Pribadi • UU No. 27/2022",
    description:
      "Kebijakan ini menjelaskan bagaimana Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) Universitas Telkom mengumpulkan, menggunakan, menyimpan, memproses, dan melindungi data pribadi Anda saat mengakses portal web, mendaftar event lab, atau menggunakan layanan riset.",
    effectiveDate: "01 Januari 2024",
    lastUpdated: "06 Oktober 2026",
    version: "v0.1.0 (Resmi)",
    sections: [
      {
        id: "landasan-hukum",
        number: "01",
        title: "Landasan Hukum & Prinsip Pelindungan Data",
        badge: "Kepatuhan Regulasi",
        summary:
          "Pengelolaan data pribadi di CoE STAS-RG tunduk pada peraturan perundang-undangan Republik Indonesia dan standar etika universitas.",
        content: [
          "Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Fakultas Ilmu Terapan, Universitas Telkom berkomitmen penuh menjaga privasi dan kerahasiaan data pengguna.",
          "Pemrosesan data pribadi berlandaskan pada Undang-Undang Republik Indonesia Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (UU PDP), Peraturan Menteri Pendidikan, Kebudayaan, Riset, dan Teknologi, serta Peraturan Rektor Universitas Telkom terkait Tata Kelola Data dan Sistem Informasi.",
          "Kami menerapkan prinsip keabsahan, kejelasan tujuan, relevansi, akurasi, pembatasan penyimpanan, integritas, dan akuntabilitas dalam setiap siklus pemrosesan data.",
        ],
        callout: {
          type: "info",
          title: "Komitmen Transparansi",
          message:
            "Kami tidak pernah menjual, menyewakan, atau memperdagangkan data pribadi Anda kepada pihak ketiga untuk kepentingan komersial tanpa persetujuan eksplisit.",
        },
      },
      {
        id: "kategori-data",
        number: "02",
        title: "Kategori Data Pribadi yang Kami Kumpulkan",
        badge: "Data Collection",
        summary:
          "Rincian jenis data yang dikumpulkan berdasarkan kategori pengguna (peserta event publik, mahasiswa riset, periset, dan mitra).",
        content: [
          "Kami hanya mengumpulkan data yang relevan dan dibutuhkan untuk menjalankan operasional laboratorium, administrasi kegiatan, dan kolaborasi riset.",
        ],
        subsections: [
          {
            subtitle: "A. Data Akun & Identitas Dasar",
            points: [
              "Nama lengkap, alamat email aktif, username unik, dan kata sandi terenkripsi (hash).",
              "Nomor Induk Mahasiswa (NIM) atau Nomor Induk Pegawai (NIP) bagi sivitas akademika Universitas Telkom.",
              "Program studi, fakultas, atau nama instansi/perusahaan asal.",
              "Nomor kontak seluler/WhatsApp untuk keperluan koordinasi kegiatan dan verifikasi akun.",
            ],
          },
          {
            subtitle: "B. Data Partisipasi Event & Tiket Seminar",
            points: [
              "Riwayat pendaftaran acara (Open Mind, lokakarya hardware, seminar pertahanan, pelatihan SCM).",
              "Kode QR tiket pendaftaran, log waktu presensi kehadiran langsung di lokasi lab atau daring.",
              "Riwayat penerbitan dan unduhan Sertifikat Digital Terverifikasi.",
            ],
          },
          {
            subtitle: "C. Data Log Riset & Kolaborasi (Khusus Peneliti/Mahasiswa)",
            points: [
              "Logbook eksperimen laboratorium, proposal penelitian bersama, dan berkas draft publikasi.",
              "Log telemetri perangkat prototipe IoT (CAN-Bus, LoRa, sensor node) yang terhubung ke dashboard pengujian.",
              "Catatan akses fisik dan daring ke fasilitas lab (Anechoic Chamber, Edge-AI Bench).",
            ],
          },
          {
            subtitle: "D. Data Teknis & Log Perangkat",
            points: [
              "Alamat Protokol Internet (IP Address), jenis peramban (browser), sistem operasi, dan waktu akses.",
              "Informasi cookie sesi untuk menjaga status autentikasi dan preferensi antarmuka (tema & bahasa).",
            ],
          },
        ],
      },
      {
        id: "tujuan-pemrosesan",
        number: "03",
        title: "Tujuan Pemrosesan & Penggunaan Data",
        badge: "Tujuan Penggunaan",
        summary:
          "Bagaimana kami memanfaatkan informasi yang dikumpulkan untuk mendukung ekosistem penelitian dan pelayanan.",
        content: [
          "Setiap data yang dihimpun digunakan secara terukur untuk tujuan-tujuan berikut:",
        ],
        subsections: [
          {
            subtitle: "Operasional Portal & Autentikasi",
            points: [
              "Memverifikasi identitas pengguna dan mengelola hak akses berdasarkan peran (Public, Student, Researcher, Admin).",
              "Mengirimkan kode OTP (One-Time Password) dan instruksi pemulihan kata sandi melalui surel resmi.",
            ],
          },
          {
            subtitle: "Penyelenggaraan Program Laboratorium",
            points: [
              "Memproses reservasi tiket, validasi check-in pemindaian QR di lokasi acara, dan kapasitas ruangan.",
              "Menerbitkan e-sertifikat resmi ber-QR verifikasi yang dapat diverifikasi keasliannya oleh institusi terkait.",
            ],
          },
          {
            subtitle: "Pelaporan Kinerja & Akuntabilitas NTF",
            points: [
              "Menyusun laporan capaian kinerja Non-Tuition Fee (NTF), Research Income, dan rekapitulasi luaran riset untuk Fakultas Ilmu Terapan dan Universitas Telkom secara teragregasi.",
              "Dokumentasi kemitraan strategis dengan BUMN (PT Pindad, PT Bio Farma, PT Len Industri) dan instansi pemerintah.",
            ],
          },
        ],
      },
      {
        id: "keamanan-data",
        number: "04",
        title: "Standar Keamanan, Enkripsi & Penyimpanan",
        badge: "Keamanan Sistem",
        summary:
          "Arsitektur keamanan teknis dan organisasi yang diterapkan untuk melindungi aset data dari akses tidak sah.",
        content: [
          "Keamanan informasi adalah pilar fundamental dalam ekosistem riset terapan STAS-RG. Kami mengimplementasikan standar keamanan berlapis:",
          "1. **Enkripsi Transit & Istirahat**: Semua komunikasi data melalui portal dienkripsi menggunakan protokol TLS 1.3 / HTTPS dengan cipher modern. Kata sandi akun disimpan menggunakan algoritma hashing satu arah (Bcrypt dengan salt factor kuat).",
          "2. **Pemisahan Hak Akses (RBAC)**: Pembatasan akses berbasis peran (Role-Based Access Control) yang ketat. Hanya personel laboratorium terotorisasi yang dapat melihat data spesifik sesuai mandat tugasnya.",
          "3. **Isolasi Data Riset Strategis**: Data pengujian alutsista, prototipe pertahanan militer, dan paten yang terikat perjanjian kerahasiaan (NDA) disimpan di repositori terisolasi dengan kontrol kunci kriptografis terpisah.",
          "4. **Audit & Log Keamanan**: Setiap aktivitas sistem dan percobaan akses yang mencurigakan dicatat secara otomatis dalam sistem audit log.",
        ],
        callout: {
          type: "security",
          title: "Perlindungan Data Alutsista & Rahasia Industri",
          message:
            "Data prototipe bersama mitra strategis (PT Pindad, PT Bio Farma) tunduk pada klausul Non-Disclosure Agreement (NDA) ketat dan tidak dapat diakses publik.",
        },
      },
      {
        id: "berbagi-data",
        number: "05",
        title: "Pengungkapan & Pembagian Data ke Pihak Ketiga",
        badge: "Data Sharing",
        summary:
          "Batasan tegas kapan dan kepada siapa data dapat dibagikan secara sah.",
        content: [
          "CoE STAS-RG tidak membagikan data pribadi Anda kepada entitas eksternal di luar ketentuan berikut:",
          "1. **Unit Terkait Universitas Telkom**: Bagian akademik, keuangan, dan dekanat FIT untuk keperluan verifikasi status mahasiswa/dosen dan pelaporan Tridharma Perguruan Tinggi.",
          "2. **Penyedia Layanan Infrastruktur**: Penyedia server hosting cloud, penyedia layanan pengiriman email transaksi (SMTP), yang terikat kontrak kepatuhan privasi (Data Processing Agreement).",
          "3. **Kepatuhan Hukum & Regulasi**: Apabila diwajibkan oleh perintah pengadilan yang sah, kepolisian, atau instansi penegak hukum berwenang sesuai undang-undang Republik Indonesia.",
        ],
      },
      {
        id: "cookies-pelacak",
        number: "06",
        title: "Penggunaan Cookies & Penyimpanan Lokal",
        badge: "Cookie Policy",
        summary:
          "Pemanfaatan cookies dan local storage untuk performa, navigasi, dan preferensi antarmuka pengguna.",
        content: [
          "Portal kami menggunakan sejumlah kecil cookie dan penyimpanan lokal (localStorage/sessionStorage) peramban untuk tujuan fungsional:",
          "• **Cookie Esensial**: Digunakan untuk menyimpan token sesi autentikasi pengguna agar Anda tetap terhubung secara aman.",
          "• **Cookie Preferensi**: Menyimpan pilihan bahasa antarmuka (Bahasa Indonesia / English) dan pengaturan tema tampilan (Light Mode / Dark Mode).",
          "• **Cookie Aksesibilitas**: Menyimpan konfigurasi kontras tinggi, ukuran font, dan mode bantuan disabilitas pada widget aksesibilitas.",
          "Anda dapat mengatur peramban Anda untuk menolak semua cookies, namun beberapa fitur portal (seperti login dan pendaftaran) mungkin tidak berfungsi dengan optimal.",
        ],
      },
      {
        id: "hak-pengguna",
        number: "07",
        title: "Hak-Hak Pemilik Data Pribadi",
        badge: "Hak Subjek Data",
        summary:
          "Hak-hak Anda sebagai pemilik data berdasarkan UU PDP No. 27 Tahun 2022.",
        content: [
          "Sesuai dengan ketentuan perundangan yang berlaku, Anda memiliki hak-hak berikut terkait data pribadi Anda:",
        ],
        subsections: [
          {
            subtitle: "Daftar Hak Subjek Data:",
            points: [
              "**Hak Akses & Informasi**: Berhak mengetahui data pribadi apa saja yang kami simpan dan tujuan pemrosesannya.",
              "**Hak Koreksi & Pembaruan**: Berhak memperbarui atau membetulkan data pribadi yang tidak akurat melalui menu Profil atau pengajuan ke admin.",
              "**Hak Penghapusan (Right to Erasure)**: Berhak meminta penghapusan data akun dan histori partisipasi yang tidak lagi relevan dengan kewajiban hukum/arsip universitas.",
              "**Hak Penarikan Persetujuan**: Berhak menarik kembali izin pemrosesan data tertentu sewaktu-waktu.",
              "**Hak Portabilitas Data**: Berhak memperoleh salinan data profil Anda dalam format terstruktur yang lazim digunakan.",
            ],
          },
        ],
      },
      {
        id: "retensi-penyimpanan",
        number: "08",
        title: "Masa Retensi & Pemusnahan Data",
        badge: "Data Retention",
        summary:
          "Kebijakan jangka waktu penyimpanan data sebelum dihapus atau dianonimkan.",
        content: [
          "Data akun aktif disimpan selama akun masih digunakan dan terdaftar di portal STAS-RG.",
          "Data tiket dan sertifikat kegiatan disimpan setidaknya selama 5 (lima) tahun untuk keperluan validasi keaslian sertifikat digital oleh institusi publik atau pemberi kerja.",
          "Data logbook riset dan paten disimpan sesuai dengan pedoman retensi arsip ilmiah Universitas Telkom dan Direktorat Jenderal Kekayaan Intelektual (DJKI).",
          "Setelah masa retensi berakhir atau atas permintaan sah penghapusan akun, data akan dihapus secara permanen atau dianonimkan untuk keperluan statistik akademis.",
        ],
      },
      {
        id: "kontak-dpo",
        number: "09",
        title: "Kontak Tim Pelindung Data & Pertanyaan",
        badge: "Bantuan & DPO",
        summary:
          "Saluran komunikasi resmi untuk pengajuan pertanyaan, keluhan, atau pelaksanaan hak data pribadi Anda.",
        content: [
          "Jika Anda memiliki pertanyaan mengenai Kebijakan Privasi ini, ingin memperbarui data, atau ingin mengajukan permohonan terkait data pribadi Anda, silakan hubungi tim kami:",
          "• **Pusat Riset**: Center of Excellence STAS-RG, Fakultas Ilmu Terapan, Universitas Telkom",
          "• **Alamat Kantor**: Gedung Selaru Lt. 2, Jl. Telekomunikasi No. 1, Terusan Buahbatu, Bandung 40257, Jawa Barat, Indonesia",
          "• **Email Koordinasi**: stasrg@telkomuniversity.ac.id",
          "• **Telepon**: +62 (22) 756-4108 (Jam operasional: Senin - Jumat, 08:30 - 17:00 WIB)",
        ],
        callout: {
          type: "success",
          title: "Waktu Tanggap Permohonan Data",
          message:
            "Tim verifikator kami akan menanggapi setiap permohonan resmi hak data dalam waktu maksimal 3x24 jam kerja.",
        },
      },
    ],
  },
  terms: {
    id: "terms",
    title: "Ketentuan Layanan Portal STAS-RG",
    badge: "Syarat & Ketentuan Penggunaan Layanan",
    description:
      "Ketentuan Layanan ini mengatur penggunaan portal resmi Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) Universitas Telkom. Dengan mengakses portal atau mendaftarkan akun, Anda menyetujui seluruh ketentuan yang tercantum di sini.",
    effectiveDate: "01 Januari 2024",
    lastUpdated: "06 Oktober 2026",
    version: "v0.1.0 (Resmi)",
    sections: [
      {
        id: "penerimaan-ketentuan",
        number: "01",
        title: "Penerimaan Ketentuan & Perubahan Layanan",
        badge: "Persetujuan",
        summary:
          "Kewajiban kepatuhan bagi setiap pengunjung dan pemegang akun di portal STAS-RG.",
        content: [
          "Selamat datang di Portal Resmi Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Fakultas Ilmu Terapan, Universitas Telkom.",
          "Dengan mendaftar, mengakses, atau menggunakan layanan di situs ini (termasuk pendaftaran event, akses repositori riset, input data logbook, dan pengunduhan sertifikat), Anda menyatakan telah membaca, memahami, dan menyetujui untuk terikat dengan Ketentuan Layanan ini beserta Kebijakan Privasi kami.",
          "CoE STAS-RG berhak memperbarui atau memodifikasi Ketentuan Layanan sewaktu-waktu sesuai perkembangan operasional dan regulasi. Pembaruan signifikan akan diumumkan melalui portal atau surel terdaftar.",
        ],
      },
      {
        id: "kelayakan-akun",
        number: "02",
        title: "Kelayakan Pengguna & Keamanan Akun",
        badge: "Registrasi & Akun",
        summary:
          "Ketentuan pendaftaran akun, verifikasi data, dan tanggung jawab atas kredensial masuk.",
        content: [
          "Layanan portal ini dapat digunakan oleh sivitas akademika Universitas Telkom, periset luar, peserta workshop, serta masyarakat umum yang memenuhi kriteria.",
        ],
        subsections: [
          {
            subtitle: "Kewajiban Pemilik Akun:",
            points: [
              "Memberikan informasi identitas yang akurat, jujur, lengkap, dan terkini saat proses registrasi.",
              "Menjaga kerahasiaan kata sandi dan kode verifikasi OTP yang dikirimkan ke email Anda.",
              "Bertanggung jawab penuh atas segala aktivitas yang terjadi di bawah akun Anda.",
              "Segera memberitahu pengelola laboratorium apabila mendeteksi adanya penggunaan akun tanpa izin atau insiden keamanan lainnya.",
            ],
          },
          {
            subtitle: "Larangan Keras Terkait Akun:",
            points: [
              "Dilarang membuat akun dengan identitas palsu atau berpura-pura menjadi orang lain / institusi lain.",
              "Dilarang meminjamkan, menjual, atau mengalihkan akun peneliti kepada pihak luar yang tidak terdaftar.",
              "Dilarang mencoba memanipulasi hak akses atau meretas sistem otentikasi portal.",
            ],
          },
        ],
        callout: {
          type: "warning",
          title: "Keamanan Kredensial SSO & Akun",
          message:
            "Pengelola lab tidak akan pernah meminta kata sandi Anda melalui telepon, chat, atau pesan pribadi. Jangan pernah membagikan kredensial login kepada siapa pun.",
        },
      },
      {
        id: "hak-kekayaan-intelektual",
        number: "03",
        title: "Hak Kekayaan Intelektual (HKI) & Hak Cipta",
        badge: "HKI & Hak Cipta",
        summary:
          "Kepemilikan atas konten, prototipe, materi pelatihan, paten, dan perangkat lunak yang ada di portal.",
        content: [
          "Seluruh konten yang terdapat di dalam portal STAS-RG — termasuk namun tidak terbatas pada teks naskah publikasi, gambar prototipe, diagram arsitektur sensor, logo laboratorium, desain grafis, video, kode sumber antarmuka, dan skema rangkaian perangkat keras — adalah milik sah CoE STAS-RG Universitas Telkom atau mitra lisensi resminya.",
          "Paten invensi (termasuk Automation Weapon Rack, Smart Mannequin, Intellimice) dilindungi oleh Undang-Undang Hak Cipta dan Paten Republik Indonesia serta terdaftar resmi pada DJKI Kemenkumham RI.",
          "Pengguna diperbolehkan mengunduh naskah publikasi terbuka (open access) untuk tujuan studi pribadi dan sitasi akademis dengan menyertakan sitasi ilmiah yang tepat.",
          "Dilarang keras menyalin, mendistribusikan ulang, merekayasa balik (reverse engineer), atau mengkomersialkan materi prototipe dan kode perangkat lunak STAS-RG tanpa izin tertulis resmi dari Koordinator Lab STAS-RG dan Universitas Telkom.",
        ],
      },
      {
        id: "event-tiket-sertifikat",
        number: "04",
        title: "Pendaftaran Event, Tiket QR & Sertifikat Digital",
        badge: "Event & Sertifikat",
        summary:
          "Ketentuan pendaftaran program lab, penggunaan tiket QR, serta integritas sertifikat digital.",
        content: [
          "Partisipasi dalam seminar, lokakarya, dan sesi Open Mind STAS-RG diatur dengan ketentuan berikut:",
          "1. **Tiket & Kode QR Unik**: Setiap pendaftaran event menghasilkan tiket digital dengan kode QR unik. Tiket ini bersifat personal dan wajib ditunjukkan saat verifikasi kehadiran (check-in).",
          "2. **Kapasitas & Konfirmasi**: Mengingat kapasitas laboratorium fisik yang terbatas, panitia berhak memberlakukan kuota peserta atau konfirmasi ulang kehadiran.",
          "3. **Sertifikat Terverifikasi**: E-Sertifikat resmi hanya diterbitkan bagi peserta yang memenuhi syarat kehadiran minimum dan evaluasi kegiatan. Setiap sertifikat memiliki tanda tangan digital dan QR verifikasi publik.",
          "4. **Larangan Pemalsuan**: Tindakan memalsukan, mengubah isi, atau merekayasa sertifikat digital merupakan pelanggaran hukum berat dan akan dilaporkan ke pihak berwajib serta instansi asal pelaku.",
        ],
      },
      {
        id: "kode-etik-peneliti",
        number: "05",
        title: "Kode Etik Penggunaan Laboratorium & Repositori",
        badge: "Integritas Riset",
        summary:
          "Aturan khusus bagi mahasiswa riset, asisten lab, dan dosen peneliti yang menggunakan workspace lab.",
        content: [
          "Pengguna yang memiliki hak akses periset ke portal internal dan peralatan laboratorium wajib mematuhi kode etik ilmiah:",
        ],
        subsections: [
          {
            subtitle: "Standar Perilaku Peneliti:",
            points: [
              "Menjunjung tinggi kejujuran ilmiah: Dilarang melakukan fabrikasi data, falsifikasi data hasil uji coba alutsista/sensor, atau plagiarisme naskah.",
              "Menjaga kerahasiaan data proyek industri pertahanan (PT Pindad) dan biomedis (PT Bio Farma) sesuai klausul NDA.",
              "Menggunakan instrumen uji khusus (seperti Anechoic Chamber dan Edge-AI Bench) sesuai SOP Keselamatan dan Kesehatan Kerja (K3).",
              "Mengunggah laporan kemajuan dan logbook penelitian secara teratur dan transparan pada sistem manajemen riset.",
            ],
          },
        ],
      },
      {
        id: "larangan-penggunaan",
        number: "06",
        title: "Batasan & Larangan Penggunaan Portal",
        badge: "Acceptable Use",
        summary:
          "Tindakan yang dilarang keras saat berinteraksi dengan portal dan sistem jaringan STAS-RG.",
        content: [
          "Saat menggunakan portal STAS-RG, Anda dilarang melakukan hal-hal berikut:",
          "• Melakukan serangan siber (DDoS, SQL Injection, Cross-Site Scripting, Brute Force) terhadap infrastruktur lab.",
          "• Menggunakan bot otomatis, spider, atau scraper untuk mengumpulkan data portal secara masif tanpa izin.",
          "• Mengunggah berkas yang mengandung malware, ransomware, virus, atau kode berbahaya lainnya.",
          "• Menyebarkan konten yang melanggar hukum, bermuatan kebencian, fitnah, pornografi, atau melanggar SARA.",
          "• Memanfaatkan fasilitas portal untuk aktivitas komersial ilegal atau penipuan tiket event.",
        ],
      },
      {
        id: "batasan-tanggung-jawab",
        number: "07",
        title: "Batasan Tanggung Jawab & Sanggahan (Disclaimer)",
        badge: "Legal Disclaimer",
        summary:
          "Batas tanggung jawab laboratorium terkait materi informasi, ketersediaan sistem, dan status prototipe.",
        content: [
          "1. **Status Riset Eksperimental**: Sebagian besar materi yang dipublikasikan dalam portal ini merupakan hasil riset akademik dan purwarupa rekayasa terapan. Hasil pengujian laboratorium disajikan dengan itikad baik untuk tujuan kemajuan ilmu pengetahuan.",
          "2. **Ketersediaan Layanan**: CoE STAS-RG berusaha menjaga uptime portal secara maksimal, namun tidak menjamin bahwa portal akan bebas gangguan teknis atau error tanpa henti selama pemeliharaan server.",
          "3. **Tautan Eksternal**: Portal mungkin memuat tautan ke situs mitra (misal: situs resmi Telkom University, IEEE Xplore, Google Scholar, PT Pindad). Kami tidak bertanggung jawab atas kebijakan privasi atau isi situs eksternal tersebut.",
        ],
      },
      {
        id: "penghentian-layanan",
        number: "08",
        title: "Penangguhan & Penonaktifan Akun",
        badge: "Suspension & Termination",
        summary:
          "Hak pengelola untuk menonaktifkan akun yang melanggar ketentuan.",
        content: [
          "CoE STAS-RG berhak menangguhkan, membatasi, atau menutup akun pengguna secara sepihak jika:",
          "• Terbukti melanggar Ketentuan Layanan ini atau Kebijakan Privasi.",
          "• Melakukan kecurangan akademik, plagiarisme berat, atau pembocoran data rahasia proyek lab.",
          "• Atas permintaan resmi dari otoritas penegak hukum atau dekanat Fakultas Ilmu Terapan Universitas Telkom.",
          "• Akun tidak aktif dalam jangka waktu lama dan telah melalui prosedur verifikasi email tanpa respon.",
        ],
      },
      {
        id: "hukum-yurisdiksi",
        number: "09",
        title: "Hukum yang Berlaku & Penyelesaian Sengketa",
        badge: "Yurisdiksi Hukum",
        summary:
          "Dasar yurisdiksi hukum dan mekanisme mediasi dalam menyelesaikan perselisihan.",
        content: [
          "Ketentuan Layanan ini diatur oleh dan ditafsirkan sesuai dengan hukum yang berlaku di Negara Kesatuan Republik Indonesia.",
          "Segala perselisihan yang timbul sehubungan dengan penggunaan portal atau penafsiran ketentuan ini akan diselesaikan terlebih dahulu melalui musyawarah untuk mufakat.",
          "Apabila musyawarah tidak mencapai mufakat, sengketa akan diselesaikan melalui yurisdiksi Pengadilan Negeri Bandung, Jawa Barat, Indonesia.",
        ],
        callout: {
          type: "info",
          title: "Bantuan & Kontak Legal",
          message:
            "Untuk klarifikasi hukum atau permohonan kerjasama lisensi, silakan hubungi Koordinator STAS-RG di stasrg@telkomuniversity.ac.id.",
        },
      },
    ],
  },
  ethics: {
    id: "ethics",
    title: "Kode Etik Riset & Pengelolaan HKI",
    badge: "Integritas Akademik & Alih Teknologi",
    description:
      "Pedoman integritas ilmiah, standar publikasi terindeks Scopus, kepengarangan (authorship), serta perlindungan data rahasia pertahanan dan industri bagi seluruh sivitas CoE STAS-RG Universitas Telkom.",
    effectiveDate: "01 Januari 2024",
    lastUpdated: "06 Oktober 2026",
    version: "v0.1.0 (Resmi)",
    sections: [
      {
        id: "kejujuran-ilmiah",
        number: "01",
        title: "Prinsip Kejujuran & Validitas Data Riset",
        badge: "Integritas Ilmiah",
        summary:
          "Kewajiban menjaga keaslian data eksperimen, kalibrasi sensor, dan pengujian alutsista.",
        content: [
          "Seluruh dosen peneliti, asisten riset, dan mahasiswa tugas akhir di lingkungan CoE STAS-RG wajib menjunjung tinggi integritas ilmiah dalam setiap tahap pengujian:",
          "1. **Larangan Fabrikasi & Falsifikasi**: Dilarang memanipulasi data hasil uji balistik, getaran impak manekin panser, maupun nilai return loss S11 antena RF untuk memenuhi target hipotesis tanpa bukti eksperimen nyata.",
          "2. **Keterulangan Eksperimen (Reproducibility)**: Setiap metodologi pengujian harus dicatat secara rinci dalam logbook digital sehingga dapat diverifikasi dan diuji ulang oleh periset independen.",
          "3. **Kalibrasi Alat Ukur**: Alat ukur presisi (Spectrum Analyzer, NPU Hailo-8 Bench, Sensor IMU) harus dikalibrasi secara berkala sesuai standar operasional laboratorium.",
        ],
      },
      {
        id: "kepengarangan-afiliasi",
        number: "02",
        title: "Kepengarangan (Authorship) & Afiliasi Publikasi",
        badge: "Standar Publikasi",
        summary:
          "Kriteria penentuan penulis pada artikel ilmiah Scopus Q1/Q2 dan prosiding IEEE.",
        content: [
          "Penyusunan naskah publikasi ilmiah yang bersumber dari fasilitas laboratorium STAS-RG harus mematuhi kaidah kepengarangan internasional:",
          "• Penulis (Author) adalah individu yang memberikan kontribusi intelektual substantif dalam perancangan ide, pengambilan data keras, analisis algoritma, atau penulisan naskah.",
          "• Seluruh publikasi wajib menyertakan afiliasi resmi: **Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Faculty of Applied Sciences, Telkom University, Bandung, Indonesia**.",
          "• Dilarang keras melakukan praktik 'Gift Authorship' atau mencantumkan nama pihak yang tidak berkontribusi nyata dalam penelitian.",
        ],
      },
      {
        id: "kerahasiaan-hki-mitra",
        number: "03",
        title: "Perlindungan Data Kerjasama Industri & Paten DJKI",
        badge: "Kerahasiaan & Paten",
        summary:
          "Protokol penanganan informasi rahasia BUMN dan pendaftaran paten terapan.",
        content: [
          "1. **Kepatuhan NDA**: Data spesifikasi kendaraan tempur PT Pindad, formula hewan uji PT Bio Farma, dan arsitektur telematika PT TransTRACK yang berstatus rahasia dilarang dipublikasikan ke ranah publik tanpa izin tertulis dari mitra.",
          "2. **Pendaftaran Paten**: Invensi teknologi terapan yang memiliki potensi nilai komersial atau Hak Paten (DJKI) harus didaftarkan perlindungan patennya terlebih dahulu melalui Direktorat Riset & Pengabdian Masyarakat Universitas Telkom sebelum dipublikasikan dalam seminar terbuka.",
          "3. **Kontribusi NTF**: Seluruh hilirisasi produk hasil riset STAS-RG berkontribusi langsung pada penguatan pendapatan non-tuition fee (NTF) dan reputasi institusi Universitas Telkom.",
        ],
        callout: {
          type: "security",
          title: "Protokol Keamanan Nasional",
          message:
            "Penelitian terkait alutsista pertahanan diklasifikasikan dengan tingkat keamanan tinggi dan diawasi langsung oleh Principal Investigator.",
        },
      },
    ],
  },
};

export const legalDataEn: Record<"privacy" | "terms" | "ethics", LegalDocument> = {
  privacy: {
    id: "privacy",
    title: "STAS-RG Portal Privacy Policy",
    badge: "Personal Data Protection • Law No. 27/2022",
    description:
      "This policy outlines how the Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) at Telkom University collects, uses, stores, processes, and protects your personal data when accessing our web portal, registering for lab events, or engaging in collaborative research.",
    effectiveDate: "January 01, 2024",
    lastUpdated: "October 06, 2026",
    version: "v0.1.0 (Official)",
    sections: [
      {
        id: "landasan-hukum",
        number: "01",
        title: "Legal Basis & Data Protection Principles",
        badge: "Regulatory Compliance",
        summary:
          "Personal data management at CoE STAS-RG adheres to Indonesian statutory laws and university governance standards.",
        content: [
          "The Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Faculty of Applied Sciences, Telkom University is fully committed to upholding user privacy and institutional data confidentiality.",
          "Data processing is conducted in compliance with Indonesian Law No. 27 of 2022 on Personal Data Protection (PDP Law), the regulations of the Ministry of Education, Culture, Research, and Technology, and Telkom University IT Governance policies.",
          "We strictly adhere to principles of lawfulness, purpose specification, data minimization, accuracy, storage limitation, integrity, and accountability across all data lifecycles.",
        ],
        callout: {
          type: "info",
          title: "Transparency Guarantee",
          message:
            "We never sell, lease, or monetize your personal data to third parties for commercial marketing purposes without explicit consent.",
        },
      },
      {
        id: "kategori-data",
        number: "02",
        title: "Categories of Personal Data We Collect",
        badge: "Data Collection",
        summary:
          "Breakdown of collected data based on user classifications (event attendees, research students, faculty, and industry partners).",
        content: [
          "We collect only necessary and proportionate data required to maintain laboratory operations, program administration, and research collaboration.",
        ],
        subsections: [
          {
            subtitle: "A. Account & Identification Records",
            points: [
              "Full name, active email address, unique username, and cryptographically hashed passwords.",
              "Student ID (NIM) or Employee ID (NIP) for Telkom University academic members.",
              "Department / Study program, faculty, or external company/institution affiliation.",
              "Mobile phone or WhatsApp number for event logistics and account security verification.",
            ],
          },
          {
            subtitle: "B. Event Participation & Seminar Tickets",
            points: [
              "Event registration history (Open Mind sessions, hardware workshops, defense colloquiums, SCM training).",
              "Unique ticket QR codes, physical lab check-in timestamps, or virtual webinar attendance records.",
              "Verified Digital Certificate issuance and download audit logs.",
            ],
          },
          {
            subtitle: "C. Research Logs & Telemetry Data (Researchers & Students)",
            points: [
              "Laboratory experiment logbooks, capstone proposals, and scientific manuscript drafts.",
              "IoT prototype telemetry records (CAN-Bus, LoRa, sensor arrays) streamed to testing dashboards.",
              "Access records for specialized hardware facilities (Anechoic Chamber, Edge-AI Bench).",
            ],
          },
          {
            subtitle: "D. Technical & Network Logs",
            points: [
              "IP addresses, browser client fingerprints, operating systems, and access timestamps.",
              "Session cookies to maintain authentication state and UI preferences (Theme & Language).",
            ],
          },
        ],
      },
      {
        id: "tujuan-pemrosesan",
        number: "03",
        title: "Purposes of Data Processing",
        badge: "Usage Purpose",
        summary:
          "How we leverage collected information to support our research ecosystem and public academic services.",
        content: [
          "Collected data is utilized for specific, lawful, and transparent purposes:",
        ],
        subsections: [
          {
            subtitle: "Portal Operations & Authentication",
            points: [
              "Authenticating user identities and enforcing Role-Based Access Control (Public, Student, Researcher, Admin).",
              "Delivering security OTP tokens and password recovery links via official email channels.",
            ],
          },
          {
            subtitle: "Laboratory Event Management",
            points: [
              "Processing ticket reservations, scanning QR passes at lab entry points, and managing room capacity.",
              "Issuing tamper-proof e-certificates with public QR verification for academic validation.",
            ],
          },
          {
            subtitle: "Institutional Performance & NTF Reporting",
            points: [
              "Compiling aggregated Non-Tuition Fee (NTF) and Research Income analytics for the Faculty and University.",
              "Fulfilling documentation requirements for state enterprise partnerships (PT Pindad, PT Bio Farma, PT Len).",
            ],
          },
        ],
      },
      {
        id: "keamanan-data",
        number: "04",
        title: "Security, Encryption & Storage Standards",
        badge: "System Security",
        summary:
          "Multi-layered technical and organizational security controls implemented to protect data assets.",
        content: [
          "Information security is a foundational pillar of STAS-RG operations. We implement robust, defense-in-depth measures:",
          "1. **Encryption in Transit & at Rest**: All portal traffic is encrypted using TLS 1.3 / HTTPS. User passwords are stored using salted one-way hashing algorithms (Bcrypt).",
          "2. **Role-Based Access Control (RBAC)**: Strict principle of least privilege ensuring personnel only access data pertinent to their duties.",
          "3. **Defense & Industry Data Isolation**: Defense telemetry and patent prototypes subject to Non-Disclosure Agreements (NDA) are stored in segregated repositories with hardware-level encryption keys.",
          "4. **Security Audits & Telemetry**: Continuous monitoring and automated logging of anomalous system access attempts.",
        ],
        callout: {
          type: "security",
          title: "Defense & Military Prototype Confidentiality",
          message:
            "Joint military prototypes developed with PT Pindad and strategic state enterprises are governed by strict Non-Disclosure Agreements (NDA) and air-gapped from public access.",
        },
      },
      {
        id: "berbagi-data",
        number: "05",
        title: "Data Disclosures & Third-Party Sharing",
        badge: "Data Sharing",
        summary:
          "Strict parameters defining when and to whom data may be legally disclosed.",
        content: [
          "CoE STAS-RG does not disclose personal data to third parties except under the following conditions:",
          "1. **Telkom University Academic Units**: Verification of student/faculty standings and Tridharma higher-education compliance.",
          "2. **Infrastructure Providers**: Secure cloud hosting and transactional email services bound by strict Data Processing Agreements.",
          "3. **Statutory Legal Compliance**: When strictly mandated by valid court orders or law enforcement authorities under Indonesian law.",
        ],
      },
      {
        id: "cookies-pelacak",
        number: "06",
        title: "Cookies & Local Storage Policy",
        badge: "Cookie Policy",
        summary:
          "Use of cookies and local storage tokens for navigation, performance, and user customization.",
        content: [
          "Our portal utilizes minimal browser cookies and local storage for functional purposes:",
          "• **Essential Cookies**: Storing encrypted session tokens to keep you securely authenticated.",
          "• **Preference Storage**: Remembering language preferences (ID/EN) and visual mode (Light/Dark).",
          "• **Accessibility Settings**: Preserving high-contrast, font size, and assistive controls on the accessibility widget.",
          "You may adjust browser settings to block cookies, although certain authenticated portal features may become unavailable.",
        ],
      },
      {
        id: "hak-pengguna",
        number: "07",
        title: "User Data Rights & Protections",
        badge: "Data Subject Rights",
        summary:
          "Your legal rights under Indonesian Data Protection Law No. 27/2022.",
        content: [
          "As a recognized data subject, you hold comprehensive rights over your personal information:",
        ],
        subsections: [
          {
            subtitle: "Your Statutory Rights Include:",
            points: [
              "**Right to Access & Information**: Inspect personal data stored within our laboratory systems.",
              "**Right to Rectification**: Request updates or corrections to outdated or incomplete profile data.",
              "**Right to Erasure**: Request account deletion and removal of non-mandatory historical records.",
              "**Right to Withdraw Consent**: Revoke consent for non-essential data processing at any time.",
              "**Right to Data Portability**: Obtain an export of your personal profile data in a machine-readable format.",
            ],
          },
        ],
      },
      {
        id: "retensi-penyimpanan",
        number: "08",
        title: "Data Retention & Destruction Lifecycle",
        badge: "Data Retention",
        summary:
          "Retention timeframes before data is securely pruned, archived, or anonymized.",
        content: [
          "Active account records are maintained as long as the user engages with STAS-RG services.",
          "Event attendance logs and digital certificate hashes are retained for a minimum of 5 (five) years to enable ongoing public QR validity checks.",
          "Scientific logbooks and patent filings are archived in accordance with Telkom University academic retention protocols and DJKI intellectual property guidelines.",
          "Upon formal account termination, personal identifiers are permanently scrubbed or irreversibly anonymized for academic metrics.",
        ],
      },
      {
        id: "kontak-dpo",
        number: "09",
        title: "Data Protection Officer (DPO) & Contact Information",
        badge: "Helpdesk & DPO",
        summary:
          "Official communication channels for privacy inquiries and exercising data subject rights.",
        content: [
          "If you have questions regarding this Privacy Policy or wish to exercise your data subject rights, please contact our team:",
          "• **Research Center**: Center of Excellence STAS-RG, Faculty of Applied Sciences, Telkom University",
          "• **Physical Office**: Selaru Building 2nd Floor, Jl. Telekomunikasi No. 1, Bandung 40257, West Java, Indonesia",
          "• **Coordination Email**: stasrg@telkomuniversity.ac.id",
          "• **Telephone**: +62 (22) 756-4108 (Monday - Friday: 08:30 - 17:00 WIB)",
        ],
        callout: {
          type: "success",
          title: "Prompt Response Guarantee",
          message:
            "Our data compliance desk addresses all formal privacy requests within a maximum of 3 business days.",
        },
      },
    ],
  },
  terms: {
    id: "terms",
    title: "STAS-RG Portal Terms of Service",
    badge: "Service Terms & User Agreement",
    description:
      "These Terms of Service govern your access to and use of the official web portal of Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) at Telkom University. By using this portal or creating an account, you agree to comply with these terms.",
    effectiveDate: "January 01, 2024",
    lastUpdated: "October 06, 2026",
    version: "v0.1.0 (Official)",
    sections: [
      {
        id: "penerimaan-ketentuan",
        number: "01",
        title: "Acceptance of Terms & Amendments",
        badge: "Agreement",
        summary:
          "Binding terms for all visitors, event participants, and registered researchers.",
        content: [
          "Welcome to the Official Portal of Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Faculty of Applied Sciences, Telkom University.",
          "By creating an account, browsing this site, booking workshop passes, or accessing laboratory workspaces, you acknowledge that you have read, understood, and agreed to be legally bound by these Terms of Service and our Privacy Policy.",
          "CoE STAS-RG reserves the right to amend these terms at any time to reflect operational, academic, or legal updates. Continued use of the portal following modifications constitutes acceptance of the revised terms.",
        ],
      },
      {
        id: "kelayakan-akun",
        number: "02",
        title: "Account Eligibility & Security Responsibility",
        badge: "Accounts & Security",
        summary:
          "Requirements for user registration, truthful identity submission, and credential safekeeping.",
        content: [
          "Portal services are available to Telkom University members, external researchers, workshop attendees, and industry guests.",
        ],
        subsections: [
          {
            subtitle: "User Obligations:",
            points: [
              "Provide accurate, truthful, and updated identity details during account registration.",
              "Safeguard your account passwords and OTP security codes delivered to your inbox.",
              "Maintain sole responsibility for all actions conducted under your authenticated session.",
              "Notify the laboratory coordination team immediately if unauthorized account use is suspected.",
            ],
          },
          {
            subtitle: "Prohibited Account Activities:",
            points: [
              "Creating accounts with fictitious identities or impersonating other individuals or entities.",
              "Lending, transferring, or selling researcher access privileges to unauthorized external parties.",
              "Attempting to bypass authentication layers or probe portal vulnerabilities.",
            ],
          },
        ],
        callout: {
          type: "warning",
          title: "Account Security Advisory",
          message:
            "STAS-RG administrators will never ask for your account password via telephone, chat, or private message. Never share your credentials.",
        },
      },
      {
        id: "hak-kekayaan-intelektual",
        number: "03",
        title: "Intellectual Property & Copyright Protections",
        badge: "IP & Copyright",
        summary:
          "Ownership of laboratory prototypes, scientific manuscripts, patent disclosures, and codebases.",
        content: [
          "All intellectual property within this portal — including publication preprints, prototype schematics, sensor telemetry architectures, branding assets, graphic UI designs, videos, software source code, and hardware CAD files — is the exclusive property of CoE STAS-RG Telkom University or its licensed partners.",
          "Registered technology patents (including Automation Weapon Rack, Smart Mannequin, Intellimice) are protected under Indonesian Patent and Copyright Laws and registered with DJKI Kemenkumham RI.",
          "Users may download open-access scientific publications for personal study and academic citation with appropriate scholarly attribution.",
          "Redistributing, reverse-engineering, commercializing, or reproducing laboratory hardware designs and software solutions without written authorization from the STAS-RG Lab Coordinator and Telkom University is strictly prohibited.",
        ],
      },
      {
        id: "event-tiket-sertifikat",
        number: "04",
        title: "Event Passes, QR Ticketing & Digital Certificates",
        badge: "Events & Certificates",
        summary:
          "Terms governing workshop registration, QR pass validation, and digital certificate integrity.",
        content: [
          "Participation in laboratory seminars, workshops, and Open Mind colloquiums is governed by:",
          "1. **Personalized QR Passes**: Registrations generate a unique QR admission pass required for venue check-in.",
          "2. **Capacity Limitations**: Due to physical laboratory capacity, organizers reserve the right to enforce attendee quotas and confirmation deadlines.",
          "3. **Verified E-Certificates**: Official digital certificates are issued only to attendees satisfying minimum participation criteria and contain cryptographically signed verification QR codes.",
          "4. **Anti-Tampering**: Forging, altering, or falsifying digital certificates is a severe legal offense subject to academic sanctions and legal prosecution.",
        ],
      },
      {
        id: "kode-etik-peneliti",
        number: "05",
        title: "Researcher Code of Conduct & Lab Facilities",
        badge: "Research Integrity",
        summary:
          "Mandatory code of conduct for research fellows, lab assistants, and principal investigators.",
        content: [
          "Users granted researcher privileges to internal laboratory systems and hardware benches must maintain scientific integrity:",
        ],
        subsections: [
          {
            subtitle: "Scientific Standards of Conduct:",
            points: [
              "Uphold uncompromising research honesty: Prohibit data fabrication, falsification of combat vehicle/sensor test outputs, or plagiarism.",
              "Strictly safeguard confidential defense (PT Pindad) and biomedical (PT Bio Farma) data under binding NDAs.",
              "Operate specialized instruments (Anechoic Chamber, Edge-AI Bench) in accordance with laboratory Occupational Health & Safety (K3) procedures.",
              "Maintain transparent, regular experiment progress logs in the laboratory workspace.",
            ],
          },
        ],
      },
      {
        id: "larangan-penggunaan",
        number: "06",
        title: "Acceptable Use & Prohibited Conduct",
        badge: "Acceptable Use",
        summary:
          "Actions that are strictly prohibited when interacting with STAS-RG web infrastructure.",
        content: [
          "When utilizing the STAS-RG portal, you agree NOT to:",
          "• Execute cyber attacks (DDoS, SQL Injection, Cross-Site Scripting, Brute Force) against laboratory systems.",
          "• Use automated bots, scrapers, or spiders to harvest portal data without prior authorization.",
          "• Upload files containing malware, ransomware, trojans, or corrupt scripts.",
          "• Post or transmit unlawful, defamatory, harassing, or infringing content.",
          "• Utilize the portal for unauthorized commercial advertising or event ticket scalping.",
        ],
      },
      {
        id: "batasan-tanggung-jawab",
        number: "07",
        title: "Limitation of Liability & Scientific Disclaimer",
        badge: "Disclaimer",
        summary:
          "Disclaimers regarding experimental prototype outputs and system availability.",
        content: [
          "1. **Experimental Research Status**: Prototype information and data models are published in good faith for scholarly research and technological advancement. Findings reflect experimental vocational prototypes.",
          "2. **System Availability**: CoE STAS-RG strives for maximum portal availability but does not guarantee uninterrupted, bug-free service during maintenance windows.",
          "3. **External References**: Links to external entities (IEEE Xplore, Google Scholar, PT Pindad, Telkom University) are provided for convenience. We do not assume responsibility for third-party privacy policies or contents.",
        ],
      },
      {
        id: "penghentian-layanan",
        number: "08",
        title: "Account Suspension & Termination",
        badge: "Suspension & Termination",
        summary:
          "Administrative rights to revoke access upon violation of laboratory policies.",
        content: [
          "CoE STAS-RG reserves the right to suspend or terminate user accounts if:",
          "• A user breaches these Terms of Service or the Privacy Policy.",
          "• A researcher engages in scientific fraud, severe plagiarism, or leaks NDA-protected project data.",
          "• Directed by university executive leadership or statutory law enforcement agencies.",
          "• Accounts remain dormant for prolonged durations following unacknowledged verification notices.",
        ],
      },
      {
        id: "hukum-yurisdiksi",
        number: "09",
        title: "Governing Law & Dispute Resolution",
        badge: "Jurisdiction",
        summary:
          "Statutory governance and formal mediation procedures.",
        content: [
          "These Terms of Service shall be governed by and construed in accordance with the laws of the Republic of Indonesia.",
          "Any dispute arising out of or related to these terms shall first be addressed through amicable institutional consultation.",
          "If unresolved, disputes shall be submitted to the exclusive jurisdiction of the District Court of Bandung (Pengadilan Negeri Bandung), West Java, Indonesia.",
        ],
        callout: {
          type: "info",
          title: "Legal Inquiries",
          message:
            "For legal notices or technology licensing agreements, please reach out to the STAS-RG Coordinator at stasrg@telkomuniversity.ac.id.",
        },
      },
    ],
  },
  ethics: {
    id: "ethics",
    title: "Research Ethics & IP Governance",
    badge: "Academic Integrity & Tech Transfer",
    description:
      "Guidelines for scientific integrity, Scopus Q1/Q2 indexed publications, authorship attributions, and defense industry Non-Disclosure Agreements for all CoE STAS-RG members.",
    effectiveDate: "January 01, 2024",
    lastUpdated: "October 06, 2026",
    version: "v0.1.0 (Official)",
    sections: [
      {
        id: "kejujuran-ilmiah",
        number: "01",
        title: "Scientific Honesty & Experimental Integrity",
        badge: "Scientific Integrity",
        summary:
          "Commitment to genuine experimental data, sensor calibration, and military benchmark accuracy.",
        content: [
          "All faculty investigators, research fellows, and undergraduate researchers at CoE STAS-RG must uphold the highest standards of scientific ethics:",
          "1. **No Data Fabrication**: Never falsify blast impact readings, sensor telemetry, or S11 RF return loss to artificially satisfy hypotheses.",
          "2. **Reproducibility**: Maintain complete digital experiment logs enabling independent validation.",
          "3. **Instrument Calibration**: Ensure all laboratory instruments (Spectrum Analyzers, Hailo-8 NPU bench) undergo regular calibrated benchmarking.",
        ],
      },
      {
        id: "kepengarangan-afiliasi",
        number: "02",
        title: "Authorship & Publication Affiliation Standards",
        badge: "Publication Standards",
        summary:
          "Criteria for co-authorship on IEEE proceedings and Scopus Q1/Q2 journal articles.",
        content: [
          "Manuscripts originating from STAS-RG facilities must strictly adhere to international authorship norms:",
          "• Co-authors must have contributed substantively to concept formulation, physical data acquisition, algorithm design, or manuscript drafting.",
          "• All manuscripts must cite official institutional affiliation: **Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG), Faculty of Applied Sciences, Telkom University, Bandung, Indonesia**.",
          "• Gift or honorary authorship is strictly forbidden.",
        ],
      },
      {
        id: "kerahasiaan-hki-mitra",
        number: "03",
        title: "Defense Industry Confidentiality & Patent Filings",
        badge: "NDA & Patenting",
        summary:
          "Protocols for handling state-owned enterprise proprietary data and DJKI patent registrations.",
        content: [
          "1. **NDA Strictness**: Defense vehicle blueprints (PT Pindad) and pharmaceutical formulas (PT Bio Farma) must never be disclosed without explicit authorization.",
          "2. **Patent First**: Commercializable prototypes must obtain registered DJKI Indonesian patent protection prior to public presentation.",
          "3. **Institutional NTF**: Research commercialization directly advances Telkom University Non-Tuition Fee (NTF) targets and international reputation.",
        ],
        callout: {
          type: "security",
          title: "National Security Compliance",
          message:
            "Strategic defense research is classified and supervised directly by the Principal Investigator.",
        },
      },
    ],
  },
};
