"use client";
import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowRight,
  faCircleCheck,
  faCompass,
  faFlask,
  faBuilding,
  faAward,
  faShieldHalved,
  faTowerBroadcast,
  faHeartPulse,
  faSatelliteDish,
  faUsers,
  faHandshake,
  faMicrochip,
  faCogs,
  faNetworkWired,
  faCalendarCheck,
  faGraduationCap,
  faRocket,
  faQuoteLeft,
  faCheckCircle,
  faEnvelope,
  faMapMarkerAlt,
  faPhone,
  faRobot,
  faSpinner,
  faExternalLink,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

interface PartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  websiteUrl?: string | null;
  description?: string | null;
}

interface MilestoneItem {
  year: string;
  title: string;
  desc: string;
  tag?: string;
}

interface SiteSettingsData {
  vision_mission?: {
    tag?: string;
    title?: string;
    vision?: string;
    missions?: string[];
  };
  history?: {
    tag?: string;
    title?: string;
    description?: string;
    milestones?: MilestoneItem[];
  };
  stats?: {
    items?: { number: string; label: string; sub: string }[];
  };
}

export default function AboutPage() {
  const { language } = useLanguage();
  const isId = language !== "en";

  const [partners, setPartners] = useState<PartnerItem[]>([]);
  const [settings, setSettings] = useState<SiteSettingsData | null>(null);
  const [researchCount, setResearchCount] = useState<number>(8);
  const [pubsCount, setPubsCount] = useState<number>(10);
  const [teamCount, setTeamCount] = useState<number>(8);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Fetch Database Data
  useEffect(() => {
    let isMounted = true;

    const loadAboutData = async () => {
      try {
        const [settingsRes, partnersRes, teamRes, researchRes] = await Promise.all([
          fetch("/api/site-settings").then((r) => r.json()).catch(() => null),
          fetch("/api/partners").then((r) => r.json()).catch(() => null),
          fetch("/api/team").then((r) => r.json()).catch(() => null),
          fetch("/api/research").then((r) => r.json()).catch(() => null),
        ]);

        if (!isMounted) return;

        if (settingsRes?.success && settingsRes.data) {
          setSettings(settingsRes.data);
        }

        if (partnersRes?.success && Array.isArray(partnersRes.data)) {
          setPartners(partnersRes.data);
        }

        if (teamRes?.success && Array.isArray(teamRes.data)) {
          setTeamCount(teamRes.data.length);
        }

        if (researchRes?.success && Array.isArray(researchRes.data)) {
          setResearchCount(researchRes.data.length);
        }
      } catch (err) {
        console.error("Failed to load about page database data:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    loadAboutData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Default Fallbacks
  const defaultVision = isId
    ? "Menjadi pusat riset unggulan bereputasi internasional dalam bidang teknologi berkelanjutan, sains terapan, dan inovasi industri yang berdaya saing global serta memberikan kontribusi nyata bagi Universitas Telkom dan bangsa."
    : "To be an internationally recognized center of excellence in sustainable technology, applied sciences, and industrial innovation that delivers tangible socioeconomic value, institutional performance, and national impact.";

  const defaultMissions = isId
    ? [
        "Melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, serta Publikasi Ilmiah bereputasi.",
        "Menyelenggarakan Training For Professional & Student, Seminar & Expo, Gathering & Book Review, serta tindak lanjut obyektif ilmiah bagi sivitas akademika.",
        "Meningkatkan kinerja Universitas Telkom dalam hal Research Income, Pelaksanaan Kegiatan Sumber Non-Tuition Fee (NTF), Kerja Sama Bisnis, Pengembangan Produk-Produk untuk NTF, dan Peningkatan Reputasi Institusi.",
        "Menyediakan fasilitas pengujian terstandarisasi seperti Anechoic RF Chamber, Edge-AI Lab, dan stasiun telemetri CAN-Bus & IoT industri.",
      ]
    : [
        "Conducting high-impact Research, Consulting, Project Implementation, SCM Software Solutions, Customization, Industrial Attachment & Certification, and reputable scientific publications.",
        "Delivering Training for Professionals & Students, Seminars & Expos, Gatherings & Book Reviews, and following up on scientific research objectives.",
        "Enhancing Telkom University's institutional performance in Research Income, Non-Tuition Fee (NTF) activities, business partnerships, NTF product development, and institutional reputation.",
        "Providing standardized advanced testing facilities including Anechoic RF Chamber, Edge-AI Bench, and Industrial CAN-Bus & IoT Telemetry stations.",
      ];

  const defaultMilestones: MilestoneItem[] = [
    {
      year: "2018",
      tag: isId ? "Inisiasi Riset Awal" : "Initial Inception",
      title: isId ? "Pembentukan Kelompok Keahlian" : "Research Group Establishment",
      desc: isId
        ? "Pendirian kelompok riset berfokus pada instrumen antena mikrostrip, sensorik terapan, dan transmisi nirkabel pita lebar di Fakultas Ilmu Terapan Telkom University."
        : "Founding of the applied research cluster focusing on microstrip antennas, applied sensors, and wideband wireless transmission at Faculty of Applied Sciences.",
    },
    {
      year: "2022",
      tag: isId ? "Kemitraan Pertahanan" : "Defense Partnership",
      title: isId ? "Inisiasi Smart Mannequin PT Pindad" : "Smart Mannequin R&D with PT Pindad",
      desc: isId
        ? "Kolaborasi riset strategis bersama PT Pindad (Persero) untuk mengembangkan manekin antropometri uji impak ledakan panser militer Anoa 6x6."
        : "Strategic defense research partnership with PT Pindad to engineer bio-mimetic anthropometric crash-test dummies for armored combat vehicle blast safety.",
    },
    {
      year: "2024",
      tag: isId ? "Ekspansi Multi-Domain" : "Multi-Domain Expansion",
      title: isId ? "Pusat Unggulan IPTEK & Otomasi Cerdas" : "Center of Excellence & AI Automation",
      desc: isId
        ? "Ekspansi riset biomedis non-kontak bersama PT Bio Farma (Intellimice), telematika armada bersama PT TransTRACK, dan paten resmi Automation Weapon Rack DJKI."
        : "Expansion into contactless biomedical screening with Bio Farma, AI fleet telematics with TransTRACK, and registered DJKI patent for Smart Weapon Racks.",
    },
    {
      year: "2025 - 2026",
      tag: isId ? "Sains Terapan Unggul" : "Advanced Applied Science",
      title: isId ? "Akselerasi Edge-AI & Hilirisasi Nasional" : "Edge-AI Acceleration & Commercialization",
      desc: isId
        ? "Pengukuhan resmi CoE STAS-RG, operasional penuh anechoic RF chamber, pengujian radar C-Band maritim bersama PT Len Industri, dan hilirisasi produk terapan."
        : "Full operationalization of CoE STAS-RG, Anechoic RF Chamber, C-Band maritime radar arrays with PT Len Industri, and industry-grade prototype scaling.",
    },
  ];

  const visionText = (isId && settings?.vision_mission?.vision)
    ? settings.vision_mission.vision
    : defaultVision;
  const missionList = (isId && settings?.vision_mission?.missions?.length)
    ? settings.vision_mission.missions
    : defaultMissions;
  const milestonesList = (isId && settings?.history?.milestones?.length)
    ? settings.history.milestones
    : defaultMilestones;

  // 4 Core Research Pillars
  const researchPillars = [
    {
      icon: faShieldHalved,
      title: isId ? "Teknologi Pertahanan & Biomekanik" : "Defense Tech & Biomechanics",
      category: isId ? "Pilar I — Hankam Mandiri" : "Pillar I — Defense",
      desc: isId
        ? "Pengembangan dummy antropometri cerdas (Smart Mannequin), instrumen uji keselamatan ledakan panser militer, rompi taktis balistik, dan rak senjata otomatis berstandar MIL-STD-810H."
        : "Engineering smart anthropometric crash dummies, armored vehicle blast safety instrumentation, ballistic vitals tactical vests, and automated weapon security racks.",
      points: isId
        ? ["Sensor akselerometer piezoelektrik 500g", "Telemetri bus CAN-Bus kecepatan tinggi", "Paten invensi DJKI RI No. P00202309112"]
        : ["500g shock-tolerant piezoelectric accelerometers", "High-speed military CAN-Bus telemetry", "Registered DJKI Indonesian Patent No. P00202309112"],
    },
    {
      icon: faTowerBroadcast,
      title: isId ? "Gelombang Mikro, Radar & Antena" : "Microwaves, Radar & Antennas",
      category: isId ? "Pilar II — Telekomunikasi" : "Pillar II — RF & Radar",
      desc: isId
        ? "Riset dan karakterisasi antena mikrostrip phased-array bergain tinggi untuk radar maritim pesisir C-Band (5.4–5.8 GHz), beamforming adaptif, dan komunikasi satelit orbit rendah."
        : "Designing and characterizing high-gain phased-array microstrip antennas for C-Band coastal surveillance radar (5.4–5.8 GHz), adaptive beamforming, and satellite telemetry.",
      points: isId
        ? ["Penguatan 24 dBi dengan side-lobe suppression", "Uji radiasi di Anechoic Chamber RF", "Publikasi Scopus Q1 IEEE Transactions"]
        : ["24 dBi gain with optimal side-lobe suppression", "Anechoic RF chamber radiation validation", "Scopus Q1 IEEE Transactions Publication"],
    },
    {
      icon: faHeartPulse,
      title: isId ? "Biomedis & Computer Vision Terapan" : "Applied Biomedical & AI Vision",
      category: isId ? "Pilar III — Kesehatan Cerdas" : "Pillar III — Biomedical AI",
      desc: isId
        ? "Stasiun visi komputer non-kontak (Intellimice) untuk klasifikasi hewan uji farmasi bersama PT Bio Farma, sensor termal presisi ±0.2°C, dan wearable ECG TinyML berdaya ultra rendah."
        : "Contactless computer vision station (Intellimice) for pharmaceutical animal trials with Bio Farma, ±0.2°C thermal monitoring, and ultra-low-power TinyML ECG wearables.",
      points: isId
        ? ["Inferensi Edge-AI NPU 60 FPS waktu nyata", "Pengurangan stres hewan uji klinis hingga 100%", "Publikasi Scopus Q1 Computers in Biology"]
        : ["Real-time 60 FPS Edge-AI NPU inference", "100% elimination of manual animal stress", "Scopus Q1 Computers in Biology Publication"],
    },
    {
      icon: faSatelliteDish,
      title: isId ? "IoT Industri, Telematika & Agromaritim" : "Industrial IoT & Agromaritime",
      category: isId ? "Pilar IV — Smart Living" : "Pillar IV — Industrial IoT",
      desc: isId
        ? "Modul telematika armada berbasis CAN-Bus J1939 bersama PT TransTRACK, drone inspeksi multispektral NDVI perkebunan, dan sensor node terdistribusi LoRaWAN jarak jauh."
        : "Vehicle fleet CAN-Bus telemetry with TransTRACK, multispectral NDVI agro-drone crop health mapping, and long-range distributed LoRaWAN mesh networks.",
      points: isId
        ? ["Analitik prediktif kegagalan transmisi mesin", "Presisi indeks vegetasi multispektral RTK", "Jaringan mesh sensor nirkabel berjangkauan luas"]
        : ["Predictive engine transmission analytics", "Centimeter-precision RTK multispectral NDVI", "Long-range distributed wireless sensor mesh"],
    },
  ];

  // 4 Lab Facilities
  const labFacilities = [
    {
      icon: faTowerBroadcast,
      title: isId ? "Anechoic RF & Microwave Chamber" : "Anechoic RF & Microwave Chamber",
      subtitle: isId ? "Karakterisasi Antena & Pola Radiasi" : "Antenna Characterization & Radiation Pattern",
      desc: isId
        ? "Ruang uji khusus bebas pantulan gelombang elektromagnetik untuk pengukuran presisi return loss S11, VSWR, penguatan gain antena, dan polarisasi radar hingga frekuensi 12 GHz."
        : "Reflection-free electromagnetic testing chamber for precise S11 return loss, VSWR, antenna gain, and radar polarization benchmarking up to 12 GHz.",
    },
    {
      icon: faMicrochip,
      title: isId ? "Edge-AI & TinyML Computing Bench" : "Edge-AI & TinyML Computing Bench",
      subtitle: isId ? "Akselerasi Inferensi NPU & On-Device Vision" : "NPU Inference Acceleration & On-Device Vision",
      desc: isId
        ? "Bench workstation komputasi performa tinggi terintegrasi NPU Hailo-8 (26 TOPS) dan NVIDIA Edge GPU untuk pelatihan model kuantisasi dan inferensi computer vision latensi rendah."
        : "High-performance computing bench with Hailo-8 NPU (26 TOPS) and NVIDIA Edge GPUs for quantized model training and sub-millisecond on-device inference.",
    },
    {
      icon: faNetworkWired,
      title: isId ? "Stasiun Uji Telemetri CAN-Bus & Sensorik" : "CAN-Bus & Sensor Telemetry Station",
      subtitle: isId ? "Simulasi Bus Kendaraan Tempur & LoRa" : "Armored Combat Bus & LoRaWAN Simulation",
      desc: isId
        ? "Stasiun uji diagnostik bus data kendaraan militer CAN 2.0B / J1939, rig getaran kalibrasi akselerometer, dan penganalisis spektrum nirkabel jarak jauh."
        : "Diagnostic station for military vehicle data-bus CAN 2.0B / J1939, accelerometer calibration shock rigs, and long-range wireless spectrum analyzers.",
    },
    {
      icon: faCogs,
      title: isId ? "Fabrikasi PCB Milling & Prototyping" : "PCB Milling & Rapid Prototyping",
      subtitle: isId ? "Perakitan Cepat Prototipe Keras" : "Rapid Hardware Prototyping & Soldering",
      desc: isId
        ? "Mesin CNC PCB milling presisi tinggi untuk pembuatan jalur sirkuit mikrostrip multilayer, stasiun solder SMD berstandar industri, dan fasilitas perakitan casing IP65."
        : "High-precision CNC PCB milling machine for multilayer microstrip circuit prototyping, industrial SMD soldering stations, and IP65 enclosure fabrication.",
    },
  ];

  // Core Values
  const coreValues = [
    {
      icon: faFlask,
      title: isId ? "Keunggulan Riset Terapan" : "Applied Research Excellence",
      desc: isId
        ? "Memprioritaskan luaran riset yang dapat diuji nyata di lapangan, tersertifikasi standar industri, dan siap dihilirisasi."
        : "Prioritizing field-validated, industry-certified prototypes ready for immediate commercial deployment.",
    },
    {
      icon: faShieldHalved,
      title: isId ? "Integritas & Standar Militer" : "Integrity & Military Standards",
      desc: isId
        ? "Kepatuhan ketat terhadap metodologi ilmiah, keamanan data terenkripsi, dan standar ketahanan militer MIL-STD."
        : "Rigorous scientific methodology, encrypted data security, and compliance with military ruggedness standards.",
    },
    {
      icon: faGraduationCap,
      title: isId ? "Pemberdayaan Talenta Vokasi" : "Vocational Talent Empowerment",
      desc: isId
        ? "Melibatkan mahasiswa secara langsung dalam proyek nyata BUMN dan industri guna mencetak insinyur riset kelas dunia."
        : "Involving engineering students directly in real-world state enterprise projects to build world-class researchers.",
    },
    {
      icon: faHandshake,
      title: isId ? "Kemitraan Terbuka Berkelanjutan" : "Open Sustainable Partnerships",
      desc: isId
        ? "Membangun sinergi jangka panjang dengan mitra pemerintah, BUMN strategis, dan lembaga riset internasional."
        : "Fostering long-term synergies with governmental bodies, defense enterprises, and global academic hubs.",
    },
  ];

  return (
    <div className="w-full pt-28 pb-24 bg-[#FFFFFF] dark:bg-[#000000] transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        

        {/* 1. Hero Banner: Solid Dark Themed with Primary Green Accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative bg-[#000000] text-white rounded-3xl md:rounded-[48px] md:rounded-tr-[80px] md:rounded-bl-[80px] p-8 sm:p-12 lg:p-16 border border-slate-800 overflow-hidden mb-16"
        >
          {/* Decorative Concentric Circular Line Borders */}
          <div className="absolute -top-24 -right-24 w-[480px] h-[480px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -top-12 -right-12 w-[360px] h-[360px] rounded-full border border-dashed border-white/10 pointer-events-none" />
          <div className="absolute top-6 right-6 w-[240px] h-[240px] rounded-full border border-[#0AB600]/25 pointer-events-none" />
          <div className="absolute top-20 right-20 w-[120px] h-[120px] rounded-full border border-white/10 pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full border border-white/5 pointer-events-none" />
          <div className="absolute -bottom-12 -left-12 w-48 h-48 rounded-full border border-[#0AB600]/15 pointer-events-none" />

          <div className="relative z-10 max-w-4xl">
            {/* Tag Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#166000] border border-[#0AB600]/40 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-5">
              <FontAwesomeIcon icon={faCompass} className="w-3.5 h-3.5" />
              <span>
                {isId ? "PUSAT UNGGULAN IPTEK • FAKULTAS ILMU TERAPAN" : "CENTER OF EXCELLENCE • APPLIED SCIENCES"}
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white mb-5 leading-tight">
              {isId
                ? "Pusat Unggulan Sustainable Technology & Applied Sciences"
                : "Center of Excellence in Sustainable Technology & Applied Sciences"}
            </h1>

            {/* Description */}
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed mb-8 max-w-3xl font-normal">
              {isId
                ? "Pusat riset rekayasa terapan di Fakultas Ilmu Terapan Universitas Telkom yang mengintegrasikan riset multidisiplin, konsultasi industri, solusi software SCM, sertifikasi, serta penguatan kinerja dan pendapatan non-tuition fee (NTF) institusi."
                : "A premier applied research center at the Faculty of Applied Sciences, Telkom University, integrating multidisciplinary research, industrial consulting, SCM software solutions, certification, and institutional NTF performance."}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 mb-10">
              <Link
                href="/research"
                className="btn-soft-primary px-6 py-3 text-xs sm:text-sm"
              >
                <FontAwesomeIcon icon={faFlask} className="w-4 h-4" />
                <span>{isId ? "Jelajahi Riset Terapan" : "Explore Applied Research"}</span>
              </Link>
              <Link
                href="/research"
                className="btn-soft-dark px-6 py-3 text-xs sm:text-sm"
              >
                <FontAwesomeIcon icon={faUsers} className="w-4 h-4 text-[#0AB600]" />
                <span>{isId ? "Eksplorasi Riset" : "Explore Research"}</span>
              </Link>
              <Link
                href="/contact"
                className="btn-soft-outline px-6 py-3 text-xs sm:text-sm"
              >
                <FontAwesomeIcon icon={faHandshake} className="w-4 h-4 text-[#0AB600]" />
                <span>{isId ? "Hubungi Kami" : "Contact Us"}</span>
              </Link>
            </div>

            {/* Live Database Metric Chips */}
            <div className="pt-6 border-t border-slate-800/90 grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-xl sm:text-2xl font-black text-[#0AB600] block mb-0.5">
                  {researchCount}+
                </span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                  {isId ? "Prototipe Riset" : "Prototypes"}
                </span>
                <span className="text-[10px] text-slate-400">
                  {isId ? "Alutsista & Biomedis" : "Defense & Biomedical"}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-xl sm:text-2xl font-black text-[#0AB600] block mb-0.5">
                  {pubsCount}+
                </span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                  {isId ? "Publikasi & Paten" : "Papers & Patents"}
                </span>
                <span className="text-[10px] text-slate-400">
                  {isId ? "Scopus Q1 & DJKI" : "Scopus Q1 & DJKI"}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-xl sm:text-2xl font-black text-[#0AB600] block mb-0.5">
                  {partners.length > 0 ? `${partners.length}+` : "8+"}
                </span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                  {isId ? "Mitra Strategis" : "Partners"}
                </span>
                <span className="text-[10px] text-slate-400">
                  {isId ? "BUMN & Industri" : "State & Industry"}
                </span>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800">
                <span className="text-xl sm:text-2xl font-black text-[#0AB600] block mb-0.5">
                  {teamCount}+
                </span>
                <span className="text-[11px] font-bold text-white uppercase tracking-wider block">
                  {isId ? "Dewan Peneliti" : "Researchers"}
                </span>
                <span className="text-[10px] text-slate-400">
                  {isId ? "Dosen & Asisten" : "Faculty & Fellows"}
                </span>
              </div>
            </div>

          </div>
        </motion.div>

        {/* 2. Profil & Narasi Laboratorium (Overview Showcase) */}
        <div className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-[#070D18] rounded-3xl md:rounded-[44px] md:rounded-tl-[72px] md:rounded-br-[72px] p-8 sm:p-12 border border-slate-200 dark:border-slate-800 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center shadow-xs"
          >
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#0AB600]/10 dark:bg-[#0AB600]/20 text-[#0AB600] text-xs font-bold uppercase tracking-wider mb-4 border border-[#0AB600]/30">
                <FontAwesomeIcon icon={faBuilding} className="w-3.5 h-3.5" />
                <span>{isId ? "PERAN & MANDAT PUSAT UNGGULAN" : "STRATEGIC ROLES & MANDATES"}</span>
              </div>
              
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-4 tracking-tight leading-snug">
                {isId
                  ? "Pusat Riset, Konsultasi, Solusi SCM & Penguatan Kinerja Institusi"
                  : "Applied Research, Consulting, SCM Solutions & Institutional Performance"}
              </h2>
              
              <div className="space-y-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                <p>
                  {isId
                    ? "Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) adalah kelompok riset unggulan di Fakultas Ilmu Terapan, Universitas Telkom. CoE STAS-RG berperan untuk melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, Training For Professional & Student, Seminar & Expo, Gathering & Book Review, Publikasi serta Tindak Lanjut Obyektif Ilmiah."
                    : "Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) is a leading applied research center at the Faculty of Applied Sciences, Telkom University. CoE STAS-RG plays a vital role in conducting Research, Consulting, Project Implementation, SCM Software Solutions, Customization, Industrial Attachment & Certification, Training for Professionals & Students, Seminars & Expos, Gatherings & Book Reviews, Publications, and Scientific Objective Follow-ups."}
                </p>
                <p>
                  {isId
                    ? "STAS-RG bertugas untuk meningkatkan kinerja Universitas Telkom setidaknya dalam hal Research Income, Pelaksanaan Kegiatan Sumber Non-Tuition Fee (NTF), Kerja Sama Bisnis, Pengembangan Produk-Produk untuk NTF, Peningkatan Reputasi Institusi, dan lain-lain melalui sinergi berkelanjutan bersama mitra industri dan BUMN."
                    : "STAS-RG is tasked with enhancing Telkom University's institutional performance, particularly in Research Income, Non-Tuition Fee (NTF) generation, business partnerships, product development for NTF, and institutional reputation enhancement through sustainable industry synergies."}
                </p>
              </div>

              {/* 4 Key Pillars Checkpoints */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mt-6 pt-6 border-t border-slate-100 dark:border-slate-800">
                <div className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 font-semibold">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                  <span>{isId ? "Research, Consulting & Project Implementation" : "Research, Consulting & Project Implementation"}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 font-semibold">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                  <span>{isId ? "SCM Software Solution & Customization" : "SCM Software Solution & Customization"}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 font-semibold">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                  <span>{isId ? "Industrial Attachment & Certification" : "Industrial Attachment & Certification"}</span>
                </div>
                <div className="flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200 font-semibold">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-4 h-4 text-[#0AB600] shrink-0 mt-0.5" />
                  <span>{isId ? "Training, Seminar, Expo & Produk NTF" : "Training, Seminar, Expo & NTF Products"}</span>
                </div>
              </div>
            </div>

            {/* Team Artwork with Badge */}
            <div className="lg:col-span-5 relative">
              <div className="relative h-80 sm:h-96 w-full rounded-2xl md:rounded-3xl md:rounded-br-[64px] overflow-hidden bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
                <Image
                  src="/assets/images/team.jpg"
                  alt="CoE STAS-RG Team and Laboratory"
                  fill
                  className="object-cover"
                  priority
                />
              </div>

              {/* Floating Verified Chip */}
              <div className="absolute -bottom-5 -left-4 sm:left-4 p-3.5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#0AB600] text-white flex items-center justify-center font-bold">
                  <FontAwesomeIcon icon={faAward} className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 dark:text-white">
                    {isId ? "PUI-PT Fakultas Ilmu Terapan" : "Center of Excellence FIT"}
                  </h4>
                  <p className="text-[10px] text-slate-500 dark:text-slate-400 font-medium">
                    {isId ? "Universitas Telkom, Bandung" : "Telkom University, Bandung"}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* 3. Empat Pilar Riset Strategis (Core Research Pillars) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faFlask} className="w-3.5 h-3.5" />
              <span>{isId ? "PILAR RISET KEILMUAN" : "RESEARCH PILLARS"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? "Fokus Keahlian & Spesialisasi Laboratorium" : "Core Laboratory Specializations & Research Focus"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
              {isId
                ? "Seluruh agenda penelitian di CoE STAS-RG terbagi ke dalam 4 pilar terpadu yang memadukan rekayasa perangkat keras, kecerdasan buatan, dan komunikasi data nirkabel:"
                : "All research roadmaps at CoE STAS-RG are structured across four integrated pillars combining hardware engineering, AI, and wireless telemetry:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {researchPillars.map((p, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-[#0AB600] flex items-center justify-center group-hover:bg-[#0AB600] group-hover:text-white transition-colors">
                      <FontAwesomeIcon icon={p.icon} className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-900 text-[10.5px] font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      {p.category}
                    </span>
                  </div>

                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2.5">
                    {p.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-6">
                    {p.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-100 dark:border-slate-800 space-y-2">
                  {p.points.map((pt, ptIdx) => (
                    <div key={ptIdx} className="flex items-start gap-2 text-xs text-slate-700 dark:text-slate-300 font-medium">
                      <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5 text-[#0AB600] shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 4. Visi, Misi & Dedikasi Keilmuan (Database Synced) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faAward} className="w-3.5 h-3.5" />
              <span>{isId ? "ARAH STRATEGIS" : "STRATEGIC DIRECTION"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? (settings?.vision_mission?.title || "Visi & Misi Unggulan Laboratorium") : "Laboratory Vision & Mission"}
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="lg:col-span-5 p-8 rounded-3xl bg-[#000000] text-white border border-slate-800 flex flex-col justify-between shadow-xl"
            >
              <div>
                <div className="w-12 h-12 rounded-2xl bg-[#166000] text-[#0AB600] flex items-center justify-center mb-6">
                  <FontAwesomeIcon icon={faQuoteLeft} className="w-5 h-5" />
                </div>

                <span className="text-xs font-extrabold uppercase tracking-widest text-[#0AB600] block mb-2">
                  {isId ? "VISI UTAMA" : "CORE VISION"}
                </span>

                {visionText?.includes("<") ? (
                  <div
                    className="rich-text-content text-sm sm:text-base text-slate-200 font-medium leading-relaxed italic mb-8"
                    dangerouslySetInnerHTML={{ __html: visionText }}
                  />
                ) : (
                  <blockquote className="text-sm sm:text-base text-slate-200 font-medium leading-relaxed italic mb-8">
                    "{visionText}"
                  </blockquote>
                )}
              </div>

              <div className="pt-5 border-t border-slate-800 text-xs text-slate-400">
                <span className="font-bold text-white block mb-1">
                  {isId ? "CoE STAS-RG Universitas Telkom" : "CoE STAS-RG Telkom University"}
                </span>
                <span>{isId ? "Bandung, Jawa Barat, Indonesia" : "Bandung, West Java, Indonesia"}</span>
              </div>
            </motion.div>

            {/* Mission Cards */}
            <div className="lg:col-span-7 space-y-4">
              <div className="text-xs font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                {isId ? "PILAR MISI RISET & HILIRISASI:" : "STRATEGIC MISSION PILLARS:"}
              </div>

              {missionList.map((mText, mIdx) => (
                <motion.div
                  key={mIdx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: mIdx * 0.1 }}
                  className="p-5 rounded-2xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 flex items-start gap-4 shadow-xs"
                >
                  <div className="w-8 h-8 rounded-xl bg-[#0AB600] text-white flex items-center justify-center font-black text-xs shrink-0 mt-0.5 shadow-xs">
                    {mIdx + 1}
                  </div>
                  <div className="flex-1">
                    <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 font-medium leading-relaxed">
                      {mText}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

          </div>
        </div>

        {/* 5. Nilai-Nilai Inti Laboratorium (Core Values) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
              <span>{isId ? "NILAI-NILAI INTI" : "CORE VALUES"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? "Prinsip Keilmuan & Integritas Kerja Lab" : "Scientific Principles & Operational Integrity"}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {coreValues.map((val, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: idx * 0.08 }}
                className="p-6 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-4">
                    <FontAwesomeIcon icon={val.icon} className="w-4 h-4" />
                  </div>
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                    {val.title}
                  </h3>
                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {val.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 6. Fasilitas Laboratorium & Pengujian Unggulan (Testing Facilities) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faCogs} className="w-3.5 h-3.5" />
              <span>{isId ? "FASILITAS RISET" : "LAB FACILITIES"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? "Infrastruktur & Stasiun Pengujian Terstandarisasi" : "Infrastructure & Standardized Testing Stations"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
              {isId
                ? "Didukung oleh instrumen perangkat keras mutakhir di Gedung Selaru Fakultas Ilmu Terapan untuk validasi prototipe:"
                : "Supported by modern hardware instruments at Selaru Building, Faculty of Applied Sciences for prototype validation:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {labFacilities.map((fac, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: idx * 0.1 }}
                className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between shadow-xs"
              >
                <div>
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 dark:bg-slate-900 text-[#0AB600] flex items-center justify-center mb-4 border border-slate-200 dark:border-slate-800">
                    <FontAwesomeIcon icon={fac.icon} className="w-5 h-5" />
                  </div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-1">
                    {fac.title}
                  </h3>
                  <span className="text-[11px] font-bold text-[#0AB600] block mb-3">
                    {fac.subtitle}
                  </span>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {fac.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 7. Linimasa Jejak Rekam & Milestone (Database Synced) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faCalendarCheck} className="w-3.5 h-3.5" />
              <span>{isId ? "LINIMASA PENCAPAIAN" : "MILESTONES TIMELINE"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? (settings?.history?.title || "Perjalanan & Rekam Jejak Inovasi") : "Innovation History & Milestones"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
              {isId
                ? (settings?.history?.description || "Dari inisiasi purwarupa akademik hingga pengujian lapangan alutsista dan sertifikasi paten terdaftar nasional:")
                : "From experimental academic prototypes to military field testing and registered national patents:"}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {milestonesList.map((m, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="p-6 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between shadow-xs group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xl font-black text-[#0AB600] group-hover:scale-105 transition-transform">
                      {m.year}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-900 text-[10px] font-bold text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800">
                      {m.tag || (isId ? "Milestone" : "Phase")}
                    </span>
                  </div>

                  <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2">
                    {m.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed font-normal">
                    {m.desc}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* 8. Mitra Industri & BUMN Terverifikasi (Database Synced) */}
        <div className="mb-20">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/20 px-3.5 py-1.5 rounded-full border border-slate-200 dark:border-slate-800 mb-3">
              <FontAwesomeIcon icon={faHandshake} className="w-3.5 h-3.5" />
              <span>{isId ? "KEMITRAAN STRATEGIS" : "STRATEGIC PARTNERS"}</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {isId ? "Ekosistem Kolaboratif Industri & BUMN" : "Industry & Enterprise Collaborative Ecosystem"}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 mt-2 max-w-3xl leading-relaxed">
              {isId
                ? "Berkolaborasi aktif dengan badan usaha milik negara, korporasi teknologi pertahanan, lembaga farmasi, dan inkubator bisnis:"
                : "Actively collaborating with state-owned defense enterprises, healthcare corporations, IoT leaders, and technology incubators:"}
            </p>
          </div>

          {isLoading ? (
            <div className="flex items-center justify-center p-12 text-slate-400 gap-2">
              <FontAwesomeIcon icon={faSpinner} className="w-5 h-5 animate-spin text-[#0AB600]" />
              <span className="text-xs">{isId ? "Memuat mitra dari database..." : "Loading partners from database..."}</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {partners.map((partner, idx) => (
                <motion.div
                  key={partner.id || idx}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: idx * 0.08 }}
                  className="p-5 rounded-3xl bg-white dark:bg-[#070D18] border border-slate-200 dark:border-slate-800 hover:border-[#0AB600] transition-all flex flex-col justify-between shadow-xs group"
                >
                  <div>
                    {/* Logo Box */}
                    <div className="w-full h-20 mb-4 p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 flex items-center justify-center overflow-hidden">
                      <img
                        src={partner.logoUrl}
                        alt={partner.name}
                        className="max-h-full max-w-full object-contain filter grayscale group-hover:grayscale-0 transition-all duration-300"
                        onError={(e) => {
                          (e.target as HTMLElement).style.display = "none";
                        }}
                      />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#0AB600] mb-1 block">
                      {partner.category}
                    </span>

                    <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-2 leading-snug">
                      {partner.name}
                    </h3>

                    {partner.description && (
                      <div
                        className="text-[11.5px] text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3 prose prose-xs dark:prose-invert max-w-none [&>p]:mb-1"
                        dangerouslySetInnerHTML={{ __html: partner.description }}
                      />
                    )}
                  </div>

                  {partner.websiteUrl && (
                    <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <a
                        href={partner.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10.5px] font-bold text-slate-500 dark:text-slate-400 hover:text-[#0AB600] inline-flex items-center gap-1 transition-colors"
                      >
                        <span>{isId ? "Kunjungi Situs" : "Visit Portal"}</span>
                        <FontAwesomeIcon icon={faExternalLink} className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* 9. Hub Konsultasi & Kolaborasi (Call To Action Banner - Solid Theme) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="relative rounded-3xl md:rounded-[48px] bg-[#0AB600] text-white p-8 sm:p-12 lg:p-14 overflow-hidden shadow-xl"
        >
          {/* Decorative background glow */}
          <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-black/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute right-10 top-1/2 -translate-y-1/2 w-64 h-64 bg-white/10 rounded-full blur-2xl pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12">
            <div className="flex-1 max-w-2xl text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-black/20 text-white text-xs font-bold uppercase tracking-wider mb-4 border border-white/20">
                <FontAwesomeIcon icon={faRocket} className="w-3 h-3" />
                <span>{isId ? "KOLABORASI RISET & INKUBASI" : "RESEARCH COLLABORATION"}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white mb-4 leading-tight">
                {isId
                  ? "Siap Berkolaborasi atau Mengembangkan Riset Bersama CoE STAS-RG?"
                  : "Ready to Collaborate or Engineer Applied Innovations with CoE STAS-RG?"}
              </h2>

              <p className="text-xs sm:text-sm text-white/90 leading-relaxed mb-8 max-w-2xl font-normal">
                {isId
                  ? "Kami membuka peluang kerjasama seluas-luasnya bagi mitra industri pertahanan, farmasi, instansi pemerintah, serta sivitas akademika untuk riset terapan, pengujian alat di lab, atau magang riset."
                  : "We welcome strategic collaborations with industry partners, state enterprises, government institutions, and researchers for joint R&D, laboratory validation, and research fellowships."}
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact"
                  className="btn-soft-dark px-6 py-3 text-xs sm:text-sm"
                >
                  <FontAwesomeIcon icon={faHandshake} className="w-4 h-4 text-[#0AB600]" />
                  <span>{isId ? "Hubungi STAS-RG" : "Contact STAS-RG"}</span>
                </Link>

                <Link
                  href="/contact"
                  className="btn-soft-outline px-6 py-3 text-xs sm:text-sm"
                >
                  <FontAwesomeIcon icon={faEnvelope} className="w-4 h-4" />
                  <span>{isId ? "Hubungi Koordinator Lab" : "Contact Lab Coordinator"}</span>
                </Link>
              </div>
            </div>

            {/* Mascot / Profile CS Image (Larger Size) */}
            <div className="shrink-0 flex items-center justify-center">
              <motion.div
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="w-56 h-56 sm:w-72 sm:h-72 lg:w-80 lg:h-80 xl:w-96 xl:h-96 flex items-center justify-center"
              >
                <Image
                  src="/assets/images/icon/profile_cs.png"
                  alt="CoE STAS-RG Collaboration"
                  width={400}
                  height={400}
                  className="w-full h-full object-contain drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
