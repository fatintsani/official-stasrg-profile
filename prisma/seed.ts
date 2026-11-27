import { PrismaClient, Role } from "../lib/prisma-client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("🌱 Seeding CoE STAS-RG PostgreSQL Database with Enriched & Comprehensive Data...");

  // ==========================================
  // 1. Seed Users (Admin Laboratorium)
  // ==========================================
  const adminPassword = await bcrypt.hash("AdminStas123!", 10);

  const users = [
    {
      name: "Dr. Heroe Wijanto, Ir., M.T.",
      username: "admin.stas",
      email: "admin@stas.telkomuniversity.ac.id",
      passwordHash: adminPassword,
      role: Role.ADMIN_LAB,
      nimNip: "196803151994031001",
      institution: "Fakultas Ilmu Terapan, Telkom University",
      phone: "+62 812-3344-5566",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
      isVerified: true,
      isApproved: true,
      isAdmin: true,
    },
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { email: u.email },
      update: u,
      create: u,
    });
  }
  console.log(`✅ Seeded ${users.length} default admin user.`);

  // ==========================================
  // 2. Seed Research Projects (8 Projects)
  // ==========================================
  const projects = [
    {
      slug: "smart-mannequin",
      title: "Smart Anthropometric Military Mannequin",
      titleEn: "Smart Anthropometric Military Mannequin Gen-II",
      category: "Pertahanan & Biomekanik",
      partner: "PT. Pindad (Persero)",
      description: "Dummy antropometri cerdas yang dirancang sesuai profil postur tubuh prajurit TNI untuk mengukur getaran, impak benturan, dan keselamatan ledakan pada kendaraan tempur lapis baja.",
      specs: [
        "Multi-axis Piezoelectric Accelerometers (500g Shock Tolerance)",
        "Real-time High-speed CAN Bus & Wireless Telemetry",
        "Blast Impact & Dynamic Displacement Mapping",
        "Military Standard MIL-STD-810H Compliance",
        "High-density Carbon Polyurethane Bio-mimetic Shell"
      ],
      status: "Active",
      year: 2025,
      leadAuthor: "Dr. Heroe Wijanto, Ir., M.T.",
      teamMembers: ["Fatin Naufal, S.T., M.T.", "Ahmad Fajar Prasetya", "Tim Rekayasa Pertahanan"],
      tags: ["Pertahanan", "Biomekanik", "Sensor Impak", "PT Pindad", "TNI"],
      featured: true,
      image: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
      link: "/research#smart-mannequin",
    },
    {
      slug: "weapon-rack",
      title: "Automation Smart Weapon Security Rack",
      titleEn: "Automated Smart Weapon Security Rack with RFID & Biometrics",
      category: "Otomasi Keamanan & RFID",
      partner: "TNI / Sektor Pertahanan",
      description: "Sistem audit real-time berbasis RFID dan biometrik yang mengotomatiskan otorisasi akses senjata, sinkronisasi inventaris alutsista, dan akuntabilitas keamanan digital.",
      specs: [
        "Dual Biometric & UHF RFID Authenticated Locking Solenoids",
        "Real-time Weapon Extraction & Return Logging (<50ms)",
        "Tamper-proof Audit Trail & Cloud Inventory Synchronization",
        "Embedded Fail-safe Power Supply (UPS) up to 24 Hours",
        "Encrypted LoRaWAN Backup Telemetry Link"
      ],
      status: "Active",
      year: 2024,
      leadAuthor: "Koordinator Lab STAS-RG",
      teamMembers: ["Ahmad Fajar Prasetya", "Lead System Engineer"],
      tags: ["Otomasi Keamanan", "RFID", "Biometrik", "TNI", "Audit Real-time"],
      featured: true,
      image: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80",
      link: "/research#weapon-rack",
    },
    {
      slug: "intellimice",
      title: "Intellimice Contactless Computer Vision Station",
      titleEn: "Intellimice Contactless Computer Vision Station for Vaccine R&D",
      category: "Biomedis & AI Vision",
      partner: "PT. Bio Farma (Persero)",
      description: "Stasiun computer vision tanpa kontak langsung untuk mengklasifikasikan dan memantau hewan uji laboratorium selama uji coba vaksin dan farmasi, meminimalkan human error dan mempercepat preparasi sampel klinis.",
      specs: [
        "Edge AI Neural Processing Unit (NPU) for 60fps Multi-class Inference",
        "Contactless Automated Weight & Biometric Feature Extraction",
        "Integrated Sterile Thermal Imaging Camera (±0.2°C accuracy)",
        "Standardized CSV & REST API Clinical Sample Export",
        "Hermetic Seal IP65 Lab Enclosure"
      ],
      status: "Active",
      year: 2024,
      leadAuthor: "Fatin Naufal, S.T., M.T.",
      teamMembers: ["Dr. Heroe Wijanto, Ir., M.T.", "Sarah Az-Zahra, S.Tr.Kom.", "Tim Peneliti Biomedis"],
      tags: ["Biomedis", "AI Vision", "Computer Vision", "Bio Farma", "Farmasi"],
      featured: true,
      image: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80",
      link: "/research#intellimice",
    },
    {
      slug: "coastal-radar-cband",
      title: "Multi-Band Coastal Surveillance Radar Array",
      titleEn: "C-Band Microstrip Antenna Array for Coastal Defense Telemetry",
      category: "Radar & Telekomunikasi Pertahanan",
      partner: "PT. Len Industri (Persero)",
      description: "Pengembangan antena array mikrostrip frekuensi C-Band dengan penguatan tinggi (high gain) dan polarisasi ganda untuk pengawasan wilayah pesisir terluar serta deteksi pergerakan kapal nirawak.",
      specs: [
        "Frequency Band: C-Band (5.4 - 5.8 GHz)",
        "Gain: 24 dBi with Beam Steering Phased Array",
        "Low Side Lobe Level (< -22 dB)",
        "Ultra-rugged Radome with Salt-Fog Marine Protection",
        "High-Speed Doppler DSP Backend with Gigabit Ethernet"
      ],
      status: "Active",
      year: 2025,
      leadAuthor: "Dr. Heroe Wijanto, Ir., M.T.",
      teamMembers: ["Dr. Ratna Mayasari, S.T., M.T.", "Ahmad Fajar Prasetya"],
      tags: ["Radar", "Antena Mikrostrip", "C-Band", "Pertahanan Maritim", "Len Industri"],
      featured: true,
      image: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&auto=format&fit=crop&q=80",
      link: "/research#coastal-radar-cband",
    },
    {
      slug: "crowd-surveillance-node",
      title: "Edge-AI Smart Surveillance & Crowd Density Node",
      titleEn: "Smart Edge-AI Crowd Density & Safety Telemetry Node",
      category: "Computer Vision & Edge AI",
      partner: "Bandung Techno Park (BTP)",
      description: "Node kamera cerdas on-device bertenaga surya yang mampu menganalisis kepadatan massa, estimasi anomali keselamatan publik, dan telemetri lingkungan tanpa mengirim video mentah ke server guna menjaga privasi.",
      specs: [
        "YOLO-based Edge Inference on Hailo-8 AI Accelerator (26 TOPS)",
        "Local Anomaly & Fire/Smoke Detection Algorithm",
        "Dual-Band WiFi 6 & 4G/5G Cellular Failover",
        "Integrated Solar MPPT Battery Power System",
        "Edge-to-Cloud Privacy-Preserving Metadata Stream"
      ],
      status: "Active",
      year: 2024,
      leadAuthor: "Fatin Naufal, S.T., M.T.",
      teamMembers: ["Naufal Dzaky Ramadhan", "Sarah Az-Zahra, S.Tr.Kom."],
      tags: ["Smart City", "Edge AI", "Computer Vision", "Crowd Density", "BTP"],
      featured: false,
      image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=800&auto=format&fit=crop&q=80",
      link: "/research#crowd-surveillance-node",
    },
    {
      slug: "smart-tactical-vest",
      title: "Smart Tactical Soldier Combat Health & Vitals Vest",
      titleEn: "Wearable Physiological & Ballistic Impact Tactical Vest",
      category: "Wearable Telemetri & Pertahanan",
      partner: "Kementerian Pertahanan RI",
      description: "Rompi taktis cerdas terintegrasi sensor ECG kering, oksimetri, saturasi SpO2, sensor suhu tubuh, dan detektor impak balistik untuk pemantauan kondisi vital prajurit di medan operasi secara real-time.",
      specs: [
        "Dry-Contact Medical Grade ECG & PPG Sensor Mesh",
        "G-force Ballistic Penetration Shock Detector (0-2000G)",
        "Encrypted Tactical Mesh Ad-Hoc Network (MANET)",
        "Ultra-lightweight Breathable Ballistic Textile Housing",
        "Battery Life up to 36 Hours Continuous Battlefield Monitoring"
      ],
      status: "Active",
      year: 2025,
      leadAuthor: "Dr. Heroe Wijanto, Ir., M.T.",
      teamMembers: ["Fatin Naufal, S.T., M.T.", "Muhammad Rizky Pratama"],
      tags: ["Wearable", "Vitals Telemetry", "Kesehatan Prajurit", "Militer", "TNI"],
      featured: false,
      image: "https://images.unsplash.com/photo-1541888946425-d0fbb18086f6?w=800&auto=format&fit=crop&q=80",
      link: "/research#smart-tactical-vest",
    },
    {
      slug: "intercropping-drone-telemetry",
      title: "Autonomous Multispectral Agro-Drone Telemetry",
      titleEn: "Autonomous Agro-Maritime Multispectral Drone Telemetry",
      category: "Agromaritim & Telemetri Sensor",
      partner: "Asycs System Technology",
      description: "Sistem inspeksi lahan pertanian dan perkebunan terintegrasi kamera multispektral serta node sensor tanah nirkabel untuk menghitung indeks vegetasi NDVI dan mengoptimalkan hasil panen presisi.",
      specs: [
        "5-Band Multispectral Sensor (Red, Green, Blue, RedEdge, NIR)",
        "RTK-GNSS Centimeter Level Navigation Accuracy",
        "Autonomous Flight Path Planning with Obstacle Avoidance LIDAR",
        "LoRa Mesh Ground Moisture & pH Telemetry Hub",
        "Automated Cloud NDVI & Crop Stress Orthomosaic Generator"
      ],
      status: "Active",
      year: 2024,
      leadAuthor: "Ir. Bambang Setiadi, M.Eng.",
      teamMembers: ["Ahmad Fajar Prasetya", "Muhammad Rizky Pratama"],
      tags: ["Agromaritim", "Drone Telemetri", "Multispektral", "NDVI", "IoT Pertanian"],
      featured: false,
      image: "https://images.unsplash.com/photo-1527011046414-4781f1f94f8c?w=800&auto=format&fit=crop&q=80",
      link: "/research#intercropping-drone-telemetry",
    },
    {
      slug: "edge-fleet-telematics",
      title: "Adaptive Edge-AI Fleet Telematics & Predictive Maintenance",
      titleEn: "AI-Powered Fleet Vibration & Can-Bus Telematics System",
      category: "IoT & Intelligent Transport",
      partner: "PT. TransTRACK Indonesia",
      description: "Modul telematika armada kendaraan berat yang memadukan pembacaan parameter transmisi CAN-Bus, akselerometer 6-axis, dan edge algorithm untuk mendeteksi keausan mesin dan pola berkendara agresif.",
      specs: [
        "Dual CAN-Bus 2.0B & J1939 Heavy Vehicle Diagnostic Engine",
        "High-G 6-Axis IMU for Rollover and Harsh Braking Inference",
        "Global GNSS Multi-Constellation with Dead Reckoning",
        "MQTT over TLS Cloud Telemetry with Zero Data Loss Flash Cache",
        "Predictive Component Failure Warning Engine"
      ],
      status: "Active",
      year: 2024,
      leadAuthor: "Koordinator Lab STAS-RG",
      teamMembers: ["Naufal Dzaky Ramadhan", "Lead System Engineer"],
      tags: ["Telematika", "Fleet Management", "CAN-Bus", "TransTRACK", "IoT"],
      featured: false,
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?w=800&auto=format&fit=crop&q=80",
      link: "/research#edge-fleet-telematics",
    },
  ];

  for (const p of projects) {
    await prisma.researchProject.upsert({
      where: { slug: p.slug },
      update: p,
      create: p,
    });
  }
  console.log(`✅ Seeded ${projects.length} research projects.`);

  // ==========================================
  // 3. Seed Publications (10 Publications)
  // ==========================================
  const publications = [
    {
      title: "Design and Realization of Microstrip Antenna Array for C-Band Radar Applications",
      authors: "Heroe Wijanto, Fatin Naufal, Ratna Mayasari, et al.",
      year: 2025,
      type: "Journal",
      venue: "IEEE Transactions on Antennas and Propagation (Scopus Q1)",
      doi: "10.1109/TAP.2025.1029384",
      link: "https://ieeexplore.ieee.org",
      citations: 24,
      abstract: "Makalah ini memaparkan desain antena mikrostrip array pita C dengan efisiensi tinggi serta polarisasi linier ganda untuk aplikasi pengawasan maritim dan pertahanan pesisir terintegrasi radar Doppler.",
    },
    {
      title: "Ultra-Low-Power Edge Neural Network for Real-Time Cardiac Arrhythmia Detection",
      authors: "Fatin Naufal, Ahmad Fajar Prasetya, Heroe Wijanto",
      year: 2024,
      type: "Conference",
      venue: "IEEE International Conference on Biomedical Engineering (ICBME 2024)",
      doi: "10.1109/ICBME.2024.992817",
      link: "https://ieeexplore.ieee.org",
      citations: 16,
      abstract: "Penelitian implementasi arsitektur TinyML quantized pada mikrokontroler berdaya ultra rendah guna klasifikasi detak jantung abnormal secara waktu nyata dengan akurasi 98.4%.",
    },
    {
      title: "Anticipatory Biomechanical Impact Measurement on Armored Vehicles Using Smart Dummies",
      authors: "Heroe Wijanto, Bambang Setiadi, Lab STAS-RG Team",
      year: 2024,
      type: "Journal",
      venue: "International Journal of Defense Technology (Scopus Q2)",
      doi: "10.1016/j.deftech.2024.08.012",
      link: "https://sciencedirect.com",
      citations: 19,
      abstract: "Studi pengujian redaman impak kinetik pada kompartemen kendaraan tempur lapis baja menggunakan instrumen sensorik akselerometer piezoelektrik terintegrasi standar militer.",
    },
    {
      title: "Deep Learning-Based Contactless Small Animal Biometrics Extraction for Pharmaceutical Trials",
      authors: "Fatin Naufal, Sarah Az-Zahra, Heroe Wijanto",
      year: 2024,
      type: "Journal",
      venue: "IEEE Sensors Journal (Scopus Q1)",
      doi: "10.1109/JSEN.2024.3298411",
      link: "https://ieeexplore.ieee.org",
      citations: 11,
      abstract: "Pengembangan sistem visi cerdas tanpa kontak untuk klasifikasi bobot dan morfologi hewan uji secara simultan dalam lingkungan pengujian klinis steril.",
    },
    {
      title: "LoRaWAN-Based Wireless Sensor Network for Precision Crop Canopy Telemetry",
      authors: "Bambang Setiadi, Ahmad Fajar Prasetya, Ratna Mayasari",
      year: 2024,
      type: "Conference",
      venue: "IEEE International Conference on Radar & Telecommunication (ICRAMET 2024)",
      doi: "10.1109/ICRAMET.2024.1045231",
      link: "https://ieeexplore.ieee.org",
      citations: 8,
      abstract: "Evaluasi propagasi jaringan sensor nirkabel berbasis LoRa jarak jauh pada kanopi perkebunan rimbun dengan penyesuaian adaptif daya pancar dan Spreading Factor.",
    },
    {
      title: "Autonomous Fleet Health Telematics Architecture with Edge Anomaly Detection",
      authors: "Naufal Dzaky Ramadhan, Heroe Wijanto, Fatin Naufal",
      year: 2024,
      type: "Journal",
      venue: "Journal of King Saud University - Computer and Information Sciences (Scopus Q1)",
      doi: "10.1016/j.jksuci.2024.03.019",
      link: "https://sciencedirect.com",
      citations: 14,
      abstract: "Arsitektur telematika berbasis edge-computing untuk armada komersial guna memprediksi kegagalan mekanikal melalui analisis getaran 6-axis dan parameter ECU CAN-Bus.",
    },
    {
      title: "Dual-Band Frequency Reconfigurable Microstrip Antenna for Tactical Body-Worn Sensor",
      authors: "Ratna Mayasari, Heroe Wijanto, Muhammad Rizky",
      year: 2023,
      type: "Journal",
      venue: "IEEE Access (Scopus Q1/Q2)",
      doi: "10.1109/ACCESS.2023.3289012",
      link: "https://ieeexplore.ieee.org",
      citations: 22,
      abstract: "Perancangan antena yang dapat dikonfigurasi ulang frekuensinya menggunakan dioda PIN untuk rompi taktis pemantauan prajurit di pita ISM 2.4 GHz dan 5.8 GHz.",
    },
    {
      title: "Smart Weapon Rack with Cryptographic RFID Audit System for Military Armory",
      authors: "Heroe Wijanto, Ahmad Fajar Prasetya, STAS-RG Engineers",
      year: 2023,
      type: "Patent",
      venue: "Direktorat Jenderal Kekayaan Intelektual (Paten Terdaftar No. P00202309112)",
      doi: "ID-PAT-2023-09112",
      link: "https://pdki-indonesia.dgip.go.id",
      citations: 5,
      abstract: "Paten invensi sistem rak penyimpanan senjata otomatis dengan verifikasi biometrik ganda dan enkripsi audit trail real-time terdistribusi.",
    },
    {
      title: "Thermal & Optical Fusion for Laboratory Specimen Temperature Telemetry",
      authors: "Fatin Naufal, Sarah Az-Zahra, Bambang Setiadi",
      year: 2023,
      type: "Conference",
      venue: "International Conference on Electrical Engineering and Informatics (ICEEI 2023)",
      doi: "10.1109/ICEEI.2023.1019283",
      link: "https://ieeexplore.ieee.org",
      citations: 7,
      abstract: "Fusi sensor termal resolusi tinggi dan citra optis RGB untuk pemantauan suhu tubuh subjek laboratorium secara non-invasif.",
    },
    {
      title: "Analysis of High-Impact G-Force Attenuation in Composite Armored Panels",
      authors: "Heroe Wijanto, PT Pindad R&D Team",
      year: 2023,
      type: "Journal",
      venue: "Indonesian Journal of Electrical Engineering and Informatics (Sinta 1)",
      doi: "10.11591/ijeei.v11i3.4910",
      link: "https://ijeei.iaescore.com",
      citations: 13,
      abstract: "Analisis eksperimental redaman gaya g-force ledakan pada panel komposit pelat baja menggunakan akselerometer frekuensi resonansi tinggi.",
    },
  ];

  for (const pub of publications) {
    const existing = await prisma.publication.findFirst({ where: { title: pub.title } });
    if (existing) {
      await prisma.publication.update({
        where: { id: existing.id },
        data: pub,
      });
    } else {
      await prisma.publication.create({ data: pub });
    }
  }
  console.log(`✅ Seeded ${publications.length} publications.`);

  // ==========================================
  // 4. Seed Partners (8 Strategic Partners)
  // ==========================================
  const partners = [
    {
      name: "PT. Pindad (Persero)",
      category: "BUMN Pertahanan",
      logoUrl: "/assets/images/partners/collegue_pindad.png",
      websiteUrl: "https://pindad.com",
      description: "Kolaborasi riset instrumen uji keselamatan kendaraan tempur, dummy antropometri Smart Mannequin, dan instrumentasi balistik.",
    },
    {
      name: "PT. Bio Farma (Persero)",
      category: "BUMN Farmasi & Kesehatan",
      logoUrl: "/assets/images/partners/collegue_biofarma.png",
      websiteUrl: "https://biofarma.co.id",
      description: "Riset biomedis non-kontak Intellimice, visi komputer otomatis, dan standarisasi instrumentasi riset vaksin nasional.",
    },
    {
      name: "Bandung Techno Park (BTP)",
      category: "Inkubator Bisnis & Teknologi",
      logoUrl: "/assets/images/partners/collegue_btp.png",
      websiteUrl: "https://btp.or.id",
      description: "Inkubasi hilirisasi teknologi terapan, komersialisasi produk inovasi lab, dan pengujian keandalan perangkat cerdas.",
    },
    {
      name: "PT. TransTRACK Indonesia",
      category: "Industri Teknologi & IoT",
      logoUrl: "/assets/images/partners/collegue_transtrack.png",
      websiteUrl: "https://transtrack.id",
      description: "Pengembangan bersama modul telematika armada berbasis AI, integrasi CAN-Bus kendaraan, dan analitik keselamatan armada.",
    },
    {
      name: "Asycs System Technology",
      category: "Sistem Kendali & Otomasi",
      logoUrl: "/assets/images/partners/collegue_asycs.png",
      websiteUrl: "https://asycs.com",
      description: "Kolaborasi telemetri sensor drone pertanian, sistem kontrol terdistribusi, dan pemantauan lingkungan jarak jauh.",
    },
    {
      name: "PT. Len Industri (Persero)",
      category: "BUMN Elektronika Pertahanan",
      logoUrl: "https://upload.wikimedia.org/wikipedia/id/3/30/PT_Len_Industri_logo.png",
      websiteUrl: "https://len.co.id",
      description: "Pengembangan sistem antena radar pesisir C-Band, telemetri militer berkecepatan tinggi, dan sistem avionik.",
    },
    {
      name: "Kementerian Pertahanan RI",
      category: "Kementerian & Lembaga Negara",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Logo_Kementerian_Pertahanan_Republik_Indonesia.png",
      websiteUrl: "https://kemhan.go.id",
      description: "Riset kemandirian teknologi pertahanan nasional, rompi taktis cerdas, dan standarisasi sensorik militer Indonesia.",
    },
    {
      name: "Telkom University",
      category: "Institusi Pendidikan Tinggi",
      logoUrl: "/assets/images/telu.png",
      websiteUrl: "https://telkomuniversity.ac.id",
      description: "Pusat Unggulan IPTEKS Perguruan Tinggi (PUI-PT) Fakultas Ilmu Terapan — Pencetak inovasi rekayasa sensorik terapan.",
    },
  ];

  for (const ptr of partners) {
    const existing = await prisma.partner.findFirst({ where: { name: ptr.name } });
    if (existing) {
      await prisma.partner.update({
        where: { id: existing.id },
        data: ptr,
      });
    } else {
      await prisma.partner.create({ data: ptr });
    }
  }
  console.log(`✅ Seeded ${partners.length} partners.`);

  // ==========================================
  // 5. Seed News (6 Articles)
  // ==========================================
  const newsItems = [
    {
      slug: "kolaborasi-riset-pindad-stasrg",
      title: "CoE STAS-RG dan PT Pindad Luncurkan Uji Coba Lapangan Smart Mannequin Generasi II",
      titleEn: "CoE STAS-RG & PT Pindad Launch Field Testing of Smart Mannequin Gen II",
      category: "Kerjasama",
      excerpt: "Dummy uji impak antropometri buatan anak bangsa sukses melalui uji ledakan dan getaran dinamis pada panser militer Anoa 6x6.",
      content: "Pusat Unggulan IPTEKS STAS-RG Telkom University bersama PT Pindad (Persero) resmi menguji coba prototipe Smart Mannequin Generasi II di fasilitas uji militer Bandung. Sensor akselerometer multi-axis mampu merekam impak kinetik hingga 500g dengan presisi tinggi, membuka jalan bagi kemandirian uji keselamatan alutsista dalam negeri tanpa ketergantungan dummy impor.",
      coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
      author: "Humas STAS-RG",
      isPublished: true,
      publishedAt: new Date("2025-08-15T09:00:00Z"),
    },
    {
      slug: "prestasi-publikasi-scopus-q1-2025",
      title: "Paper Riset Antena Radar C-Band STAS-RG Tembus Jurnal IEEE Trans. Antennas (Scopus Q1)",
      titleEn: "STAS-RG C-Band Radar Antenna Research Published in IEEE TAP Q1",
      category: "Prestasi",
      excerpt: "Pencapaian internasional membuktikan kualitas keilmuan civitas akademika Telkom University di kancah radar pertahanan global.",
      content: "Naskah ilmiah berjudul 'Design and Realization of Microstrip Antenna Array for C-Band Radar Applications' yang diketuai oleh Dr. Heroe Wijanto resmi diterbitkan pada jurnal prestisius IEEE Transactions on Antennas and Propagation. Riset ini menghadirkan efisiensi radiasi di atas 85% dengan side-lobe suppression optimal untuk pemantauan pesisir.",
      coverImage: "https://images.unsplash.com/photo-1517420704952-d9f39e95b43e?w=800&auto=format&fit=crop&q=80",
      author: "Tim Riset STAS-RG",
      isPublished: true,
      publishedAt: new Date("2025-07-28T14:30:00Z"),
    },
    {
      slug: "mou-len-industri-radar-maritim",
      title: "Penandatanganan MoU dengan PT Len Industri: Akselerasi Radar Maritim Nasional",
      titleEn: "MoU Signing with PT Len Industri: Accelerating National Maritime Radar R&D",
      category: "Kerjasama",
      excerpt: "Kemitraan strategis dalam pengembangan modul phased-array transceiver untuk radar navigasi dan surveillance kapal patroli cepat.",
      content: "Bertempat di Gedung Selaru Telkom University, CoE STAS-RG menandatangani nota kesepahaman (MoU) bersama divisi Radar PT Len Industri. Kerja sama difokuskan pada pengujian hardware-in-the-loop dan implementasi pemrosesan sinyal digital radar berbasis FPGA.",
      coverImage: "https://images.unsplash.com/photo-1577962917302-cd874c4e31d2?w=800&auto=format&fit=crop&q=80",
      author: "Divisi Kemitraan",
      isPublished: true,
      publishedAt: new Date("2025-06-10T10:00:00Z"),
    },
    {
      slug: "biofarma-deploy-intellimice-station",
      title: "Bio Farma Sukses Uji Operasional Stasiun AI Intellimice untuk Uji Klinis Hewan",
      titleEn: "Bio Farma Successfully Deploys Intellimice AI Station for Clinical Animal Testing",
      category: "Riset",
      excerpt: "Sistem computer vision non-kontak mampu mempercepat pencatatan parameter biologis hewan uji hingga 400% lebih cepat dibanding manual.",
      content: "Stasiun Intellimice yang dikembangkan oleh tim biomedis STAS-RG kini telah beroperasi di laboratorium riset PT Bio Farma. Teknologi ini mengeliminasi stres fisik pada hewan uji melalui pengukuran bobot otomatis tanpa kontak dan pembacaan pola suhu termal tubuh waktu nyata.",
      coverImage: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=800&auto=format&fit=crop&q=80",
      author: "Tim Riset Biomedis",
      isPublished: true,
      publishedAt: new Date("2025-05-22T11:15:00Z"),
    },
    {
      slug: "juara-gold-medal-pameran-hankam-2025",
      title: "STAS-RG Raih Medali Emas di Ajang Pameran Teknologi Terapan Pertahanan Nasional",
      titleEn: "STAS-RG Wins Gold Medal at National Applied Defense Technology Expo 2025",
      category: "Prestasi",
      excerpt: "Inovasi Automation Weapon Rack dan Smart Mannequin dinobatkan sebagai karya terapan terbaik kategori instrumen alutsista mandiri.",
      content: "Dalam pameran Inovasi Teknologi Pertahanan Nasional yang diselenggarakan di Jakarta, stan CoE STAS-RG menarik perhatian juri dan pengunjung dengan demonstrasi live pemindaian getaran dummy militer dan sistem rak senjata otomatis berbasis enkripsi biometrik.",
      coverImage: "https://images.unsplash.com/photo-1581092335397-9583fe92d232?w=800&auto=format&fit=crop&q=80",
      author: "Humas STAS-RG",
      isPublished: true,
      publishedAt: new Date("2025-04-18T16:00:00Z"),
    },
    {
      slug: "guest-lecture-international-antenna",
      title: "Kuliah Pakar Internasional: Perkembangan Antena Reconfigurable untuk Satelit LEO",
      titleEn: "International Guest Lecture: Advanced Reconfigurable Antennas for LEO Satellites",
      category: "Event",
      excerpt: "Menghadirkan narasumber peneliti global untuk mendiskusikan tantangan telemetri satelit orbit rendah dan telekomunikasi ruang angkasa.",
      content: "CoE STAS-RG menyelenggarakan seri kuliah umum hybrid yang dihadiri lebih dari 300 peserta akademisi dan industri. Diskusi membahas konvergensi material dielektrik canggih dan integrasi array beamforming pada platform cubesat modern.",
      coverImage: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
      author: "Sekretariat Lab",
      isPublished: true,
      publishedAt: new Date("2025-03-05T13:00:00Z"),
    },
  ];

  for (const n of newsItems) {
    await prisma.news.upsert({
      where: { slug: n.slug },
      update: n,
      create: n,
    });
  }
  console.log(`✅ Seeded ${newsItems.length} news items.`);

  // ==========================================
  // 6. Seed Programs / Inisiatif Riset (4 Programs)
  // ==========================================
  const events = [
    {
      slug: "open-mind-forum-riset",
      title: "Open Mind: Sesi Curah Pendapat & Riset Terapan",
      category: "Open Mind",
      speaker: "Dr. Heroe Wijanto & Peneliti STAS-RG",
      description: "A collaborative sharing forum for discussing current applied-science problems, early prototypes, and research opportunities across the lab network.",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
      documentationUrl: "https://stas-rg.com/programs",
      status: "ACTIVE",
    },
    {
      slug: "kolokium-riset-pertahanan-2025",
      title: "Kolokium Riset Pertahanan & Biomekanik Modern",
      category: "Kolokium Riset",
      speaker: "Tim Riset Biomekanik & Pertahanan",
      description: "Forum telaah mendalam implementasi sensorik cerdas pada instrumen uji keselamatan militer, akselerometer piezoelektrik, dan standar keselamatan terapan.",
      image: "https://images.unsplash.com/photo-1511578314322-379afb476865?w=800&auto=format&fit=crop&q=80",
      documentationUrl: "https://stas-rg.com",
      status: "ACTIVE",
    },
    {
      slug: "workshop-tinyml-edge-ai-biomedis",
      title: "Lokakarya Teknis: TinyML & Edge AI Sensor Biomedis",
      category: "Workshop Teknis",
      speaker: "Fatin Naufal, S.T., M.T. & Tim AI",
      description: "Inisiatif penguatan kompetensi hands-on arsitektur TinyML quantized untuk inferensi cerdas pada mikrokontroler berdaya ultra rendah.",
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&auto=format&fit=crop&q=80",
      documentationUrl: "https://stas-rg.com",
      status: "ACTIVE",
    },
    {
      slug: "fellowship-riset-radar-cband",
      title: "Inisiatif Riset & Mentoring: Antena Phased Array C-Band",
      category: "Mentoring & Fellowship",
      speaker: "Dr. Ratna Mayasari, S.T., M.T.",
      description: "Program mentoring riset terapan bagi mahasiswa dan asisten peneliti dalam perancangan antena mikrostrip bergain tinggi dan simulasi RF.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&auto=format&fit=crop&q=80",
      documentationUrl: "https://stas-rg.com",
      status: "ACTIVE",
    },
  ];

  for (const ev of events) {
    await (prisma as any).event.upsert({
      where: { slug: ev.slug },
      update: ev,
      create: ev,
    });
  }
  console.log(`✅ Seeded ${events.length} programs.`);

  // ==========================================
  // 7. Seed Team Members (8 Team Members)
  // ==========================================
  const teamMembers = [
    {
      name: "Dr. Heroe Wijanto, Ir., M.T.",
      title: "Ketua Center of Excellence (CoE) STAS-RG",
      role: "Ketua & Peneliti Utama",
      category: "Dosen Peneliti",
      bio: "Pakar senior di bidang Antena Mikrostrip, Propagasi Gelombang Mikro, dan Rekayasa Sistem Instrumentasi Pertahanan dengan pengalaman lebih dari 25 tahun.",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80",
      email: "heroe.wijanto@telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com/citations?user=heroe",
      linkedinUrl: "https://linkedin.com/in/heroe-wijanto",
      displayOrder: 1,
    },
    {
      name: "Dr. Ratna Mayasari, S.T., M.T.",
      title: "Wakil Ketua & Peneliti Telekomunikasi Nirkabel",
      role: "Peneliti Utama",
      category: "Dosen Peneliti",
      bio: "Fokus keilmuan pada Wireless Propagation, Reconfigurable Antennas, dan Jaringan Sensor Nirkabel Pita Lebar untuk aplikasi sipil dan militer.",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80",
      email: "ratna.mayasari@telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com/citations?user=ratna",
      linkedinUrl: "https://linkedin.com/in/ratna-mayasari",
      displayOrder: 2,
    },
    {
      name: "Fatin Naufal, S.T., M.T.",
      title: "Koordinator Riset Biomedis & Computer Vision",
      role: "Peneliti Utama",
      category: "Dosen Peneliti",
      bio: "Spesialisasi riset pada Edge AI, TinyML, Computer Vision, dan Telemetri Sensorik Medis Terapan tanpa kontak.",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80",
      email: "fatin.naufal@telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com/citations?user=fatin",
      linkedinUrl: "https://linkedin.com/in/fatin-naufal",
      displayOrder: 3,
    },
    {
      name: "Ir. Bambang Setiadi, M.Eng.",
      title: "Peneliti Senior Sistem Kendali & Mekatronika",
      role: "Peneliti Senior",
      category: "Dosen Peneliti",
      bio: "Berpengalaman dalam instrumentasi aktuator presisi, kontrol adaptif, dan sistem telemetri drone pemantau lahan agromaritim.",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&auto=format&fit=crop&q=80",
      email: "bambang.setiadi@telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com/citations?user=bambang",
      linkedinUrl: "https://linkedin.com/in/bambang-setiadi",
      displayOrder: 4,
    },
    {
      name: "Ahmad Fajar Prasetya",
      title: "Hardware Lead & Research Assistant",
      role: "Asisten Peneliti",
      category: "Asisten Riset",
      bio: "Spesialisasi embedded system firmware (C/C++), multilayer high-speed PCB layout, dan integrasi bus CAN-Bus instrumen alutsista.",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80",
      email: "student@student.telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com",
      githubUrl: "https://github.com",
      displayOrder: 5,
    },
    {
      name: "Sarah Az-Zahra, S.Tr.Kom.",
      title: "AI Vision & Deep Learning Specialist",
      role: "Asisten Peneliti",
      category: "Asisten Riset",
      bio: "Riset pada arsitektur neural network konvolusional untuk segmentasi termal dan klasifikasi biometrik hewan laboratorium.",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80",
      email: "sarah.azzahra@stas.telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com",
      linkedinUrl: "https://linkedin.com",
      displayOrder: 6,
    },
    {
      name: "Naufal Dzaky Ramadhan",
      title: "Cloud & IoT Systems Engineer",
      role: "Mahasiswa Riset",
      category: "Mahasiswa Riset",
      bio: "Fokus pada arsitektur backend data telemetry berskala besar, MQTT brokers terdistribusi, dan dashboard visualisasi performa real-time.",
      photo: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=400&auto=format&fit=crop&q=80",
      email: "dzaky.ramadhan@student.telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com",
      githubUrl: "https://github.com",
      displayOrder: 7,
    },
    {
      name: "Muhammad Rizky Pratama",
      title: "RF & Antenna Testing Fellow",
      role: "Mahasiswa Riset",
      category: "Mahasiswa Riset",
      bio: "Pengujian karakteristik antena di anechoic chamber, pengukuran VSWR dan gain menggunakan Vector Network Analyzer (VNA).",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&auto=format&fit=crop&q=80",
      email: "rizky.pratama@student.telkomuniversity.ac.id",
      scholarUrl: "https://scholar.google.com",
      githubUrl: "https://github.com",
      displayOrder: 8,
    },
  ];

  for (const m of teamMembers) {
    const existing = await prisma.teamMember.findFirst({ where: { name: m.name } });
    if (existing) {
      await prisma.teamMember.update({
        where: { id: existing.id },
        data: m,
      });
    } else {
      await prisma.teamMember.create({ data: m });
    }
  }
  console.log(`✅ Seeded ${teamMembers.length} team members.`);

  // ==========================================
  // 8. Seed Collaboration Proposals
  // ==========================================
  const demoProposals = [
    {
      trackingCode: "PROP-2025-PINDAD-01",
      type: "INDUSTRY_PARTNERSHIP",
      applicantName: "Mayor Cpl. Ir. Hendra Gunawan",
      email: "hendra.gunawan@pindad.com",
      phone: "+62 812-3344-9988",
      organization: "PT. Pindad (Persero) — Divisi Senjata & Munisi Khusus",
      department: "Pusat Penelitian & Pengembangan Alutsista",
      position: "Kepala Tim Uji Balistik & Sensor",
      title: "Uji Validasi Sensor Dinamis Impak Ledakan Smart Mannequin Tahap II",
      topicCategory: "Alutsista & Radar",
      objectives: "Melakukan kalibrasi presisi tinggi pada sensor piezoelektrik akselerometer 500g di bawah simulasi beban getaran artileri dan ledakan amunisi taktis.",
      proposedDuration: "6 Bulan",
      status: "ACCEPTED",
      adminNotes: "Disetujui oleh Ketua CoE STAS-RG. MoU dan jadwal uji lapang siap dieksekusi di Lab Uji Militer.",
      reviewedBy: "Dr. Heroe Wijanto, Ir., M.T.",
    },
    {
      trackingCode: "PROP-2025-BIOFARMA-02",
      type: "JOINT_STUDY",
      applicantName: "Dr. apt. Citra Lestari, M.Biomed.",
      email: "citra.lestari@biofarma.co.id",
      phone: "+62 811-9988-1122",
      organization: "PT. Bio Farma (Persero)",
      department: "Divisi R&D Vaksin Klinis",
      position: "Senior Research Scientist",
      title: "Ekspansi Dataset Visi Komputer Intellimice untuk Hewan Uji Vaksin Batch II",
      topicCategory: "Biomedis",
      objectives: "Mengintegrasikan modul deteksi anomali suhu termal berbasis micro-bolometer ke stasiun klasifikasi hewan uji steril.",
      proposedDuration: "12 Bulan",
      status: "UNDER_REVIEW",
      adminNotes: "Dalam proses peninjauan teknis bersama Koordinator Riset Biomedis.",
      reviewedBy: "Fatin Naufal, S.T., M.T.",
    },
    {
      trackingCode: "PROP-2025-LEN-03",
      type: "INDUSTRY_PARTNERSHIP",
      applicantName: "Eko Prasetyo, S.T., M.T.",
      email: "eko.prasetyo@len.co.id",
      phone: "+62 813-7766-5544",
      organization: "PT. Len Industri (Persero)",
      department: "Unit Bisnis Radar & Elektronika Pertahanan",
      position: "Radar RF Engineering Lead",
      title: "Pengujian Karakteristik Antena Phased Array Radar C-Band di Anechoic Chamber",
      topicCategory: "Alutsista & Radar",
      objectives: "Mengukur radiation pattern, axial ratio, dan return loss S11 antena array mikrostrip 24 dBi pada frekuensi 5.6 GHz.",
      proposedDuration: "3 Bulan",
      status: "PENDING",
      adminNotes: "Proposal baru diterima, menunggu jadwal peninjauan komite lab.",
    },
    {
      trackingCode: "PROP-2025-INTERN-04",
      type: "RESEARCH_INTERNSHIP",
      applicantName: "Dimas Arya Wijaya",
      email: "dimas.arya@student.telkomuniversity.ac.id",
      phone: "+62 857-1122-3344",
      organization: "Universitas Telkom",
      department: "S1 Teknik Telekomunikasi",
      position: "Mahasiswa Tingkat Akhir (Semester 7)",
      title: "Magang Riset: Implementasi Filter Kalman pada Telemetri Sensor IMU",
      topicCategory: "IoT & Telemetri",
      objectives: "Mengimplementasikan fusi data filter Kalman pada sensor giroskop dan akselerometer untuk estimasi orientasi stabil kendaraan tempur.",
      proposedDuration: "4 Bulan",
      status: "ACCEPTED",
      adminNotes: "Lulus seleksi berkas dan wawancara teknis. Bergabung per 1 Oktober 2025.",
      reviewedBy: "Ahmad Fajar Prasetya",
    },
  ];

  for (const pr of demoProposals) {
    await prisma.collaborationProposal.upsert({
      where: { trackingCode: pr.trackingCode },
      update: pr,
      create: pr,
    });
  }
  console.log(`✅ Seeded ${demoProposals.length} collaboration proposals.`);

  // ==========================================
  // 9. Seed Site Settings (Hero, Stats, Vision/Mission, History, Contact)
  // ==========================================
  const defaultSettings = [
    {
      key: "hero",
      value: JSON.stringify({
        tag: "Center of Excellence — STAS-RG",
        title: "Sustainable Technology and Applied Sciences",
        highlight: "Research Group",
        subtitle: "Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) berperan untuk melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, Training For Professional & Student, Seminar & Expo, Gathering & Book Review, Publikasi serta Tindak Lanjut Obyektif Ilmiah guna meningkatkan kinerja Universitas Telkom.",
        primaryBtnText: "Eksplorasi Riset",
        primaryBtnLink: "#research",
        secondaryBtnText: "Hubungi Lab",
        secondaryBtnLink: "/contact",
      }),
    },
    {
      key: "stats",
      value: JSON.stringify({
        tag: "Statistik & Dampak Nyata",
        title: "Pencapaian Riset Laboratorium",
        items: [
          { number: "24+", label: "Prototipe Terapan", sub: "Pertahanan, Biomedis & IoT" },
          { number: "35+", label: "Publikasi Bereputasi", sub: "Scopus Q1/Q2 & IEEE Indexed" },
          { number: "12+", label: "Mitra Industri & BUMN", sub: "PT Pindad, PT Len, Bio Farma" },
          { number: "100%", label: "Karya Terverifikasi", sub: "Uji Lapangan & Mil-Std" },
        ],
      }),
    },
    {
      key: "vision_mission",
      value: JSON.stringify({
        tag: "Visi & Misi Unggulan",
        title: "Arah Riset & Dedikasi Keilmuan",
        vision: "Menjadi pusat riset unggulan bereputasi internasional dalam bidang teknologi berkelanjutan, sains terapan, dan inovasi industri yang berdaya saing global serta memberikan kontribusi nyata bagi Universitas Telkom dan bangsa.",
        missions: [
          "Melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, serta Publikasi Ilmiah bereputasi.",
          "Menyelenggarakan Training For Professional & Student, Seminar & Expo, Gathering & Book Review, serta tindak lanjut obyektif ilmiah.",
          "Meningkatkan kinerja Universitas Telkom dalam hal Research Income, Pelaksanaan Kegiatan Sumber Non-Tuition Fee (NTF), Kerja Sama Bisnis, Pengembangan Produk-Produk untuk NTF, dan Peningkatan Reputasi Institusi.",
        ],
      }),
    },
    {
      key: "history",
      value: JSON.stringify({
        tag: "Jejak Rekam Laboratorium",
        title: "Perjalanan & Transformasi Inovasi",
        milestones: [
          { year: "2018", title: "Inisiasi Riset Sensorik", desc: "Pendirian kelompok riset awal berfokus pada instrumen antena mikrostrip dan telemetri nirkabel pita lebar." },
          { year: "2021", title: "Kolaborasi Industri Pertahanan", desc: "Kemitraan strategis dengan PT Pindad dan PT Len dalam pengujian keselamatan kinetik dan radar maritim." },
          { year: "2024", title: "Pusat Unggulan IPTEKS (CoE)", desc: "Pengukuhan resmi sebagai Center of Excellence STAS-RG dengan fasilitas anechoic chamber dan lab edge-AI modern." },
        ],
      }),
    },
    {
      key: "contact",
      value: JSON.stringify({
        tag: "Hubungi Kami",
        title: "Kolaborasi Riset & Kemitraan",
        address: "Pusat Unggulan STAS-RG\nFakultas Ilmu Terapan, Universitas Telkom\nJl. Telekomunikasi No. 1, Terusan Buahbatu\nBandung, Jawa Barat 40257, Indonesia",
        email: "stas@telkomuniversity.ac.id",
        phone: "+62 22 756 4108",
        mapsUrl: "https://maps.google.com",
      }),
    },
  ];

  for (const s of defaultSettings) {
    await prisma.siteSetting.upsert({
      where: { key: s.key },
      update: { value: s.value },
      create: { key: s.key, value: s.value },
    });
  }
  console.log(`✅ Seeded site settings.`);

  console.log("🚀 Complete Rich Database Seeding Succeeded!");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
