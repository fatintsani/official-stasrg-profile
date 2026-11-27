"use client";
import React, { useState, useEffect, useMemo, Suspense } from "react";
import Link from "next/link";
import Image from "next/image";
import { useDashboardTab } from "@/hooks/useDashboardTab";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUsers,
  faFlask,
  faBookOpen,
  faNewspaper,
  faCalendarDays,
  faUserGroup,
  faHandshake,
  faSliders,
  faShieldHalved,
  faPlus,
  faPenToSquare,
  faTrash,
  faSearch,
  faRotateRight,
  faSpinner,
  faCheckCircle,
  faLock,
  faStar,
  faBuilding,
  faMicrochip,
  faXmark,
  faGlobe,
  faEnvelope,
  faPhone,
  faMapPin,
  faAward,
  faCode,
  faGraduationCap,
  faUser,
  faUserTie,
  faExternalLinkAlt,
  faEye,
  faTag,
  faClock,
  faFloppyDisk,
  faArrowRight,
  faChartLine,
  faQrcode,
  faFileExcel,
  faFileCsv,
  faDownload,
  faFingerprint,
  faKey,
  faUserShield,
  faArrowsRotate,
  faUserGear,
  faSort,
  faFilter,
  faArrowDownAZ,
  faArrowUpAZ,
  faTimes,
  faRobot,
  faBolt,
  faEyeSlash,
  faWandMagicSparkles,
  faCircleCheck,
  faCircleXmark,
  faPaperPlane,
  faClockRotateLeft,
  faFolderOpen,
} from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "@/components/elements/CustomSelect";
import { useAuth } from "@/context/AuthContext";
import { useModal } from "@/context/ModalContext";
import { useLanguage } from "@/context/LanguageContext";
import DashboardLayout, { NavItem } from "@/components/dashboard/DashboardLayout";
import EmptyState from "@/components/elements/EmptyState";
import ImageUploadInput from "@/components/elements/ImageUploadInput";
import { LoadingTemplate } from "@/components/ui/LoadingTemplate";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";
import {
  TableRowsSkeleton,
  TableSkeleton,
  AdminOverviewSkeleton,
  AdminAnalyticsSkeleton,
  AdminFullDashboardSkeleton,
  AdminFormSkeleton,
} from "@/components/dashboard/admin/AdminSkeletons";
import RichTextEditor from "@/components/elements/RichTextEditor";
import MarkdownRenderer from "@/components/elements/MarkdownRenderer";
import TablePagination from "@/components/elements/TablePagination";
import ResearchFormView from "@/components/dashboard/admin/ResearchFormView";
import PublicationFormView from "@/components/dashboard/admin/PublicationFormView";
import NewsFormView from "@/components/dashboard/admin/NewsFormView";
import EventFormView from "@/components/dashboard/admin/EventFormView";
import PartnerFormView from "@/components/dashboard/admin/PartnerFormView";
import UserFormView from "@/components/dashboard/admin/UserFormView";
import UserDetailView from "@/components/dashboard/admin/UserDetailView";
import AdminDashboardOverview from "@/components/dashboard/admin/AdminDashboardOverview";
import AdminGlobalSearchModal from "@/components/dashboard/admin/AdminGlobalSearchModal";
import WebAnalyticsView from "@/components/dashboard/admin/WebAnalyticsView";
import AdminAuditLogView from "@/components/dashboard/admin/AdminAuditLogView";
import AdminProjectsView from "@/components/dashboard/admin/AdminProjectsView";

const navItems: NavItem[] = [
  { id: "metrics", label: "Ringkasan", icon: faShieldHalved },
  { id: "audit", label: "Audit Trail", icon: faClockRotateLeft },
  { id: "research", label: "Proyek Riset", icon: faFlask },
  { id: "projects", label: "STAS Projects", icon: faFolderOpen },
  { id: "publications", label: "Publikasi Ilmiah", icon: faBookOpen },
  { id: "news", label: "Berita & Artikel", icon: faNewspaper },
  { id: "events", label: "Program Lab", icon: faCalendarDays },
  { id: "partners", label: "Mitra Kerjasama", icon: faHandshake },
  { id: "settings", label: "Halaman Utama", icon: faSliders },
  { id: "users", label: "Kelola Pengguna", icon: faUsers },
  { id: "account", label: "Pengaturan", icon: faFingerprint },
];

interface DbUser {
  id: string;
  name: string;
  username?: string;
  email: string;
  role: string;
  nimNip?: string;
  institution?: string;
  phone?: string;
  isVerified: boolean;
  isApproved: boolean;
  isAdmin: boolean;
  isDeveloper?: boolean;
  createdAt: string;
}

interface ResearchProject {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  category: string;
  partner?: string;
  description: string;
  specs: string[];
  status: string;
  image?: string;
  year: number;
  leadAuthor: string;
  teamMembers: string[];
  tags: string[];
  featured: boolean;
  link?: string;
  standards?: string | null;
  impact?: string | null;
  trl?: string | null;
  facility?: string | null;
  partnershipStatus?: string | null;
  createdAt: string;
}

interface Publication {
  id: string;
  title: string;
  authors: string;
  year: number;
  type: string;
  venue: string;
  doi?: string | null;
  link?: string | null;
  citations: number;
  abstract?: string | null;
  indexing?: string | null;
  contribution?: string | null;
  validation?: string | null;
  impact?: string | null;
  affiliation?: string | null;
  createdAt: string;
}

interface NewsItem {
  id: string;
  slug: string;
  title: string;
  titleEn?: string | null;
  category: string;
  excerpt: string;
  content: string;
  coverImage?: string | null;
  author: string;
  isPublished: boolean;
  publishedAt: string;
  createdAt: string;
}

interface EventItem {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  speaker?: string | null;
  documentationUrl?: string | null;
  image?: string | null;
  status: string;
  createdAt: string;
  updatedAt?: string;
}

interface TeamMember {
  id: string;
  name: string;
  title: string;
  role: string;
  category: string;
  bio?: string | null;
  photo?: string | null;
  email?: string | null;
  scholarUrl?: string | null;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
  displayOrder: number;
  projectIds?: string[];
  publicationIds?: string[];
  expertise?: string[];
  education?: string[];
  awards?: string[];
  createdAt: string;
}

interface PartnerItem {
  id: string;
  name: string;
  category: string;
  logoUrl: string;
  websiteUrl?: string | null;
  description?: string | null;
  createdAt: string;
}

const ADMIN_TAB_ALIASES: Record<string, string> = {
  // metrics
  metrics: "metrics",
  dashboard: "metrics",
  ringkasan: "metrics",
  metrik: "metrics",
  home: "metrics",
  stats: "metrics",
  // research
  research: "research",
  riset: "research",
  proyek: "research",
  // STAS Projects
  projects: "projects",
  project: "projects",
  stasprojects: "projects",
  "stas-projects": "projects",
  // publications
  publications: "publications",
  publikasi: "publications",
  jurnal: "publications",
  paper: "publications",
  // news
  news: "news",
  berita: "news",
  artikel: "news",
  // events
  events: "events",
  event: "events",
  agenda: "events",
  kegiatan: "events",
  // checkin
  checkin: "checkin",
  scanner: "checkin",
  scan: "checkin",
  presensi: "checkin",
  qrcode: "checkin",
  // partners
  partners: "partners",
  mitra: "partners",
  industri: "partners",
  partner: "partners",
  // settings
  settings: "settings",
  setting: "settings",
  pengaturan: "settings",
  portal: "settings",
  // users
  users: "users",
  user: "users",
  pengguna: "users",
  akses: "users",
  // audit & logs
  audit: "audit",
  logs: "audit",
  log: "audit",
  activity: "audit",
  "audit-log": "audit",
  "audit-logs": "audit",
  "log-aktivitas": "audit",
  // account & profile
  account: "account",
  profile: "account",
  profil: "account",
  passkey: "account",
  keamanan: "account",
  security: "account",
};

const ADMIN_TAB_CONFIG = {
  defaultTab: "metrics",
  basePath: "/admin",
  slugMap: {
    metrics: "dashboard",
    audit: "audit",
    research: "research",
    projects: "projects",
    publications: "publications",
    news: "news",
    events: "events",
    checkin: "checkin",
    partners: "partners",
    settings: "settings",
    users: "users",
    account: "account",
  },
  aliasMap: ADMIN_TAB_ALIASES,
};

function AdminDashboardContent() {
  const { user } = useAuth();
  const { confirm, alert } = useModal();
  const { language } = useLanguage();
  const isId = language !== "en";
  const { activeTab, setActiveTab } = useDashboardTab(ADMIN_TAB_CONFIG);

  const dynamicNavItems: NavItem[] = useMemo(() => [
    { id: "metrics", label: isId ? "Ringkasan" : "Overview", icon: faShieldHalved },
    { id: "audit", label: isId ? "Log Aktivitas Admin" : "Audit Trail Logs", icon: faClockRotateLeft },
    { id: "research", label: isId ? "Proyek Riset" : "Research Projects", icon: faFlask },
    { id: "projects", label: "STAS Projects", icon: faFolderOpen },
    { id: "publications", label: isId ? "Publikasi Ilmiah" : "Publications", icon: faBookOpen },
    { id: "news", label: isId ? "Berita & Artikel" : "News & Articles", icon: faNewspaper },
    { id: "events", label: isId ? "Program Lab" : "Lab Programs", icon: faCalendarDays },
    { id: "partners", label: isId ? "Mitra Kerjasama" : "Partners", icon: faHandshake },
    { id: "settings", label: isId ? "Halaman Utama" : "Homepage Content", icon: faSliders },
    { id: "users", label: isId ? "Kelola Pengguna" : "User Management", icon: faUsers },
    { id: "account", label: isId ? "Pengaturan" : "Settings", icon: faFingerprint },
  ], [isId]);

  // Global Toast Feedback
  const [toast, setToast] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [isGlobalSearchOpen, setIsGlobalSearchOpen] = useState(false);
  const showToast = (type: "success" | "error", text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  // =================== 1. USERS STATE ===================
  const [usersList, setUsersList] = useState<DbUser[]>([]);
  const [isLoadingUsers, setIsLoadingUsers] = useState(false);
  const [searchUserQuery, setSearchUserQuery] = useState("");
  const [filterUserRole, setFilterUserRole] = useState("ALL");
  const [sortUser, setSortUser] = useState<string>("NEWEST");
  const [pageUser, setPageUser] = useState<number>(1);
  const [pageSizeUser, setPageSizeUser] = useState<number>(10);
  const [selectedUser, setSelectedUser] = useState<DbUser | null>(null);
  const [newRole, setNewRole] = useState<string>("USER_UMUM");
  const [isUpdatingRole, setIsUpdatingRole] = useState(false);
  const [isUserModalOpen, setIsUserModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState<DbUser | null>(null);
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "USER_UMUM",
    isAdmin: false,
    isApproved: true,
    nimNip: "",
    institution: "Fakultas Ilmu Terapan, Telkom University",
    phone: "",
    isVerified: true,
  });
  const [isSavingUser, setIsSavingUser] = useState(false);

  // =================== 2. RESEARCH STATE ===================
  const [researchList, setResearchList] = useState<ResearchProject[]>([]);
  const [isLoadingResearch, setIsLoadingResearch] = useState(false);
  const [searchResearchQuery, setSearchResearchQuery] = useState("");
  const [filterResearchCategory, setFilterResearchCategory] = useState("ALL");
  const [filterResearchStatus, setFilterResearchStatus] = useState("ALL");
  const [sortResearch, setSortResearch] = useState<string>("NEWEST");
  const [pageResearch, setPageResearch] = useState<number>(1);
  const [pageSizeResearch, setPageSizeResearch] = useState<number>(10);
  const [isResearchModalOpen, setIsResearchModalOpen] = useState(false);
  const [editingResearch, setEditingResearch] = useState<ResearchProject | null>(null);
  const [researchForm, setResearchForm] = useState({
    title: "",
    titleEn: "",
    category: "Pertahanan & Biomekanik",
    partner: "PT. Pindad (Persero)",
    leadAuthor: "Dr. Heroe Wijanto, Ir., M.T.",
    teamMembersText: "",
    description: "",
    specsText: "",
    tagsText: "",
    standards: "Seluruh prototipe dirancang mengacu pada standar instrumen pertahanan militer (MIL-STD-810H), toleransi impak dinamis, dan ketahanan terhadap lingkungan ekstrim.",
    impact: "Inovasi ini dikembangkan bersama mitra strategis guna mewujudkan kemandirian teknologi terapan nasional dan memangkas ketergantungan impor alutsista/perangkat uji sensorik.",
    trl: "TRL Level 7 - 8 (Teruji Lapangan)",
    facility: "Lab STAS-RG Lt. 2 / Anechoic Chamber",
    partnershipStatus: "Terbuka untuk Joint R&D & Lisensi",
    image: "/assets/icon_old/manekin.png",
    year: new Date().getFullYear(),
    status: "Active",
    featured: true,
    link: "",
  });
  const [isSavingResearch, setIsSavingResearch] = useState(false);

  // =================== 3. PUBLICATIONS STATE ===================
  const [publicationsList, setPublicationsList] = useState<Publication[]>([]);
  const [isLoadingPubs, setIsLoadingPubs] = useState(false);
  const [searchPubQuery, setSearchPubQuery] = useState("");
  const [filterPubType, setFilterPubType] = useState("ALL");
  const [filterPubYear, setFilterPubYear] = useState("ALL");
  const [sortPub, setSortPub] = useState<string>("NEWEST");
  const [pagePub, setPagePub] = useState<number>(1);
  const [pageSizePub, setPageSizePub] = useState<number>(10);
  const [isPubModalOpen, setIsPubModalOpen] = useState(false);
  const [editingPub, setEditingPub] = useState<Publication | null>(null);
  const [pubForm, setPubForm] = useState({
    title: "",
    authors: "",
    year: new Date().getFullYear(),
    type: "Journal",
    venue: "IEEE Transactions on Antennas and Propagation (Scopus Q1)",
    doi: "",
    link: "",
    citations: 0,
    abstract: "",
    indexing: "Scopus Q1 / IEEE / SINTA Terakreditasi",
    contribution: "",
    validation: "",
    impact: "",
    affiliation: "CoE STAS-RG Telkom University",
  });
  const [isSavingPub, setIsSavingPub] = useState(false);

  // =================== 4. NEWS STATE ===================
  const [newsList, setNewsList] = useState<NewsItem[]>([]);
  const [isLoadingNews, setIsLoadingNews] = useState(false);
  const [searchNewsQuery, setSearchNewsQuery] = useState("");
  const [filterNewsCategory, setFilterNewsCategory] = useState("ALL");
  const [filterNewsStatus, setFilterNewsStatus] = useState("ALL");
  const [sortNews, setSortNews] = useState<string>("NEWEST");
  const [pageNews, setPageNews] = useState<number>(1);
  const [pageSizeNews, setPageSizeNews] = useState<number>(10);
  const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
  const [editingNews, setEditingNews] = useState<NewsItem | null>(null);
  const [newsForm, setNewsForm] = useState({
    title: "",
    titleEn: "",
    category: "Kerjasama",
    excerpt: "",
    content: "",
    coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
    author: "Humas STAS-RG",
    isPublished: true,
  });
  const [isSavingNews, setIsSavingNews] = useState(false);

  // =================== 5. EVENTS / PROGRAMS STATE ===================
  const [eventsList, setEventsList] = useState<EventItem[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(false);
  const [searchEventQuery, setSearchEventQuery] = useState("");
  const [filterEventStatus, setFilterEventStatus] = useState("ALL");
  const [filterEventCategory, setFilterEventCategory] = useState("ALL");
  const [sortEvent, setSortEvent] = useState<string>("DATE_DESC");
  const [pageEvent, setPageEvent] = useState<number>(1);
  const [pageSizeEvent, setPageSizeEvent] = useState<number>(10);
  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState<EventItem | null>(null);
  const [eventForm, setEventForm] = useState({
    title: "",
    category: "Open Mind",
    description: "",
    speaker: "",
    documentationUrl: "",
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
    status: "OPEN",
  });
  const [isSavingEvent, setIsSavingEvent] = useState(false);

  // =================== 6. PARTNERS STATE ===================
  const [partnersList, setPartnersList] = useState<PartnerItem[]>([]);
  const [isLoadingPartners, setIsLoadingPartners] = useState(false);
  const [searchPartnerQuery, setSearchPartnerQuery] = useState("");
  const [filterPartnerCategory, setFilterPartnerCategory] = useState("ALL");
  const [sortPartner, setSortPartner] = useState<string>("NAME_ASC");
  const [pagePartner, setPagePartner] = useState<number>(1);
  const [pageSizePartner, setPageSizePartner] = useState<number>(10);
  const [isPartnerModalOpen, setIsPartnerModalOpen] = useState(false);
  const [editingPartner, setEditingPartner] = useState<PartnerItem | null>(null);
  const [partnerForm, setPartnerForm] = useState({
    name: "",
    category: "BUMN Pertahanan",
    logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Pindad_logo.png",
    websiteUrl: "https://pindad.com",
    description: "",
  });
  const [isSavingPartner, setIsSavingPartner] = useState(false);

  // =================== 8. SITE SETTINGS STATE ===================
  const [isLoadingSettings, setIsLoadingSettings] = useState(false);
  const [isSavingSettings, setIsSavingSettings] = useState(false);
  const [settingsForm, setSettingsForm] = useState<{
    hero: {
      tag: string;
      title: string;
      highlight: string;
      subtitle: string;
      primaryBtnText: string;
      primaryBtnLink: string;
      secondaryBtnText: string;
      secondaryBtnLink: string;
    };
    stats: {
      tag: string;
      title: string;
      items: { number: string; label: string; sub: string }[];
    };
    visionMission: {
      tag: string;
      title: string;
      vision: string;
      missions: string[];
    };
    history: {
      tag: string;
      title: string;
      milestones: { year: string; title: string; tag?: string; desc?: string }[];
    };
    contact: {
      tag: string;
      title: string;
      address: string;
      email: string;
      phone: string;
      mapsUrl: string;
    };
    gemini: {
      apiKey: string;
      model: string;
    };
  }>({
    hero: {
      tag: "Center of Excellence — STAS-RG",
      title: "Sustainable Technology and Applied Sciences",
      highlight: "Research Group",
      subtitle: "Center of Excellence Sustainable Technology and Applied Sciences Research Group (CoE STAS-RG) berperan untuk melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, Training For Professional & Student, Seminar & Expo, Gathering & Book Review, Publikasi serta Tindak Lanjut Obyektif Ilmiah guna meningkatkan kinerja Universitas Telkom.",
      primaryBtnText: "Eksplorasi Riset",
      primaryBtnLink: "#research",
      secondaryBtnText: "Hubungi Lab",
      secondaryBtnLink: "/contact",
    },
    stats: {
      tag: "Statistik & Dampak Nyata",
      title: "Pencapaian Riset Laboratorium",
      items: [
        { number: "15+", label: "Prototipe Terapan", sub: "Pertahanan, Biomedis & IoT" },
        { number: "28+", label: "Publikasi Bereputasi", sub: "Scopus Q1/Q2 & IEEE Indexed" },
        { number: "10+", label: "Mitra Industri & BUMN", sub: "PT Pindad, PT Len, Bio Farma" },
        { number: "100%", label: "Karya Terverifikasi", sub: "Uji Lapangan & Mil-Std" },
      ],
    },
    visionMission: {
      tag: "Visi & Misi Unggulan",
      title: "Arah Riset & Dedikasi Keilmuan",
      vision: "Menjadi pusat riset unggulan bereputasi internasional dalam bidang teknologi berkelanjutan, sains terapan, dan inovasi industri yang berdaya saing global serta memberikan kontribusi nyata bagi Universitas Telkom dan bangsa.",
      missions: [
        "Melakukan Research, Consulting, Project Implementation, SCM Software Solution, Customization, Industrial Attachment & Certification, serta Publikasi Ilmiah bereputasi.",
        "Menyelenggarakan Training For Professional & Student, Seminar & Expo, Gathering & Book Review, serta tindak lanjut obyektif ilmiah.",
        "Meningkatkan kinerja Universitas Telkom dalam hal Research Income, Pelaksanaan Kegiatan Sumber Non-Tuition Fee (NTF), Kerja Sama Bisnis, Pengembangan Produk-Produk untuk NTF, dan Peningkatan Reputasi Institusi.",
      ],
    },
    history: {
      tag: "Jejak Rekam Laboratorium",
      title: "Perjalanan & Transformasi Inovasi",
      milestones: [
        { year: "2018", title: "Inisiasi Riset Sensorik", tag: "Fase Awal", desc: "Pendirian kelompok riset awal berfokus pada instrumen antena dan telemetri nirkabel." },
        { year: "2021", title: "Kolaborasi Industri Pertahanan", tag: "Kemitraan Strategis", desc: "Kemitraan strategis dengan PT Pindad dalam pengujian keselamatan kinetik militer." },
        { year: "2024", title: "Pusat Unggulan IPTEKS (CoE)", tag: "Pusat Unggulan", desc: "Pengukuhan sebagai Center of Excellence STAS-RG dengan fasilitas lab modern." },
      ],
    },
    contact: {
      tag: "Hubungi Kami",
      title: "Kolaborasi Riset & Kemitraan",
      address: "Pusat Unggulan STAS-RG\nFakultas Ilmu Terapan, Universitas Telkom\nJl. Telekomunikasi No. 1, Terusan Buahbatu\nBandung, Jawa Barat 40257, Indonesia",
      email: "stas@telkomuniversity.ac.id",
      phone: "+62 22 756 4108",
      mapsUrl: "https://maps.google.com",
    },
    gemini: {
      apiKey: "",
      model: "gemini-3.6",
    },
  });

  // =================== 10. ADMIN PROFILE & PASSKEY STATE ===================
  const [adminProfileForm, setAdminProfileForm] = useState({
    name: "",
    username: "",
    email: "",
    nimNip: "",
    institution: "",
    phone: "",
    avatar: "",
    currentPassword: "",
    newPassword: "",
    confirmNewPassword: "",
  });
  const [isSavingAdminProfile, setIsSavingAdminProfile] = useState(false);
  const [adminPasskeys, setAdminPasskeys] = useState<any[]>([]);
  const [isRegisteringPasskey, setIsRegisteringPasskey] = useState(false);
  const [isTestingPasskey, setIsTestingPasskey] = useState(false);

  // =================== FETCHERS ===================
  const fetchAdminProfile = async () => {
    try {
      const res = await fetch("/api/admin/profile");
      const data = await res.json();
      if (res.ok && data.success && data.profile) {
        const p = data.profile;
        setAdminProfileForm((prev) => ({
          ...prev,
          name: p.name || "",
          username: p.username || "",
          email: p.email || "",
          nimNip: p.nimNip || "",
          institution: p.institution || "",
          phone: p.phone || "",
          avatar: p.avatar || "",
          currentPassword: "",
          newPassword: "",
          confirmNewPassword: "",
        }));

        if (p.passkeyData) {
          try {
            setAdminPasskeys(JSON.parse(p.passkeyData));
          } catch {
            setAdminPasskeys([]);
          }
        } else {
          setAdminPasskeys([]);
        }
      }
    } catch {
      // ignore
    }
  };

  const fetchUsers = async () => {
    setIsLoadingUsers(true);
    try {
      const token = typeof window !== "undefined" ? localStorage.getItem("stas_auth_token") || sessionStorage.getItem("stas_auth_token") : null;
      const headers: Record<string, string> = {};
      if (token && token.startsWith("eyJ")) {
        headers["Authorization"] = `Bearer ${token}`;
      }
      const res = await fetch("/api/admin/users", {
        headers,
        credentials: "include",
      });
      const data = await res.json();
      if (res.ok && data.success && data.users) {
        setUsersList(data.users);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingUsers(false);
    }
  };

  const fetchResearch = async () => {
    setIsLoadingResearch(true);
    try {
      const res = await fetch("/api/research");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setResearchList(data.data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingResearch(false);
    }
  };

  const fetchPublications = async () => {
    setIsLoadingPubs(true);
    try {
      const res = await fetch("/api/publications");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setPublicationsList(data.data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingPubs(false);
    }
  };

  const fetchNews = async () => {
    setIsLoadingNews(true);
    try {
      const res = await fetch("/api/news?all=true");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setNewsList(data.data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingNews(false);
    }
  };

  const fetchEvents = async () => {
    setIsLoadingEvents(true);
    try {
      const res = await fetch("/api/events");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setEventsList(data.data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingEvents(false);
    }
  };

  const fetchPartners = async () => {
    setIsLoadingPartners(true);
    try {
      const res = await fetch("/api/partners");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setPartnersList(data.data);
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingPartners(false);
    }
  };

  const fetchSiteSettings = async () => {
    setIsLoadingSettings(true);
    try {
      const res = await fetch("/api/site-settings");
      const data = await res.json();
      if (res.ok && data.success && data.data) {
        setSettingsForm((prev) => ({
          hero: data.data.hero || prev.hero,
          stats: data.data.stats || prev.stats,
          visionMission: data.data.vision_mission || prev.visionMission,
          history: data.data.history || prev.history,
          contact: data.data.contact || prev.contact,
          gemini: {
            apiKey: data.data.gemini_api_key || prev.gemini?.apiKey || "",
            model: data.data.gemini_model || prev.gemini?.model || "gemini-1.5-flash",
          },
        }));
      }
    } catch {
      // ignore
    } finally {
      setIsLoadingSettings(false);
    }
  };

  const refreshAllData = () => {
    fetchUsers();
    fetchResearch();
    fetchPublications();
    fetchNews();
    fetchEvents();
    fetchPartners();
    fetchSiteSettings();
    fetchAdminProfile();
  };

  useEffect(() => {
    refreshAllData();
  }, []);

  // =================== HANDLERS: USERS ===================
  const handleOpenCreateUser = () => {
    setEditingUser(null);
    setUserForm({
      name: "",
      email: "",
      password: "",
      role: "USER_UMUM",
      isAdmin: false,
      isApproved: true,
      nimNip: "",
      institution: "Fakultas Ilmu Terapan, Telkom University",
      phone: "",
      isVerified: true,
    });
    setIsUserModalOpen(true);
  };

  const handleOpenEditUser = (u: DbUser) => {
    setEditingUser(u);
    setUserForm({
      name: u.name,
      email: u.email,
      password: "",
      role: u.role,
      isAdmin: u.isAdmin,
      isApproved: u.isApproved,
      nimNip: u.nimNip || "",
      institution: u.institution || "",
      phone: u.phone || "",
      isVerified: u.isVerified,
    });
    setIsUserModalOpen(true);
  };

  const handleToggleApprove = async (u: DbUser) => {
    const nextApproved = !u.isApproved;
    try {
      const res = await fetch(`/api/admin/users/${u.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isApproved: nextApproved }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast(
          "success",
          isId
            ? `Akun ${u.name} ${nextApproved ? "berhasil disetujui (ACC)!" : "status approval dibatalkan."}`
            : `Account ${u.name} ${nextApproved ? "successfully approved (ACC)!" : "approval status revoked."}`
        );
        fetchUsers();
      } else {
        showToast("error", data.error || (isId ? "Gagal memperbarui status persetujuan." : "Failed to update approval status."));
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan koneksi server." : "Server connection error occurred.");
    }
  };

  const handleToggleAdmin = async (u: DbUser) => {
    const nextAdmin = !u.isAdmin;
    const isConfirmed = await confirm({
      title: nextAdmin ? (isId ? "Jadikan Admin Laboratorium" : "Grant Lab Admin Access") : (isId ? "Hapus Hak Akses Admin" : "Revoke Admin Access"),
      message: nextAdmin
        ? (isId ? `Berikan hak akses Administrator laboratorium penuh kepada "${u.name}"?` : `Grant full laboratory Administrator access to "${u.name}"?`)
        : (isId ? `Cabut hak akses Administrator dari "${u.name}" dan kembalikan ke Anggota biasa?` : `Revoke Administrator privileges from "${u.name}" and return to standard member?`),
      type: nextAdmin ? "info" : "warning",
      confirmText: nextAdmin ? (isId ? "Ya, Jadikan Admin" : "Yes, Grant Admin") : (isId ? "Ya, Cabut Admin" : "Yes, Revoke Admin"),
      cancelText: isId ? "Batal" : "Cancel",
    });
    if (!isConfirmed) return;

    try {
      const res = await fetch(`/api/admin/users/${u.id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isAdmin: nextAdmin, role: nextAdmin ? "ADMIN_LAB" : "USER_UMUM" }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", isId ? `Hak akses ${u.name} berhasil diperbarui.` : `Access level for ${u.name} updated successfully.`);
        fetchUsers();
      } else {
        showToast("error", data.error || (isId ? "Gagal mengubah hak akses admin." : "Failed to update admin role."));
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan server." : "Server error occurred.");
    }
  };

  const handleSaveUser = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userForm.name || !userForm.email) {
      showToast("error", isId ? "Nama lengkap dan email wajib diisi." : "Full name and email are required.");
      return;
    }
    if (!editingUser && !userForm.password) {
      showToast("error", isId ? "Kata sandi wajib diisi untuk pengguna baru." : "Password is required for new users.");
      return;
    }
    if (userForm.password && userForm.password.length < 6) {
      showToast("error", isId ? "Kata sandi minimal 6 karakter." : "Password must be at least 6 characters.");
      return;
    }

    setIsSavingUser(true);
    try {
      if (editingUser) {
        const res = await fetch(`/api/admin/users/${editingUser.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: userForm.name,
            email: userForm.email,
            nimNip: userForm.nimNip,
            institution: userForm.institution,
            phone: userForm.phone,
            isVerified: userForm.isVerified,
            isApproved: userForm.isApproved,
            isAdmin: userForm.isAdmin,
            role: userForm.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
            ...(userForm.password ? { newPassword: userForm.password } : {}),
          }),
        });
        const data = await res.json();
        if (res.ok && data.success && data.user) {
          showToast("success", isId ? "Data pengguna berhasil diperbarui!" : "User data updated successfully!");
          fetchUsers();
          setIsUserModalOpen(false);
        } else {
          showToast("error", data.error || (isId ? "Gagal memperbarui pengguna." : "Failed to update user."));
        }
      } else {
        const res = await fetch("/api/admin/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...userForm,
            role: userForm.isAdmin ? "ADMIN_LAB" : "USER_UMUM",
          }),
        });
        const data = await res.json();
        if (res.ok && data.success && data.user) {
          showToast("success", isId ? `Pengguna "${data.user.name}" berhasil didaftarkan!` : `User "${data.user.name}" registered successfully!`);
          fetchUsers();
          setIsUserModalOpen(false);
        } else {
          showToast("error", data.error || (isId ? "Gagal membuat pengguna baru." : "Failed to create new user."));
        }
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan koneksi server." : "Server connection error occurred.");
    } finally {
      setIsSavingUser(false);
    }
  };

  const handleDeleteUser = async (id: string, name: string) => {
    const isConfirmed = await confirm({
      title: isId ? "Hapus Pengguna" : "Delete User",
      message: isId ? `Hapus pengguna "${name}" secara permanen dari database?` : `Permanently delete user "${name}" from database?`,
      description: isId ? "Tindakan ini tidak dapat dibatalkan. Seluruh data akun ini akan dihapus dari sistem." : "This action cannot be undone. All account data will be permanently removed.",
      type: "danger",
      confirmText: isId ? "Ya, Hapus Pengguna" : "Yes, Delete User",
      cancelText: isId ? "Batal" : "Cancel",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/admin/users/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", isId ? "Pengguna berhasil dihapus." : "User deleted successfully.");
        setUsersList((prev) => prev.filter((u) => u.id !== id));
      } else {
        showToast("error", data.error || (isId ? "Gagal menghapus pengguna." : "Failed to delete user."));
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan server saat menghapus." : "Server error occurred while deleting user.");
    }
  };

  // =================== HANDLERS: RESEARCH ===================
  const handleSelectSearchResult = (type: string, item: any, navTab?: string) => {
    if (navTab) {
      setActiveTab(navTab);
    }
    if (type === "research" && item) {
      handleOpenEditResearch(item);
    } else if (type === "publication" && item) {
      handleOpenEditPub(item);
    } else if (type === "event" && item) {
      handleOpenEditEvent(item);
    } else if (type === "news" && item) {
      handleOpenEditNews(item);
    } else if (type === "partner" && item) {
      handleOpenEditPartner(item);
    } else if (type === "user" && item) {
      handleOpenEditUser(item);
    }
  };

  const handleRefreshAllData = () => {
    fetchResearch();
    fetchPublications();
    fetchNews();
    fetchEvents();
    fetchPartners();
    fetchUsers();
    fetchSiteSettings();
    setToast({ type: "success", text: "Data dashboard berhasil disinkronkan dengan database!" });
  };

  const handleOpenCreateResearch = () => {
    setEditingResearch(null);
    setResearchForm({
      title: "",
      titleEn: "",
      category: "Pertahanan & Biomekanik",
      partner: "PT. Pindad (Persero)",
      leadAuthor: "Dr. Heroe Wijanto, Ir., M.T.",
      teamMembersText: "Fatin Naufal, S.T., M.T.\nAhmad Fajar Prasetya\nTim Rekayasa Pertahanan",
      description: "",
      specsText: "Multi-axis Piezoelectric Accelerometers (500g Shock Tolerance)\nReal-time High-speed CAN Bus & Wireless Telemetry\nBlast Impact & Dynamic Displacement Mapping\nMilitary Standard MIL-STD-810H Compliance\nHigh-density Carbon Polyurethane Bio-mimetic Shell",
      tagsText: "Pertahanan, Biomekanik, Sensor Impak, PT Pindad, TNI",
      standards: "Seluruh prototipe dirancang mengacu pada standar instrumen pertahanan militer (MIL-STD-810H), toleransi impak dinamis, dan ketahanan terhadap lingkungan ekstrim.",
      impact: "Inovasi ini dikembangkan bersama mitra strategis guna mewujudkan kemandirian teknologi terapan nasional dan memangkas ketergantungan impor alutsista/perangkat uji sensorik.",
      trl: "TRL Level 7 - 8 (Teruji Lapangan)",
      facility: "Lab STAS-RG Lt. 2 / Anechoic Chamber",
      partnershipStatus: "Terbuka untuk Joint R&D & Lisensi",
      image: "/assets/icon_old/manekin.png",
      year: new Date().getFullYear(),
      status: "Active",
      featured: true,
      link: "/research#smart-mannequin",
    });
    setIsResearchModalOpen(true);
  };

  const handleOpenEditResearch = (proj: ResearchProject) => {
    setEditingResearch(proj);
    setResearchForm({
      title: proj.title,
      titleEn: proj.titleEn || "",
      category: proj.category,
      partner: proj.partner || "",
      leadAuthor: proj.leadAuthor || "Dr. Heroe Wijanto, Ir., M.T.",
      teamMembersText: Array.isArray(proj.teamMembers) ? proj.teamMembers.join("\n") : "",
      description: proj.description,
      specsText: Array.isArray(proj.specs) ? proj.specs.join("\n") : "",
      tagsText: Array.isArray(proj.tags) ? proj.tags.join(", ") : "",
      standards: proj.standards || "Seluruh prototipe dirancang mengacu pada standar instrumen pertahanan militer (MIL-STD-810H), toleransi impak dinamis, dan ketahanan terhadap lingkungan ekstrim.",
      impact: proj.impact || "Inovasi ini dikembangkan bersama mitra strategis guna mewujudkan kemandirian teknologi terapan nasional dan memangkas ketergantungan impor alutsista/perangkat uji sensorik.",
      trl: proj.trl || "TRL Level 7 - 8 (Teruji Lapangan)",
      facility: proj.facility || "Lab STAS-RG Lt. 2 / Anechoic Chamber",
      partnershipStatus: proj.partnershipStatus || "Terbuka untuk Joint R&D & Lisensi",
      image: proj.image || "/assets/icon_old/manekin.png",
      year: proj.year || new Date().getFullYear(),
      status: proj.status || "Active",
      featured: proj.featured || false,
      link: proj.link || "",
    });
    setIsResearchModalOpen(true);
  };

    const handleSaveResearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingResearch(true);
    const specsArray = researchForm.specsText
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);

    const teamMembersArray = researchForm.teamMembersText
      .split(/[\n,]+/)
      .map((s) => s.trim())
      .filter(Boolean);

    const tagsArray = researchForm.tagsText
      .split(/[\n,]+/)
      .map((s) => s.trim().replace(/^#/, ""))
      .filter(Boolean);

    const payload = {
      title: researchForm.title,
      titleEn: researchForm.titleEn,
      category: researchForm.category,
      partner: researchForm.partner,
      leadAuthor: researchForm.leadAuthor,
      teamMembers: teamMembersArray,
      description: researchForm.description,
      specs: specsArray,
      standards: researchForm.standards,
      impact: researchForm.impact,
      trl: researchForm.trl,
      facility: researchForm.facility,
      partnershipStatus: researchForm.partnershipStatus,
      tags: tagsArray,
      image: researchForm.image,
      year: Number(researchForm.year),
      status: researchForm.status,
      featured: researchForm.featured,
      link: researchForm.link,
    };

    try {
      const res = editingResearch
        ? await fetch(`/api/research/${editingResearch.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/research", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", editingResearch ? "Proyek riset berhasil diperbarui!" : "Proyek riset baru berhasil disimpan!");
        fetchResearch();
        setIsResearchModalOpen(false);
      } else {
        showToast("error", data.error || "Gagal menyimpan riset.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menyimpan.");
    } finally {
      setIsSavingResearch(false);
    }
  };

  const handleDeleteResearch = async (id: string, title: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Proyek Riset",
      message: `Hapus proyek riset "${title}" dari database?`,
      description: "Data proyek, spesifikasi, dan capaian riset ini akan dihapus secara permanen.",
      type: "danger",
      confirmText: "Ya, Hapus Riset",
      cancelText: "Batal",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/research/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", "Proyek riset berhasil dihapus.");
        setResearchList((prev) => prev.filter((r) => r.id !== id));
      } else {
        showToast("error", data.error || "Gagal menghapus riset.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan koneksi.");
    }
  };

  // =================== HANDLERS: PUBLICATIONS ===================
  const handleOpenCreatePub = () => {
    setEditingPub(null);
    setPubForm({
      title: "",
      authors: "Heroe Wijanto, Fatin Naufal, Ratna Mayasari, et al.",
      year: new Date().getFullYear(),
      type: "Journal",
      venue: "IEEE Transactions on Antennas and Propagation (Scopus Q1)",
      doi: "10.1109/TAP.2025.1029384",
      link: "https://ieeexplore.ieee.org",
      citations: 0,
      abstract: "",
      indexing: "Scopus Q1 / IEEE / SINTA Terakreditasi",
      contribution: "Menghadirkan pembaruan metodologi instrumentasi sensor dan arsitektur pemrosesan data real-time.",
      validation: "Telah melalui tinjauan sejawat ketat oleh dewan editor terkemuka dan memenuhi standar integritas akademik.",
      impact: "Publikasi ini merupakan luaran akademis strategis dari roadmap riset Center of Excellence STAS-RG yang mendasari prototipe terapan industri bersama mitra pertahanan dan korporasi nasional.",
      affiliation: "CoE STAS-RG Telkom University",
    });
    setIsPubModalOpen(true);
  };

  const handleOpenEditPub = (pub: Publication) => {
    setEditingPub(pub);
    setPubForm({
      title: pub.title,
      authors: pub.authors,
      year: pub.year,
      type: pub.type,
      venue: pub.venue,
      doi: pub.doi || "",
      link: pub.link || "",
      citations: pub.citations || 0,
      abstract: pub.abstract || "",
      indexing: pub.indexing || "Scopus Q1 / IEEE / SINTA Terakreditasi",
      contribution: pub.contribution || "",
      validation: pub.validation || "",
      impact: pub.impact || "",
      affiliation: pub.affiliation || "CoE STAS-RG Telkom University",
    });
    setIsPubModalOpen(true);
  };

  const handleSavePub = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPub(true);
    const payload = {
      title: pubForm.title,
      authors: pubForm.authors,
      year: Number(pubForm.year),
      type: pubForm.type,
      venue: pubForm.venue,
      doi: pubForm.doi,
      link: pubForm.link,
      citations: Number(pubForm.citations),
      abstract: pubForm.abstract,
      indexing: pubForm.indexing,
      contribution: pubForm.contribution,
      validation: pubForm.validation,
      impact: pubForm.impact,
      affiliation: pubForm.affiliation,
    };

    try {
      const res = editingPub
        ? await fetch(`/api/publications/${editingPub.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/publications", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", editingPub ? "Publikasi berhasil diperbarui!" : "Publikasi baru berhasil disimpan!");
        fetchPublications();
        setIsPubModalOpen(false);
      } else {
        showToast("error", data.error || "Gagal menyimpan publikasi.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menyimpan.");
    } finally {
      setIsSavingPub(false);
    }
  };

  const handleDeletePub = async (id: string, title: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Publikasi Ilmiah",
      message: `Hapus publikasi "${title}" dari database?`,
      description: "Publikasi ini tidak akan lagi ditampilkan pada daftar publikasi riset.",
      type: "danger",
      confirmText: "Ya, Hapus Publikasi",
      cancelText: "Batal",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/publications/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", "Publikasi berhasil dihapus.");
        setPublicationsList((prev) => prev.filter((p) => p.id !== id));
      } else {
        showToast("error", data.error || "Gagal menghapus publikasi.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan koneksi.");
    }
  };

  // =================== HANDLERS: NEWS ===================
  const handleOpenCreateNews = () => {
    setEditingNews(null);
    setNewsForm({
      title: "",
      titleEn: "",
      category: "Kerjasama",
      excerpt: "",
      content: "",
      coverImage: "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
      author: "Humas STAS-RG",
      isPublished: true,
    });
    setIsNewsModalOpen(true);
  };

  const handleOpenEditNews = (news: NewsItem) => {
    setEditingNews(news);
    setNewsForm({
      title: news.title,
      titleEn: news.titleEn || "",
      category: news.category,
      excerpt: news.excerpt,
      content: news.content,
      coverImage: news.coverImage || "https://images.unsplash.com/photo-1581092160607-ee22621dd758?w=800&auto=format&fit=crop&q=80",
      author: news.author,
      isPublished: news.isPublished,
    });
    setIsNewsModalOpen(true);
  };

  const handleSaveNews = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingNews(true);
    const payload = {
      title: newsForm.title,
      titleEn: newsForm.titleEn,
      category: newsForm.category,
      excerpt: newsForm.excerpt,
      content: newsForm.content,
      coverImage: newsForm.coverImage,
      author: newsForm.author,
      isPublished: newsForm.isPublished,
    };

    try {
      const res = editingNews
        ? await fetch(`/api/news/${editingNews.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/news", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", editingNews ? "Berita berhasil diperbarui!" : "Berita baru berhasil diterbitkan!");
        fetchNews();
        setIsNewsModalOpen(false);
      } else {
        showToast("error", data.error || "Gagal menyimpan berita.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menyimpan.");
    } finally {
      setIsSavingNews(false);
    }
  };

  const handleDeleteNews = async (id: string, title: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Berita / Artikel",
      message: `Hapus artikel berita "${title}"?`,
      description: "Artikel dan seluruh konten berita ini akan dihapus dari portal berita.",
      type: "danger",
      confirmText: "Ya, Hapus Berita",
      cancelText: "Batal",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/news/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", "Berita berhasil dihapus.");
        setNewsList((prev) => prev.filter((n) => n.id !== id));
      } else {
        showToast("error", data.error || "Gagal menghapus berita.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan koneksi.");
    }
  };

  // =================== HANDLERS: EVENTS / PROGRAMS ===================
  const handleOpenCreateEvent = () => {
    setEditingEvent(null);
    setEventForm({
      title: "",
      category: "Open Mind",
      description: "",
      speaker: "",
      documentationUrl: "",
      image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
      status: "OPEN",
    });
    setIsEventModalOpen(true);
  };

  const handleOpenEditEvent = (ev: EventItem) => {
    setEditingEvent(ev);
    setEventForm({
      title: ev.title,
      category: ev.category,
      description: ev.description,
      speaker: ev.speaker || "",
      documentationUrl: ev.documentationUrl || "",
      image: ev.image || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&auto=format&fit=crop&q=80",
      status: ev.status,
    });
    setIsEventModalOpen(true);
  };

  const handleSaveEvent = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingEvent(true);
        const payload = {
      title: eventForm.title,
      category: eventForm.category,
      description: eventForm.description,
      speaker: eventForm.speaker,
      documentationUrl: eventForm.documentationUrl || null,
      image: eventForm.image,
      status: eventForm.status,
    };

    try {
      const res = editingEvent
        ? await fetch(`/api/events/${editingEvent.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/events", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", editingEvent ? "Program lab berhasil diperbarui!" : "Program lab baru berhasil ditambahkan!");
        fetchEvents();
        setIsEventModalOpen(false);
      } else {
        showToast("error", data.error || "Gagal menyimpan program lab.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menyimpan.");
    } finally {
      setIsSavingEvent(false);
    }
  };

  const handleDeleteEvent = async (id: string, title: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Program Lab",
      message: `Hapus program "${title}" dari daftar program laboratorium?`,
      type: "danger",
      confirmText: "Ya, Hapus Program",
      cancelText: "Batal",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/events/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", "Program laboratorium berhasil dihapus.");
        setEventsList((prev) => prev.filter((ev) => ev.id !== id));
      } else {
        showToast("error", data.error || "Gagal menghapus program.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menghapus.");
    }
  };

  // =================== HANDLERS: PARTNERS ===================
  const handleOpenCreatePartner = () => {
    setEditingPartner(null);
    setPartnerForm({
      name: "",
      category: "BUMN Pertahanan",
      logoUrl: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Pindad_logo.png",
      websiteUrl: "https://pindad.com",
      description: "",
    });
    setIsPartnerModalOpen(true);
  };

  const handleOpenEditPartner = (p: PartnerItem) => {
    setEditingPartner(p);
    setPartnerForm({
      name: p.name,
      category: p.category,
      logoUrl: p.logoUrl,
      websiteUrl: p.websiteUrl || "",
      description: p.description || "",
    });
    setIsPartnerModalOpen(true);
  };

  const handleSavePartner = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingPartner(true);
    const payload = {
      name: partnerForm.name,
      category: partnerForm.category,
      logoUrl: partnerForm.logoUrl,
      websiteUrl: partnerForm.websiteUrl,
      description: partnerForm.description,
    };

    try {
      const res = editingPartner
        ? await fetch(`/api/partners/${editingPartner.id}`, {
            method: "PATCH",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          })
        : await fetch("/api/partners", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(payload),
          });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", editingPartner ? "Mitra berhasil diperbarui!" : "Mitra baru berhasil ditambahkan!");
        fetchPartners();
        setIsPartnerModalOpen(false);
      } else {
        showToast("error", data.error || "Gagal menyimpan data mitra.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan server saat menyimpan.");
    } finally {
      setIsSavingPartner(false);
    }
  };

  const handleDeletePartner = async (id: string, name: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Mitra Kerjasama",
      message: `Hapus mitra "${name}"?`,
      description: "Logo dan deskripsi kemitraan ini tidak akan lagi tampil di halaman beranda.",
      type: "danger",
      confirmText: "Ya, Hapus Mitra",
      cancelText: "Batal",
    });
    if (!isConfirmed) return;
    try {
      const res = await fetch(`/api/partners/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", "Mitra berhasil dihapus.");
        setPartnersList((prev) => prev.filter((p) => p.id !== id));
      } else {
        showToast("error", data.error || "Gagal menghapus mitra.");
      }
    } catch {
      showToast("error", "Terjadi kesalahan koneksi.");
    }
  };

  // =================== HANDLERS: SITE SETTINGS ===================
  const handleSaveAllSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSavingSettings(true);
    try {
      const items = [
        { key: "hero", value: settingsForm.hero },
        { key: "stats", value: settingsForm.stats },
        { key: "vision_mission", value: settingsForm.visionMission },
        { key: "history", value: settingsForm.history },
        { key: "contact", value: settingsForm.contact },
      ];

      for (const item of items) {
        await fetch("/api/site-settings", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });
      }

      showToast("success", isId ? "Seluruh pengaturan konten beranda berhasil disimpan!" : "All homepage settings saved successfully!");
    } catch {
      showToast("error", isId ? "Gagal menyimpan pengaturan konten." : "Failed to save settings.");
    } finally {
      setIsSavingSettings(false);
    }
  };

  const handleAutoSyncStatsFromDB = () => {
    const updatedItems = [
      {
        number: researchList.length > 0 ? `${researchList.length}+` : "0",
        label: "Prototipe Terapan",
        sub: "Pertahanan, Biomedis & IoT",
      },
      {
        number: publicationsList.length > 0 ? `${publicationsList.length}+` : "0",
        label: "Publikasi Bereputasi",
        sub: "Scopus Q1/Q2 & IEEE Indexed",
      },
      {
        number: partnersList.length > 0 ? `${partnersList.length}+` : "0",
        label: "Mitra Industri & BUMN",
        sub: "PT Pindad, PT Len, Bio Farma",
      },
      {
        number: "100%",
        label: "Karya Terverifikasi",
        sub: "Uji Lapangan & Mil-Std",
      },
    ];
    setSettingsForm((prev) => ({
      ...prev,
      stats: {
        tag: "Statistik & Dampak Nyata",
        title: "Pencapaian Riset Laboratorium",
        items: updatedItems,
      },
    }));
    showToast("success", "Angka statistik berhasil disinkronkan dengan total data database!");
  };

  // =================== HANDLERS: ADMIN PROFILE & PASSKEY ===================
  const handleSaveAdminProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (adminProfileForm.newPassword) {
      if (adminProfileForm.newPassword !== adminProfileForm.confirmNewPassword) {
        showToast("error", isId ? "Konfirmasi kata sandi baru tidak cocok." : "New password confirmation does not match.");
        return;
      }
      if (!adminProfileForm.currentPassword) {
        showToast("error", isId ? "Masukkan kata sandi saat ini untuk mengubah kata sandi." : "Please enter your current password to set a new password.");
        return;
      }
    }

    setIsSavingAdminProfile(true);
    try {
      const res = await fetch("/api/admin/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: adminProfileForm.name,
          username: adminProfileForm.username,
          email: adminProfileForm.email,
          nimNip: adminProfileForm.nimNip,
          institution: adminProfileForm.institution,
          phone: adminProfileForm.phone,
          avatar: adminProfileForm.avatar,
          currentPassword: adminProfileForm.currentPassword || undefined,
          newPassword: adminProfileForm.newPassword || undefined,
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", data.message || (isId ? "Profil Administrator berhasil diperbarui!" : "Administrator profile updated successfully!"));
        fetchAdminProfile();
        if (data.user) {
          try {
            const stored = localStorage.getItem("stas_auth_user");
            if (stored) {
              const parsed = JSON.parse(stored);
              localStorage.setItem("stas_auth_user", JSON.stringify({ ...parsed, ...data.user }));
            }
          } catch {
            // ignore
          }
        }
      } else {
        showToast("error", data.error || (isId ? "Gagal memperbarui profil." : "Failed to update profile."));
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan server saat memperbarui profil." : "Server error occurred while updating profile.");
    } finally {
      setIsSavingAdminProfile(false);
    }
  };

  const handleRegisterPasskeyDevice = async () => {
    if (typeof window === "undefined" || !window.PublicKeyCredential) {
      showToast("error", isId ? "Perangkat atau peramban ini tidak mendukung WebAuthn / Passkey." : "This device or browser does not support WebAuthn / Passkeys.");
      return;
    }

    setIsRegisteringPasskey(true);
    try {
      // 1. Get registration options
      const optRes = await fetch("/api/auth/passkey/register-options");
      const optData = await optRes.json();
      if (!optRes.ok || !optData.success) {
        showToast("error", optData.error || (isId ? "Gagal menyiapkan pendaftaran Passkey." : "Failed to prepare Passkey registration."));
        setIsRegisteringPasskey(false);
        return;
      }

      const { challenge, rp, user: uOpts, pubKeyCredParams, authenticatorSelection, timeout, excludeCredentials } = optData.options;

      const { base64URLToBuffer, bufferToBase64URL } = await import("@/lib/webauthn");

      const createOptions: PublicKeyCredentialCreationOptions = {
        challenge: base64URLToBuffer(challenge).buffer as ArrayBuffer,
        rp,
        user: {
          id: base64URLToBuffer(uOpts.id).buffer as ArrayBuffer,
          name: uOpts.name,
          displayName: uOpts.displayName,
        },
        pubKeyCredParams,
        authenticatorSelection,
        timeout: timeout || 60000,
        attestation: "none",
      };

      if (excludeCredentials && excludeCredentials.length > 0) {
        createOptions.excludeCredentials = excludeCredentials.map((c: any) => ({
          id: base64URLToBuffer(c.id).buffer as ArrayBuffer,
          type: "public-key",
          transports: c.transports,
        }));
      }

      // 2. Call WebAuthn prompt
      const credential = (await navigator.credentials.create({
        publicKey: createOptions,
      })) as PublicKeyCredential | null;

      if (!credential) {
        showToast("error", isId ? "Pendaftaran Passkey dibatalkan." : "Passkey registration canceled.");
        setIsRegisteringPasskey(false);
        return;
      }

      const credentialId = bufferToBase64URL(credential.rawId);

      // Determine friendly device name
      const userAgent = navigator.userAgent;
      let devName = "Biometrik / Security Key";
      if (/iPhone|iPad|Macintosh/i.test(userAgent)) devName = "Apple Touch ID / Face ID";
      else if (/Android/i.test(userAgent)) devName = "Android Biometrics";
      else if (/Windows/i.test(userAgent)) devName = "Windows Hello / Biometrik";

      // 3. Register with backend
      const regRes = await fetch("/api/auth/passkey/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          credentialId,
          rawId: credentialId,
          deviceName: `${devName} (${new Date().toLocaleDateString(isId ? "id-ID" : "en-US")})`,
        }),
      });

      const regData = await regRes.json();
      if (regRes.ok && regData.success) {
        showToast("success", isId ? "Passkey biometrik berhasil didaftarkan untuk perangkat ini!" : "Biometric Passkey registered successfully for this device!");
        fetchAdminProfile();
      } else {
        showToast("error", regData.error || (isId ? "Gagal menyimpan Passkey." : "Failed to save Passkey."));
      }
    } catch (err: any) {
      if (err.name === "NotAllowedError" || err.message?.includes("canceled")) {
        showToast("error", isId ? "Pendaftaran Passkey dibatalkan oleh pengguna." : "Passkey registration canceled by user.");
      } else {
        showToast("error", err?.message || (isId ? "Terjadi kesalahan saat mendaftarkan Passkey." : "Error occurred during Passkey registration."));
      }
    } finally {
      setIsRegisteringPasskey(false);
    }
  };

  const handleDeletePasskeyDevice = async (passkeyId: string, deviceName: string) => {
    const isConfirmed = await confirm({
      title: isId ? "Hapus Passkey Terdaftar" : "Delete Registered Passkey",
      message: isId ? `Hapus kredensial Passkey "${deviceName}"?` : `Remove Passkey credentials for "${deviceName}"?`,
      description: isId ? "Anda tidak akan dapat login lagi menggunakan biometrik perangkat ini sampai didaftarkan kembali." : "You will not be able to log in using this device's biometrics until registered again.",
      type: "danger",
      confirmText: isId ? "Ya, Hapus Passkey" : "Yes, Delete Passkey",
      cancelText: isId ? "Batal" : "Cancel",
    });

    if (!isConfirmed) return;

    try {
      const res = await fetch("/api/auth/passkey/delete", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ passkeyId }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        showToast("success", isId ? "Passkey berhasil dihapus." : "Passkey deleted successfully.");
        fetchAdminProfile();
      } else {
        showToast("error", data.error || (isId ? "Gagal menghapus Passkey." : "Failed to delete Passkey."));
      }
    } catch {
      showToast("error", isId ? "Terjadi kesalahan server." : "Server error occurred.");
    }
  };

  const handleTestPasskeyInDashboard = async () => {
    setIsTestingPasskey(true);
    try {
      const optRes = await fetch("/api/auth/passkey/login-options", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ emailOrUsername: adminProfileForm.email }),
      });
      const optData = await optRes.json();
      if (!optRes.ok || !optData.success) throw new Error(optData.error || (isId ? "Gagal menyiapkan opsi" : "Failed to prepare options"));
      const { challenge, rpId, timeout, allowCredentials } = optData.options;
      const { base64URLToBuffer, bufferToBase64URL } = await import("@/lib/webauthn");
      const challengeBuffer = base64URLToBuffer(challenge);
      const cred = (await navigator.credentials.get({
        publicKey: {
          challenge: challengeBuffer.buffer as ArrayBuffer,
          timeout: timeout || 60000,
          rpId: rpId || window.location.hostname,
          allowCredentials: allowCredentials?.map((c: any) => ({
            id: base64URLToBuffer(c.id).buffer as ArrayBuffer,
            type: "public-key",
          })),
        },
      })) as PublicKeyCredential | null;

      if (!cred) throw new Error(isId ? "Dibatalkan" : "Canceled");
      const credId = bufferToBase64URL(cred.rawId);
      const vRes = await fetch("/api/auth/passkey/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ credentialId: credId }),
      });
      const vData = await vRes.json();
      if (!vRes.ok || !vData.success) throw new Error(vData.error || (isId ? "Gagal verifikasi" : "Verification failed"));

      showToast("success", isId ? "Uji Coba Passkey Berhasil! Sensor biometrik & kredensial berfungsi sempurna." : "Passkey Test Succeeded! Biometric sensor & credentials work perfectly.");
    } catch (err: any) {
      if (err.name === "NotAllowedError" || err.message?.includes("Dibatalkan") || err.message?.includes("Canceled")) {
        showToast("error", isId ? "Uji coba Passkey dibatalkan." : "Passkey test canceled.");
      } else {
        showToast("error", err?.message || (isId ? "Uji coba Passkey gagal." : "Passkey test failed."));
      }
    } finally {
      setIsTestingPasskey(false);
    }
  };

  // =================== FILTERED, SORTED & PAGINATED DATA ===================
  // 1. Users
  const sortedUsers = useMemo(() => {
    const q = searchUserQuery.toLowerCase().trim();
    const result = usersList.filter((u) => {
      const matchesSearch =
        !q ||
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        (u.nimNip && u.nimNip.toLowerCase().includes(q)) ||
        (u.institution && u.institution.toLowerCase().includes(q));

      const isUserAdmin = Boolean(u.isAdmin || u.role === "ADMIN_LAB");
      const isUserApproved = Boolean(u.isApproved || isUserAdmin);

      const matchesRole =
        filterUserRole === "ALL"
          ? true
          : filterUserRole === "PENDING"
          ? !isUserApproved
          : filterUserRole === "APPROVED"
          ? isUserApproved
          : filterUserRole === "ADMIN"
          ? isUserAdmin
          : filterUserRole === "USER"
          ? !isUserAdmin
          : true;

      return matchesSearch && matchesRole;
    });

    result.sort((a, b) => {
      if (sortUser === "NEWEST") return new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime();
      if (sortUser === "OLDEST") return new Date(a.createdAt || "").getTime() - new Date(b.createdAt || "").getTime();
      if (sortUser === "NAME_ASC") return a.name.localeCompare(b.name);
      if (sortUser === "NAME_DESC") return b.name.localeCompare(a.name);
      if (sortUser === "ROLE") return (a.role || "").localeCompare(b.role || "");
      if (sortUser === "STATUS") return Number(b.isApproved || b.isAdmin) - Number(a.isApproved || a.isAdmin);
      return 0;
    });
    return result;
  }, [usersList, searchUserQuery, filterUserRole, sortUser]);

  const totalPagesUsers = Math.ceil(sortedUsers.length / pageSizeUser) || 1;
  const paginatedUsers = sortedUsers.slice(
    (pageUser - 1) * pageSizeUser,
    pageUser * pageSizeUser
  );

  // 2. Research
  const sortedResearch = useMemo(() => {
    const q = searchResearchQuery.toLowerCase().trim();
    const result = researchList.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        (p.titleEn && p.titleEn.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        (p.partner && p.partner.toLowerCase().includes(q)) ||
        (p.leadAuthor && p.leadAuthor.toLowerCase().includes(q));
      const matchesCategory = filterResearchCategory === "ALL" || p.category === filterResearchCategory;
      const matchesStatus = filterResearchStatus === "ALL" || p.status === filterResearchStatus;
      return matchesSearch && matchesCategory && matchesStatus;
    });

    result.sort((a, b) => {
      if (sortResearch === "NEWEST") return (b.year || 0) - (a.year || 0) || new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime();
      if (sortResearch === "OLDEST") return (a.year || 0) - (b.year || 0) || new Date(a.createdAt || "").getTime() - new Date(b.createdAt || "").getTime();
      if (sortResearch === "TITLE_ASC") return a.title.localeCompare(b.title);
      if (sortResearch === "TITLE_DESC") return b.title.localeCompare(a.title);
      if (sortResearch === "YEAR_DESC") return (b.year || 0) - (a.year || 0);
      if (sortResearch === "YEAR_ASC") return (a.year || 0) - (b.year || 0);
      return 0;
    });
    return result;
  }, [researchList, searchResearchQuery, filterResearchCategory, filterResearchStatus, sortResearch]);

  const totalPagesResearch = Math.ceil(sortedResearch.length / pageSizeResearch) || 1;
  const paginatedResearch = sortedResearch.slice(
    (pageResearch - 1) * pageSizeResearch,
    pageResearch * pageSizeResearch
  );

  // 3. Publications
  const sortedPubs = useMemo(() => {
    const q = searchPubQuery.toLowerCase().trim();
    const result = publicationsList.filter((p) => {
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.authors.toLowerCase().includes(q) ||
        p.venue.toLowerCase().includes(q) ||
        (p.doi && p.doi.toLowerCase().includes(q));
      const matchesType = filterPubType === "ALL" || p.type === filterPubType;
      const matchesYear = filterPubYear === "ALL" || String(p.year) === filterPubYear;
      return matchesSearch && matchesType && matchesYear;
    });

    result.sort((a, b) => {
      if (sortPub === "NEWEST") return (b.year || 0) - (a.year || 0) || new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime();
      if (sortPub === "OLDEST") return (a.year || 0) - (b.year || 0) || new Date(a.createdAt || "").getTime() - new Date(b.createdAt || "").getTime();
      if (sortPub === "TITLE_ASC") return a.title.localeCompare(b.title);
      if (sortPub === "TITLE_DESC") return b.title.localeCompare(a.title);
      if (sortPub === "CITATIONS_DESC") return (b.citations || 0) - (a.citations || 0);
      return 0;
    });
    return result;
  }, [publicationsList, searchPubQuery, filterPubType, filterPubYear, sortPub]);

  const totalPagesPubs = Math.ceil(sortedPubs.length / pageSizePub) || 1;
  const paginatedPubs = sortedPubs.slice(
    (pagePub - 1) * pageSizePub,
    pagePub * pageSizePub
  );

  // 4. News
  const sortedNews = useMemo(() => {
    const q = searchNewsQuery.toLowerCase().trim();
    const result = newsList.filter((n) => {
      const matchesSearch =
        !q ||
        n.title.toLowerCase().includes(q) ||
        n.excerpt.toLowerCase().includes(q) ||
        n.author.toLowerCase().includes(q);
      const matchesCategory = filterNewsCategory === "ALL" || n.category === filterNewsCategory;
      const matchesStatus =
        filterNewsStatus === "ALL"
          ? true
          : filterNewsStatus === "PUBLISHED"
          ? n.isPublished
          : !n.isPublished;
      return matchesSearch && matchesCategory && matchesStatus;
    });

    result.sort((a, b) => {
      if (sortNews === "NEWEST") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
      if (sortNews === "OLDEST") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
      if (sortNews === "TITLE_ASC") return a.title.localeCompare(b.title);
      if (sortNews === "TITLE_DESC") return b.title.localeCompare(a.title);
      return 0;
    });
    return result;
  }, [newsList, searchNewsQuery, filterNewsCategory, filterNewsStatus, sortNews]);

  const totalPagesNews = Math.ceil(sortedNews.length / pageSizeNews) || 1;
  const paginatedNews = sortedNews.slice(
    (pageNews - 1) * pageSizeNews,
    pageNews * pageSizeNews
  );

  // 5. Events / Programs
  const sortedEvents = useMemo(() => {
    const q = searchEventQuery.toLowerCase().trim();
    const result = eventsList.filter((e) => {
      const matchesSearch =
        !q ||
        (e.title && e.title.toLowerCase().includes(q)) ||
        (e.speaker && e.speaker.toLowerCase().includes(q)) ||
        (e.category && e.category.toLowerCase().includes(q)) ||
        (e.description && e.description.toLowerCase().includes(q)) ||
        (e.status && e.status.toLowerCase().includes(q));
      const matchesStatus = filterEventStatus === "ALL" || e.status === filterEventStatus;
      const matchesCategory = filterEventCategory === "ALL" || e.category === filterEventCategory;
      return matchesSearch && matchesStatus && matchesCategory;
    });

    result.sort((a, b) => {
      if (sortEvent === "NEWEST" || sortEvent === "date_desc") return new Date(b.createdAt || "").getTime() - new Date(a.createdAt || "").getTime();
      if (sortEvent === "OLDEST" || sortEvent === "date_asc") return new Date(a.createdAt || "").getTime() - new Date(b.createdAt || "").getTime();
      if (sortEvent === "TITLE_ASC" || sortEvent === "title_asc") return a.title.localeCompare(b.title);
      if (sortEvent === "TITLE_DESC" || sortEvent === "title_desc") return b.title.localeCompare(a.title);
      return 0;
    });
    return result;
  }, [eventsList, searchEventQuery, filterEventStatus, filterEventCategory, sortEvent]);

  const totalPagesEvents = Math.ceil(sortedEvents.length / pageSizeEvent) || 1;
  const paginatedEvents = sortedEvents.slice(
    (pageEvent - 1) * pageSizeEvent,
    pageEvent * pageSizeEvent
  );

  // 6. Partners
  const sortedPartners = useMemo(() => {
    const q = searchPartnerQuery.toLowerCase().trim();
    const result = partnersList.filter((p) => {
      const matchesSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        (p.description && p.description.toLowerCase().includes(q));
      const matchesCategory = filterPartnerCategory === "ALL" || p.category === filterPartnerCategory;
      return matchesSearch && matchesCategory;
    });

    result.sort((a, b) => {
      if (sortPartner === "NAME_ASC") return a.name.localeCompare(b.name);
      if (sortPartner === "NAME_DESC") return b.name.localeCompare(a.name);
      if (sortPartner === "CATEGORY_ASC") return a.category.localeCompare(b.category);
      return 0;
    });
    return result;
  }, [partnersList, searchPartnerQuery, filterPartnerCategory, sortPartner]);

  const totalPagesPartners = Math.ceil(sortedPartners.length / pageSizePartner) || 1;
  const paginatedPartners = sortedPartners.slice(
    (pagePartner - 1) * pageSizePartner,
    pagePartner * pageSizePartner
  );

  const getRoleBadgeUI = (role: string, isAdmin?: boolean) => {
    if (isAdmin || role === "ADMIN_LAB") {
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0AB600]/15 text-[#0AB600] border border-[#0AB600]/30">
          <FontAwesomeIcon icon={faShieldHalved} className="w-2.5 h-2.5" />
          <span>{isId ? "Admin Lab" : "Lab Admin"}</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-black/10 dark:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 border border-black/15 dark:border-white/15">
        <FontAwesomeIcon icon={faUser} className="w-2.5 h-2.5" />
        <span>{isId ? "Anggota / User" : "Member / User"}</span>
      </span>
    );
  };

  return (
    <DashboardLayout
      allowedRoles={["Admin Laboratorium"]}
      currentRoleTitle={isId ? "Dasbor Administrator STAS-RG" : "STAS-RG Admin Dashboard"}
      headerTitle={isId ? "Pusat Kendali Admin Laboratorium" : "Laboratory Admin Command Center"}
      headerSubtitle={isId ? "Kelola seluruh konten, proyek riset, publikasi, berita, event, struktur tim, mitra industri, dan pengaturan sistem portal." : "Manage all content, research projects, publications, news, events, team structure, industry partners, and portal system settings."}
      navItems={dynamicNavItems}
      activeTab={activeTab}
      onTabChange={setActiveTab}      researchList={researchList}
      publicationsList={publicationsList}
      eventsList={eventsList}
      newsList={newsList}
      partnersList={partnersList}
      usersList={usersList}
      onSelectItem={handleSelectSearchResult}
    >
      {/* Floating Toast Notification */}
      {toast && (
        <div
          className={`fixed bottom-6 right-6 z-50 flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-xl border text-xs font-bold transition-all animate-bounce ${
            toast.type === "success"
              ? "bg-[#0AB600] text-white border-white/20 shadow-[#0AB600]/20"
              : "bg-[#416442] text-white border-white/20 shadow-black/20"
          }`}
        >
          <FontAwesomeIcon icon={toast.type === "success" ? faCheckCircle : faXmark} className="w-4 h-4" />
          <span>{toast.text}</span>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 1: RINGKASAN & METRIK LAB                             */}
      {/* ========================================================= */}
      {activeTab === "metrics" && (
        <AdminDashboardOverview
          researchList={researchList}
          publicationsList={publicationsList}
          newsList={newsList}
          eventsList={eventsList}
          partnersList={partnersList}
          usersList={usersList}
          siteSettings={settingsForm as any}
          setActiveTab={setActiveTab}
          onRefreshAll={handleRefreshAllData}
          isLoading={isLoadingResearch || isLoadingPubs || isLoadingNews || isLoadingEvents || isLoadingPartners || isLoadingUsers}
          onOpenCreateResearch={handleOpenCreateResearch}
          onOpenCreatePublication={handleOpenCreatePub}
          onOpenCreateNews={handleOpenCreateNews}
          onOpenCreateEvent={handleOpenCreateEvent}
        />
      )}

      {/* ========================================================= */}
      {/* TAB: ANALISIS WEBSITE & AKTIVITAS SISTEM                  */}
      {/* ========================================================= */}
      {activeTab === "analytics" && (
        <WebAnalyticsView
          researchList={researchList}
          publicationsList={publicationsList}
          newsList={newsList}
          eventsList={eventsList}
          partnersList={partnersList}
          usersList={usersList}
          setActiveTab={setActiveTab}
          onRefreshAll={handleRefreshAllData}
          isLoading={isLoadingResearch || isLoadingPubs || isLoadingNews || isLoadingEvents || isLoadingPartners || isLoadingUsers}
        />
      )}

      {/* ========================================================= */}
      {/* TAB: AUDIT TRAIL & LOG KEAMANAN DATA                      */}
      {/* ========================================================= */}
      {activeTab === "audit" && (
        <AdminAuditLogView />
      )}

      {/* ========================================================= */}
      {/* TAB: STAS PROJECTS (REST API SYNC)                        */}
      {/* ========================================================= */}
      {activeTab === "projects" && (
        <AdminProjectsView />
      )}

      {/* ========================================================= */}
      {/* TAB 2: RESEARCH PROJECTS MANAGEMENT                       */}
      {/* ========================================================= */}
      {activeTab === "research" && (
        isResearchModalOpen ? (
          <ResearchFormView
            form={researchForm}
            setForm={setResearchForm}
            onSave={handleSaveResearch}
            onCancel={() => setIsResearchModalOpen(false)}
            isSaving={isSavingResearch}
            isEditing={Boolean(editingResearch)}
          />
        ) : (
          <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Database Riset STAS-RG" : "STAS-RG Research Database"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Proyek Riset & Prototipe" : "Manage Research Projects & Prototypes"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Tambah, edit spesifikasi teknis, mitra industri, dan atur proyek unggulan (featured) yang tampil di Beranda."
                  : "Add, edit technical specifications, industry partners, and manage featured projects shown on Homepage."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreateResearch}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                <span>{isId ? "Tambah Proyek Baru" : "Add New Project"}</span>
              </button>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <input
                type="text"
                value={searchResearchQuery}
                onChange={(e) => {
                  setSearchResearchQuery(e.target.value);
                  setPageResearch(1);
                }}
                placeholder={isId ? "Cari judul proyek, mitra, kategori, deskripsi..." : "Search project title, partner, category, description..."}
                className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchResearchQuery && (
                <button
                  onClick={() => {
                    setSearchResearchQuery("");
                    setPageResearch(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#000000]/40 dark:text-[#FFFFFF]/40 hover:text-[#000000] dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <CustomSelect
              value={filterResearchCategory}
              onChange={(val) => {
                setFilterResearchCategory(val);
                setPageResearch(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Kategori" : "All Categories" },
                { value: "Pertahanan & Biomekanik", label: isId ? "Pertahanan & Biomekanik" : "Defense & Biomechanics" },
                { value: "Otomasi Keamanan", label: isId ? "Otomasi Keamanan" : "Security Automation" },
                { value: "Biomedis & AI Vision", label: isId ? "Biomedis & AI Vision" : "Biomedical & AI Vision" },
                { value: "Sistem Tertanam & IoT", label: isId ? "Sistem Tertanam & IoT" : "Embedded Systems & IoT" },
                { value: "Teknologi Pertahanan", label: isId ? "Teknologi Pertahanan" : "Defense Technology" },
                { value: "Kesehatan & Biomedis", label: isId ? "Kesehatan & Biomedis" : "Healthcare & Biomedical" },
              ]}
            />

            <CustomSelect
              value={filterResearchStatus}
              onChange={(val) => {
                setFilterResearchStatus(val);
                setPageResearch(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Status" : "All Statuses" },
                { value: "Active", label: isId ? "Active (Aktif)" : "Active" },
                { value: "Completed", label: isId ? "Completed (Selesai)" : "Completed" },
                { value: "Testing", label: isId ? "Testing (Pengujian)" : "Testing" },
              ]}
            />

            <CustomSelect
              value={sortResearch}
              onChange={(val) => {
                setSortResearch(val);
                setPageResearch(1);
              }}
              icon={faSort}
              options={[
                { value: "NEWEST", label: isId ? "Terbaru (Default)" : "Newest (Default)" },
                { value: "OLDEST", label: isId ? "Terlama" : "Oldest" },
                { value: "TITLE_ASC", label: isId ? "Judul Riset (A - Z)" : "Research Title (A - Z)" },
                { value: "TITLE_DESC", label: isId ? "Judul Riset (Z - A)" : "Research Title (Z - A)" },
                { value: "YEAR_DESC", label: isId ? "Tahun (Terbaru)" : "Year (Newest)" },
                { value: "YEAR_ASC", label: isId ? "Tahun (Terlama)" : "Year (Oldest)" },
              ]}
            />

            {(searchResearchQuery || filterResearchCategory !== "ALL" || filterResearchStatus !== "ALL" || sortResearch !== "NEWEST") && (
              <button
                onClick={() => {
                  setSearchResearchQuery("");
                  setFilterResearchCategory("ALL");
                  setFilterResearchStatus("ALL");
                  setSortResearch("NEWEST");
                  setPageResearch(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl border border-dashed border-red-400 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-500/10 transition-colors flex items-center gap-1.5"
                title={isId ? "Reset seluruh filter" : "Reset all filters"}
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{isId ? "Reset Filter" : "Reset Filters"}</span>
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Proyek & Gambar" : "Project & Image"}</th>
                    <th className="px-6 py-4">{isId ? "Kategori & Mitra" : "Category & Partner"}</th>
                    <th className="px-6 py-4">{isId ? "Spesifikasi" : "Specifications"}</th>
                    <th className="px-6 py-4">{isId ? "Tahun / Status" : "Year / Status"}</th>
                    <th className="px-6 py-4">{isId ? "Beranda (Featured)" : "Homepage (Featured)"}</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {isLoadingResearch ? (
                    <TableRowsSkeleton rows={pageSizeResearch || 5} cols={6} />
                  ) : sortedResearch.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Belum Ada Proyek Riset" : "No Research Projects Found"}
                          message={isId ? "Belum ada data proyek riset yang sesuai dengan pencarian atau filter." : "No research projects match your search or filter criteria."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedResearch.map((proj) => (
                      <tr key={proj.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-12 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/15 flex items-center justify-center overflow-hidden shrink-0">
                              <Image
                                src={proj.image || "/assets/icon_old/manekin.png"}
                                alt={proj.title}
                                width={48}
                                height={48}
                                className="w-10 h-10 object-contain"
                              />
                            </div>
                            <div className="max-w-xs">
                              <p className="font-bold text-[#000000] dark:text-[#FFFFFF] line-clamp-1">{proj.title}</p>
                              <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 line-clamp-2">
                                {proj.description ? proj.description.replace(/<[^>]*>?/gm, "").trim() : "-"}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <span className="inline-block px-2 py-0.5 rounded-2xl text-[10px] font-bold bg-[#FFFFFF] dark:bg-[#0AB600]/10 text-[#0AB600] dark:text-[#0AB600] border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                              {proj.category}
                            </span>
                            <p className="text-[11px] text-[#000000]/70 dark:text-[#FFFFFF]/70 font-semibold flex items-center gap-1">
                              <FontAwesomeIcon icon={faBuilding} className="w-2.5 h-2.5 text-[#000000]/60 dark:text-[#FFFFFF]/40" />
                              <span>{proj.partner || "Telkom University"}</span>
                            </p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="text-[11px] text-[#000000]/80 dark:text-[#FFFFFF]/80 font-medium">
                            {proj.specs?.length || 0} {isId ? "butir spesifikasi" : "spec items"}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-[#000000]/90 dark:text-[#FFFFFF]/90">{proj.year}</p>
                          <span className="inline-block text-[10px] font-semibold text-[#0AB600] dark:text-[#0AB600]">
                            {proj.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          {proj.featured ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#416442]/10 dark:bg-[#416442]/15 text-[#416442] dark:text-[#0AB600] border border-[#416442]/30 dark:border-[#416442]/30">
                              <FontAwesomeIcon icon={faStar} className="w-2.5 h-2.5" />
                              <span>{isId ? "Unggulan (Home)" : "Featured (Home)"}</span>
                            </span>
                          ) : (
                            <span className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/40">{isId ? "Halaman Riset Saja" : "Research Page Only"}</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Link
                              href={`/research/${proj.slug}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Lihat Halaman Publik Riset" : "View Public Research Page"}
                            >
                              <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditResearch(proj)}
                              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Edit Proyek Riset" : "Edit Research Project"}
                            >
                              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteResearch(proj.id, proj.title)}
                              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Hapus Proyek Riset" : "Delete Research Project"}
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pageResearch}
              totalPages={totalPagesResearch}
              totalItems={sortedResearch.length}
              pageSize={pageSizeResearch}
              onPageChange={setPageResearch}
              onPageSizeChange={(size) => {
                setPageSizeResearch(size);
                setPageResearch(1);
              }}
              itemLabel={isId ? "proyek riset" : "research projects"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* TAB 3: PUBLICATIONS MANAGEMENT                            */}
      {/* ========================================================= */}
      {activeTab === "publications" && (
        isPubModalOpen ? (
          <PublicationFormView
            form={pubForm}
            setForm={setPubForm}
            onSave={handleSavePub}
            onCancel={() => setIsPubModalOpen(false)}
            isSaving={isSavingPub}
            isEditing={Boolean(editingPub)}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Database Publikasi & Paper" : "Publications & Papers Database"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Publikasi Ilmiah & Jurnal Bereputasi" : "Manage Scientific Publications & Reputable Journals"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Tambah atau perbarui paper Scopus, IEEE, prosiding konferensi internasional, dan jumlah sitasi ilmiah."
                  : "Add or update Scopus, IEEE papers, international conference proceedings, and scientific citation counts."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreatePub}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                <span>{isId ? "Tambah Publikasi" : "Add Publication"}</span>
              </button>
            </div>
          </div>

          {/* Search & Filter */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[240px]">
              <input
                type="text"
                value={searchPubQuery}
                onChange={(e) => {
                  setSearchPubQuery(e.target.value);
                  setPagePub(1);
                }}
                placeholder={isId ? "Cari judul paper, penulis, venue IEEE/Scopus..." : "Search paper title, authors, IEEE/Scopus venue..."}
                className="w-full pl-10 pr-9 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchPubQuery && (
                <button
                  onClick={() => {
                    setSearchPubQuery("");
                    setPagePub(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#000000]/40 dark:text-[#FFFFFF]/40 hover:text-[#000000] dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faXmark} className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <CustomSelect
              value={filterPubType}
              onChange={(val) => {
                setFilterPubType(val);
                setPagePub(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Jenis Publikasi" : "All Publication Types" },
                { value: "Journal", label: "Journal (Scopus / WoS)" },
                { value: "Conference", label: "Conference (IEEE / ACM)" },
                { value: "Book Chapter", label: "Book Chapter" },
                { value: "Patent", label: isId ? "Paten / Hak Cipta" : "Patent / Copyright" },
              ]}
            />

            <CustomSelect
              value={filterPubYear}
              onChange={(val) => {
                setFilterPubYear(val);
                setPagePub(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Tahun" : "All Years" },
                ...Array.from(new Set(publicationsList.map((p) => String(p.year)).filter(Boolean)))
                  .sort((a, b) => Number(b) - Number(a))
                  .map((yr) => ({
                    value: yr,
                    label: isId ? `Tahun ${yr}` : `Year ${yr}`,
                  })),
              ]}
            />

            <CustomSelect
              value={sortPub}
              onChange={(val) => {
                setSortPub(val);
                setPagePub(1);
              }}
              icon={faSort}
              options={[
                { value: "NEWEST", label: isId ? "Tahun (Terbaru)" : "Year (Newest)" },
                { value: "OLDEST", label: isId ? "Tahun (Terlama)" : "Year (Oldest)" },
                { value: "TITLE_ASC", label: isId ? "Judul Paper (A - Z)" : "Paper Title (A - Z)" },
                { value: "TITLE_DESC", label: isId ? "Judul Paper (Z - A)" : "Paper Title (Z - A)" },
                { value: "CITATIONS_DESC", label: isId ? "Sitasi Terbanyak" : "Most Citations" },
              ]}
            />

            {(searchPubQuery || filterPubType !== "ALL" || filterPubYear !== "ALL" || sortPub !== "NEWEST") && (
              <button
                onClick={() => {
                  setSearchPubQuery("");
                  setFilterPubType("ALL");
                  setFilterPubYear("ALL");
                  setSortPub("NEWEST");
                  setPagePub(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl border border-dashed border-red-400 text-red-600 dark:text-red-400 text-xs font-bold hover:bg-red-500/10 transition-colors flex items-center gap-1.5"
                title={isId ? "Reset seluruh filter" : "Reset all filters"}
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{isId ? "Reset Filter" : "Reset Filters"}</span>
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Judul Publikasi & Penulis" : "Publication Title & Authors"}</th>
                    <th className="px-6 py-4">{isId ? "Tipe & Indexing" : "Type & Indexing"}</th>
                    <th className="px-6 py-4">{isId ? "Tahun / Sitasi" : "Year / Citations"}</th>
                    <th className="px-6 py-4">DOI / Link</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5">
                  {isLoadingPubs ? (
                    <TableRowsSkeleton rows={pageSizePub || 5} cols={5} />
                  ) : sortedPubs.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Belum Ada Publikasi Ilmiah" : "No Scientific Publications Found"}
                          message={isId ? "Belum ada data publikasi ilmiah yang sesuai dengan pencarian atau filter." : "No scientific publications match your search or filter criteria."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedPubs.map((pub) => (
                      <tr key={pub.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                        <td className="px-6 py-4 max-w-md">
                          <p className="font-bold text-[#000000] dark:text-[#FFFFFF] line-clamp-2">{pub.title}</p>
                          <p className="text-[11px] text-[#0AB600] dark:text-[#0AB600] font-medium mt-0.5">{pub.authors}</p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="space-y-1">
                            <span className="inline-block px-2 py-0.5 rounded-2xl text-[10px] font-bold bg-black/5 dark:bg-white/5 text-[#0AB600] dark:text-[#0AB600] border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                              {pub.type}
                            </span>
                            <p className="text-[11px] text-[#000000]/70 dark:text-[#FFFFFF]/70 line-clamp-1">{pub.venue}</p>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <p className="font-bold text-[#000000] dark:text-[#FFFFFF]">{pub.year}</p>
                          <span className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50">{pub.citations} {isId ? "Sitasi" : "Citations"}</span>
                        </td>
                        <td className="px-6 py-4 font-mono text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
                          {pub.doi ? (
                            <a href={pub.link || `https://doi.org/${pub.doi}`} target="_blank" rel="noreferrer" className="text-[#0AB600] hover:underline flex items-center gap-1">
                              <span>DOI: {pub.doi}</span>
                              <FontAwesomeIcon icon={faExternalLinkAlt} className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span>-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Link
                              href={`/publications/${pub.id}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Lihat Detail Publikasi" : "View Publication Details"}
                            >
                              <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditPub(pub)}
                              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Edit Publikasi Ilmiah" : "Edit Scientific Publication"}
                            >
                              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeletePub(pub.id, pub.title)}
                              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Hapus Publikasi Ilmiah" : "Delete Scientific Publication"}
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pagePub}
              totalPages={totalPagesPubs}
              totalItems={sortedPubs.length}
              pageSize={pageSizePub}
              onPageChange={setPagePub}
              onPageSizeChange={(size) => {
                setPageSizePub(size);
                setPagePub(1);
              }}
              itemLabel={isId ? "publikasi" : "publications"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* TAB 4: NEWS & ARTICLES MANAGEMENT                         */}
      {/* ========================================================= */}
      {activeTab === "news" && (
        isNewsModalOpen ? (
          <NewsFormView
            form={newsForm}
            setForm={setNewsForm}
            onSave={handleSaveNews}
            onCancel={() => setIsNewsModalOpen(false)}
            isSaving={isSavingNews}
            isEditing={Boolean(editingNews)}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Pemberitaan & Aktivitas Lab" : "News & Lab Activities"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Berita & Artikel Riset" : "Manage News & Research Articles"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Publikasikan artikel aktivitas laboratorium, rilis uji coba alutsista, dan pencapaian civitas akademika."
                  : "Publish laboratory activity articles, defense equipment testing releases, and academic community achievements."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreateNews}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                <span>{isId ? "Tulis Berita Baru" : "Write New Article"}</span>
              </button>
            </div>
          </div>

          {/* Search, Filter & Sort */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <input
                type="text"
                value={searchNewsQuery}
                onChange={(e) => {
                  setSearchNewsQuery(e.target.value);
                  setPageNews(1);
                }}
                placeholder={isId ? "Cari judul berita, penulis, isi konten..." : "Search article title, author, content..."}
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchNewsQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchNewsQuery("");
                    setPageNews(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                </button>
              )}
            </div>

            <CustomSelect
              value={filterNewsCategory}
              onChange={(val) => {
                setFilterNewsCategory(val);
                setPageNews(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Kategori" : "All Categories" },
                { value: "Kerjasama", label: isId ? "Kerjasama Industri" : "Industry Collaboration" },
                { value: "Prestasi", label: isId ? "Prestasi & Publikasi" : "Achievements & Publications" },
                { value: "Riset", label: isId ? "Proyek Riset" : "Research Projects" },
                { value: "Event", label: isId ? "Kegiatan Lab" : "Lab Activities" },
              ]}
            />

            <CustomSelect
              value={filterNewsStatus}
              onChange={(val) => {
                setFilterNewsStatus(val);
                setPageNews(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Status" : "All Statuses" },
                { value: "PUBLISHED", label: isId ? "Terbit (Published)" : "Published" },
                { value: "DRAFT", label: isId ? "Draf (Draft)" : "Draft" },
              ]}
            />

            <CustomSelect
              value={sortNews}
              onChange={(val) => {
                setSortNews(val);
                setPageNews(1);
              }}
              icon={faSort}
              options={[
                { value: "newest", label: isId ? "Terbaru Dibuat" : "Newest Created" },
                { value: "oldest", label: isId ? "Terlama Dibuat" : "Oldest Created" },
                { value: "title_asc", label: isId ? "Judul (A-Z)" : "Title (A-Z)" },
                { value: "title_desc", label: isId ? "Judul (Z-A)" : "Title (Z-A)" },
                { value: "author", label: isId ? "Penulis (A-Z)" : "Author (A-Z)" },
              ]}
            />

            {(searchNewsQuery !== "" || filterNewsCategory !== "ALL" || filterNewsStatus !== "ALL" || sortNews !== "newest") && (
              <button
                type="button"
                onClick={() => {
                  setSearchNewsQuery("");
                  setFilterNewsCategory("ALL");
                  setFilterNewsStatus("ALL");
                  setSortNews("newest");
                  setPageNews(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{isId ? "Reset" : "Reset"}</span>
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Judul & Ringkasan Berita" : "Title & Summary"}</th>
                    <th className="px-6 py-4">{isId ? "Kategori & Penulis" : "Category & Author"}</th>
                    <th className="px-6 py-4">{isId ? "Status Publikasi" : "Publication Status"}</th>
                    <th className="px-6 py-4">{isId ? "Tanggal Dibuat" : "Date Created"}</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5 dark:divide-black/10 dark:divide-white/10">
                  {isLoadingNews ? (
                    <TableRowsSkeleton rows={pageSizeNews || 5} cols={5} />
                  ) : sortedNews.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Belum Ada Berita Riset" : "No Research News Found"}
                          message={isId ? "Belum ada berita atau artikel riset yang sesuai dengan pencarian atau filter." : "No news or research articles match your search or filter."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedNews.map((item) => (
                      <tr key={item.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                        <td className="px-6 py-4 max-w-md">
                          <p className="font-bold text-[#000000] dark:text-[#FFFFFF] line-clamp-1">{item.title}</p>
                          <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 line-clamp-2 mt-0.5">{item.excerpt}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-block px-2 py-0.5 rounded-2xl text-[10px] font-bold bg-[#416442]/10 dark:bg-[#416442]/15 text-[#416442] dark:text-[#0AB600] dark:text-[#0AB600] border border-[#416442]/30 dark:border-[#416442]/30">
                            {item.category}
                          </span>
                          <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 mt-1">{item.author}</p>
                        </td>
                        <td className="px-6 py-4">
                          {item.isPublished ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold text-[#0AB600] dark:text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/10 px-2 py-0.5 rounded-2xl border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                              <FontAwesomeIcon icon={faCheckCircle} className="w-2.5 h-2.5" />
                              <span>{isId ? "Terbit" : "Published"}</span>
                            </span>
                          ) : (
                            <span className="inline-block text-[10px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/40 bg-black/5 dark:bg-white/5 px-2 py-0.5 rounded-2xl">
                              {isId ? "Draf" : "Draft"}
                            </span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-[#000000]/50 dark:text-[#FFFFFF]/50 text-[11px]">
                          {new Date(item.createdAt).toLocaleDateString(isId ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric" })}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Link
                              href={`/news/${item.slug}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Lihat Artikel Berita" : "View Article"}
                            >
                              <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditNews(item)}
                              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Edit Artikel Berita" : "Edit Article"}
                            >
                              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteNews(item.id, item.title)}
                              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Hapus Artikel Berita" : "Delete Article"}
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pageNews}
              totalPages={totalPagesNews}
              totalItems={sortedNews.length}
              pageSize={pageSizeNews}
              onPageChange={setPageNews}
              onPageSizeChange={(size) => {
                setPageSizeNews(size);
                setPageNews(1);
              }}
              itemLabel={isId ? "berita" : "news"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* TAB 5: PROGRAMS & RESEARCH INITIATIVES MANAGEMENT         */}
      {/* ========================================================= */}
      {activeTab === "events" && (
        isEventModalOpen ? (
          <EventFormView
            form={eventForm}
            setForm={setEventForm}
            onSave={handleSaveEvent}
            onCancel={() => setIsEventModalOpen(false)}
            isSaving={isSavingEvent}
            isEditing={Boolean(editingEvent)}
          />
        ) : (
          <div className="space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Program & Inisiatif Laboratorium" : "Lab Programs & Initiatives"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Program Lab & Inisiatif Riset" : "Manage Lab Programs & Research Initiatives"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Tambah dan kelola program riset unggulan laboratorium seperti sesi Open Mind, kolokium riset tahunan, lokakarya teknis, dan fellowship."
                  : "Add and manage flagship laboratory programs such as Open Mind sessions, annual research colloquiums, technical workshops, and fellowships."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreateEvent}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                <span>{isId ? "Tambah Program Baru" : "Add New Program"}</span>
              </button>
            </div>
          </div>

          {/* Search, Filter & Sort */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <input
                type="text"
                value={searchEventQuery}
                onChange={(e) => {
                  setSearchEventQuery(e.target.value);
                  setPageEvent(1);
                }}
                placeholder={isId ? "Cari nama inisiatif, kategori, pengampu program..." : "Search initiative name, category, instructor..."}
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchEventQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchEventQuery("");
                    setPageEvent(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                </button>
              )}
            </div>

            <CustomSelect
              value={filterEventStatus}
              onChange={(val) => {
                setFilterEventStatus(val);
                setPageEvent(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Status" : "All Statuses" },
                { value: "OPEN", label: isId ? "Program Aktif (ACTIVE / OPEN)" : "Active Program (ACTIVE / OPEN)" },
                { value: "UPCOMING", label: isId ? "Segera Hadir (UPCOMING)" : "Upcoming (UPCOMING)" },
                { value: "CLOSED", label: isId ? "Selesai / Terlaksana (COMPLETED)" : "Completed (COMPLETED)" },
              ]}
            />

            <CustomSelect
              value={filterEventCategory}
              onChange={(val) => {
                setFilterEventCategory(val);
                setPageEvent(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Kategori" : "All Categories" },
                { value: "Colloquium", label: "Colloquium" },
                { value: "Workshop", label: "Workshop" },
                { value: "Seminar", label: "Seminar" },
                { value: "Open Mind", label: "Open Mind" },
                { value: "Fellowship", label: "Fellowship" },
                { value: "Certification", label: isId ? "Sertifikasi" : "Certification" },
              ]}
            />

            <CustomSelect
              value={sortEvent}
              onChange={(val) => {
                setSortEvent(val);
                setPageEvent(1);
              }}
              icon={faSort}
              options={[
                { value: "date_asc", label: isId ? "Jadwal Terdekat" : "Nearest Date" },
                { value: "date_desc", label: isId ? "Jadwal Terlama" : "Furthest Date" },
                { value: "title_asc", label: isId ? "Nama Program (A-Z)" : "Program Name (A-Z)" },
                { value: "title_desc", label: isId ? "Nama Program (Z-A)" : "Program Name (Z-A)" },
              ]}
            />

            {(searchEventQuery !== "" || filterEventStatus !== "ALL" || filterEventCategory !== "ALL" || sortEvent !== "date_asc") && (
              <button
                type="button"
                onClick={() => {
                  setSearchEventQuery("");
                  setFilterEventStatus("ALL");
                  setFilterEventCategory("ALL");
                  setSortEvent("date_asc");
                  setPageEvent(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{isId ? "Reset" : "Reset"}</span>
              </button>
            )}
          </div>

          {/* Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Nama Program & Kategori" : "Program Name & Category"}</th>
                    <th className="px-6 py-4">{isId ? "Pembicara / Mentor" : "Speaker / Mentor"}</th>
                    <th className="px-6 py-4">{isId ? "Materi & Dokumen" : "Materials & Docs"}</th>
                    <th className="px-6 py-4">{isId ? "Status" : "Status"}</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5 dark:divide-black/10 dark:divide-white/10">
                  {isLoadingEvents ? (
                    <TableRowsSkeleton rows={pageSizeEvent || 5} cols={5} />
                  ) : sortedEvents.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Belum Ada Program Terdaftar" : "No Registered Programs"}
                          message={isId ? "Belum ada inisiatif program laboratorium atau kolokium riset yang sesuai kriteria." : "No laboratory initiatives or colloquiums match your criteria."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedEvents.map((ev) => (
                      <tr key={ev.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                        <td className="px-6 py-4 max-w-sm">
                          <p className="font-bold text-[#000000] dark:text-[#FFFFFF] line-clamp-1">{ev.title}</p>
                          <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 line-clamp-1 mt-0.5">{ev.description}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#0AB600]/10 dark:bg-[#0AB600]/10 text-[#0AB600] dark:text-[#0AB600] border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                            {ev.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-[#000000]/80 dark:text-[#FFFFFF]/80 font-medium">
                          {ev.speaker || <span className="text-[#000000]/40 dark:text-[#FFFFFF]/40 italic">{isId ? "Tim Peneliti STAS-RG" : "STAS-RG Research Team"}</span>}
                        </td>
                        <td className="px-6 py-4">
                          {ev.documentationUrl ? (
                            <a
                              href={ev.documentationUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 text-[11px] font-bold text-[#0AB600] hover:underline"
                            >
                              <FontAwesomeIcon icon={faBookOpen} className="w-3 h-3" />
                              <span>{isId ? "Buka Materi" : "Open Docs"}</span>
                            </a>
                          ) : (
                            <span className="text-[11px] text-[#000000]/40 dark:text-[#FFFFFF]/40 italic">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                              ev.status === "OPEN" || ev.status === "ACTIVE"
                                ? "bg-[#0AB600]/10 dark:bg-[#0AB600]/10 text-[#0AB600] dark:text-[#0AB600] border border-[#0AB600]/20 dark:border-[#0AB600]/30"
                                : ev.status === "UPCOMING"
                                ? "bg-amber-500/10 text-amber-600 border border-amber-500/20"
                                : "bg-black/5 dark:bg-white/5 text-[#000000]/70 dark:text-[#FFFFFF]/70 border border-black/10 dark:border-white/10"
                            }`}
                          >
                            {ev.status === "OPEN" || ev.status === "ACTIVE" ? (isId ? "Aktif" : "Active") : ev.status === "UPCOMING" ? (isId ? "Segera Hadir" : "Upcoming") : (isId ? "Selesai" : "Completed")}
                          </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            <Link
                              href={`/programs/${ev.slug || ev.id}`}
                              target="_blank"
                              className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Lihat Halaman Program" : "View Program Page"}
                            >
                              <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                            </Link>
                            <button
                              onClick={() => handleOpenEditEvent(ev)}
                              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Edit Program Lab" : "Edit Lab Program"}
                            >
                              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeleteEvent(ev.id, ev.title)}
                              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Hapus Program Lab" : "Delete Lab Program"}
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pageEvent}
              totalPages={totalPagesEvents}
              totalItems={sortedEvents.length}
              pageSize={pageSizeEvent}
              onPageChange={setPageEvent}
              onPageSizeChange={(size) => {
                setPageSizeEvent(size);
                setPageEvent(1);
              }}
              itemLabel={isId ? "program" : "programs"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* TAB 7: PARTNERS MANAGEMENT                                */}
      {/* ========================================================= */}
      {activeTab === "partners" && (
        isPartnerModalOpen ? (
          <PartnerFormView
            form={partnerForm}
            setForm={setPartnerForm}
            onSave={handleSavePartner}
            onCancel={() => setIsPartnerModalOpen(false)}
            isSaving={isSavingPartner}
            isEditing={Boolean(editingPartner)}
          />
        ) : (
          <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Mitra Strategis & Kerjasama" : "Strategic Partners & Collaboration"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Mitra Industri, BUMN & Lembaga" : "Manage Industry, SOE & Institution Partners"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Tambah logo mitra industri, BUMN pertahanan, institusi kesehatan, dan tautan profil web mitra."
                  : "Add industry partner logos, defense SOEs, healthcare institutions, and partner web profile links."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreatePartner}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} className="w-3.5 h-3.5" />
                <span>{isId ? "Tambah Mitra Baru" : "Add New Partner"}</span>
              </button>
            </div>
          </div>

          {/* Search, Filter & Sort */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <input
                type="text"
                value={searchPartnerQuery}
                onChange={(e) => {
                  setSearchPartnerQuery(e.target.value);
                  setPagePartner(1);
                }}
                placeholder={isId ? "Cari nama mitra industri, kategori, deskripsi..." : "Search partner name, category, description..."}
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchPartnerQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchPartnerQuery("");
                    setPagePartner(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                </button>
              )}
            </div>

            <select
              value={filterPartnerCategory}
              onChange={(e) => {
                setFilterPartnerCategory(e.target.value);
                setPagePartner(1);
              }}
              className="px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
            >
              <option value="ALL">{isId ? "Semua Kategori Kerjasama" : "All Partner Categories"}</option>
              <option value="Pertahanan & Militer">{isId ? "Pertahanan & Militer" : "Defense & Military"}</option>
              <option value="Industri & Teknologi">{isId ? "Industri & Teknologi" : "Industry & Technology"}</option>
              <option value="Kesehatan & Medis">{isId ? "Kesehatan & Medis" : "Healthcare & Medical"}</option>
              <option value="Akademik & Riset">{isId ? "Akademik & Riset" : "Academic & Research"}</option>
              <option value="Pemerintahan & BUMN">{isId ? "Pemerintahan & BUMN" : "Government & SOEs"}</option>
            </select>

            <select
              value={sortPartner}
              onChange={(e) => {
                setSortPartner(e.target.value);
                setPagePartner(1);
              }}
              className="px-3.5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
            >
              <option value="name_asc">{isId ? "Nama Mitra (A-Z)" : "Partner Name (A-Z)"}</option>
              <option value="name_desc">{isId ? "Nama Mitra (Z-A)" : "Partner Name (Z-A)"}</option>
              <option value="category">{isId ? "Kategori Kerjasama" : "Partner Category"}</option>
            </select>

            {(searchPartnerQuery !== "" || filterPartnerCategory !== "ALL" || sortPartner !== "name_asc") && (
              <button
                type="button"
                onClick={() => {
                  setSearchPartnerQuery("");
                  setFilterPartnerCategory("ALL");
                  setSortPartner("name_asc");
                  setPagePartner(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{isId ? "Reset" : "Reset"}</span>
              </button>
            )}
          </div>

          {/* Partners Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Logo & Nama Mitra" : "Logo & Partner Name"}</th>
                    <th className="px-6 py-4">{isId ? "Kategori Kerjasama" : "Partner Category"}</th>
                    <th className="px-6 py-4">{isId ? "Deskripsi / Domain" : "Description / Domain"}</th>
                    <th className="px-6 py-4">{isId ? "Tautan Web" : "Web Link"}</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Actions"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5 dark:divide-black/10 dark:divide-white/10">
                  {isLoadingPartners ? (
                    <TableRowsSkeleton rows={pageSizePartner || 5} cols={5} />
                  ) : sortedPartners.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Belum Ada Mitra Kerjasama" : "No Partners Found"}
                          message={isId ? "Belum ada data mitra industri yang sesuai dengan pencarian." : "No partner data matches your search."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedPartners.map((ptr) => (
                      <tr key={ptr.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3.5">
                            <div className="w-14 h-10 bg-black/5 dark:bg-white/5 rounded-2xl flex items-center justify-center p-1.5 border border-black/10 dark:border-white/10 dark:border-white/15 overflow-hidden shrink-0">
                              <img src={ptr.logoUrl} alt={ptr.name} className="max-h-full max-w-full object-contain" />
                            </div>
                            <span className="font-bold text-[#000000] dark:text-[#FFFFFF] leading-snug">{ptr.name}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4">
                          <span className="inline-block text-[10px] font-bold text-[#0AB600] dark:text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/10 px-2 py-0.5 rounded-2xl border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                            {ptr.category}
                          </span>
                        </td>
                        <td className="px-6 py-4 max-w-xs">
                          <p className="text-[#000000]/50 dark:text-[#FFFFFF]/50 dark:text-[#FFFFFF]/70 text-xs line-clamp-2">
                            {ptr.description ? ptr.description.replace(/<[^>]*>?/gm, "").trim() : "-"}
                          </p>
                        </td>
                        <td className="px-6 py-4 text-xs font-mono">
                          {ptr.websiteUrl ? (
                            <a
                              href={ptr.websiteUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-[#0AB600] dark:text-[#0AB600] hover:underline inline-flex items-center gap-1"
                            >
                              <span>{isId ? "Kunjungi" : "Visit"}</span>
                              <FontAwesomeIcon icon={faExternalLinkAlt} className="w-2.5 h-2.5" />
                            </a>
                          ) : (
                            <span className="text-[#000000]/60 dark:text-[#FFFFFF]/40">-</span>
                          )}
                        </td>
                        <td className="px-6 py-4 text-right">
                          <div className="flex items-center justify-end gap-1.5">
                            {ptr.websiteUrl ? (
                              <a
                                href={ptr.websiteUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                                title={isId ? "Kunjungi Website Mitra" : "Visit Partner Website"}
                              >
                                <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                              </a>
                            ) : null}
                            <button
                              onClick={() => handleOpenEditPartner(ptr)}
                              className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Edit Data Mitra" : "Edit Partner Data"}
                            >
                              <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                            </button>
                            <button
                              onClick={() => handleDeletePartner(ptr.id, ptr.name)}
                              className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                              title={isId ? "Hapus Mitra Kerjasama" : "Delete Partner"}
                            >
                              <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pagePartner}
              totalPages={totalPagesPartners}
              totalItems={sortedPartners.length}
              pageSize={pageSizePartner}
              onPageChange={setPagePartner}
              onPageSizeChange={(size) => {
                setPageSizePartner(size);
                setPagePartner(1);
              }}
              itemLabel={isId ? "mitra" : "partners"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* TAB 8: SITE SETTINGS (HERO, STATS, VISION, HISTORY, CONTACT) */}
      {/* ========================================================= */}
      {activeTab === "settings" && (
        <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Live Website Content Editor" : "Live Website Content Editor"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Pengaturan Konten Halaman Utama (Home & Profil)" : "Homepage & Profile Content Settings"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Ubah teks Hero banner, statistik pencapaian lab, poin visi misi, dan linimasa sejarah secara instan."
                  : "Update Hero banner text, lab impact statistics, vision & mission points, and history timeline instantly."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleSaveAllSettings}
                disabled={isSavingSettings}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm disabled:opacity-50"
              >
                <FontAwesomeIcon icon={isSavingSettings ? faSpinner : faFloppyDisk} className={isSavingSettings ? "animate-spin" : ""} />
                <span>{isSavingSettings ? (isId ? "Menyimpan pengaturan..." : "Saving settings...") : (isId ? "Simpan Seluruh Pengaturan" : "Save All Settings")}</span>
              </button>
            </div>
          </div>

          {/* Editor Sections */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Section A: Hero Banner */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#000000] dark:text-[#FFFFFF] pb-3 border-b border-black/5 dark:border-white/5 dark:border-white/10">
                <FontAwesomeIcon icon={faStar} className="text-[#0AB600]" />
                <span>{isId ? "1. Hero Banner Utama" : "1. Main Hero Banner"}</span>
              </div>
              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                  {isId ? "Tag / Badge Atas" : "Top Tag / Badge"}
                </label>
                <input
                  type="text"
                  value={settingsForm.hero.tag}
                  onChange={(e) => setSettingsForm({ ...settingsForm, hero: { ...settingsForm.hero, tag: e.target.value } })}
                  className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                  {isId ? "Judul Utama" : "Main Title"}
                </label>
                <input
                  type="text"
                  value={settingsForm.hero.title}
                  onChange={(e) => setSettingsForm({ ...settingsForm, hero: { ...settingsForm.hero, title: e.target.value } })}
                  className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                  {isId ? "Teks Sorotan Hijau (Highlight)" : "Green Highlighted Text"}
                </label>
                <input
                  type="text"
                  value={settingsForm.hero.highlight}
                  onChange={(e) => setSettingsForm({ ...settingsForm, hero: { ...settingsForm.hero, highlight: e.target.value } })}
                  className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
              <div>
                <RichTextEditor
                  label={isId ? "Deskripsi Subjudul" : "Subtitle Description"}
                  value={settingsForm.hero.subtitle}
                  onChange={(val) => setSettingsForm({ ...settingsForm, hero: { ...settingsForm.hero, subtitle: val } })}
                  placeholder={isId ? "Deskripsi pengantar laboratorium di halaman utama..." : "Introductory description of the lab on the homepage..."}
                  minHeight="90px"
                />
              </div>
            </div>

            {/* Section B: Visi & Misi */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#000000] dark:text-[#FFFFFF] pb-3 border-b border-black/5 dark:border-white/5 dark:border-white/10">
                <FontAwesomeIcon icon={faShieldHalved} className="text-[#0AB600]" />
                <span>{isId ? "2. Visi & Misi Laboratorium" : "2. Lab Vision & Mission"}</span>
              </div>
              <div>
                <RichTextEditor
                  label={isId ? "Pernyataan Visi" : "Vision Statement"}
                  value={settingsForm.visionMission.vision}
                  onChange={(val) =>
                    setSettingsForm({
                      ...settingsForm,
                      visionMission: { ...settingsForm.visionMission, vision: val },
                    })
                  }
                  placeholder={isId ? "Pernyataan visi strategis CoE STAS-RG..." : "Strategic vision statement of CoE STAS-RG..."}
                  minHeight="90px"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                  {isId ? "Poin-poin Misi (1 baris per poin)" : "Mission Points (1 line per point)"}
                </label>
                <textarea
                  rows={4}
                  value={settingsForm.visionMission.missions.join("\n")}
                  onChange={(e) =>
                    setSettingsForm({
                      ...settingsForm,
                      visionMission: {
                        ...settingsForm.visionMission,
                        missions: e.target.value.split("\n").filter(Boolean),
                      },
                    })
                  }
                  className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
            </div>

            {/* Section C: Statistik Lab (4 Kotak) */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5 dark:border-white/10">
                <div className="flex items-center gap-2 text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                  <FontAwesomeIcon icon={faMicrochip} className="text-[#416442] dark:text-[#0AB600]" />
                  <span>{isId ? "3. Statistik & Metrik Dampak Lab" : "3. Lab Statistics & Impact Metrics"}</span>
                </div>
                <button
                  type="button"
                  onClick={handleAutoSyncStatsFromDB}
                  className="px-2.5 py-1 text-[11px] font-bold text-[#0AB600] dark:text-[#0AB600] bg-[#0AB600]/10 dark:bg-[#0AB600]/10 hover:bg-[#0AB600]/15 rounded-2xl border border-[#0AB600]/20 dark:border-[#0AB600]/30 transition-colors cursor-pointer"
                  title={isId ? "Sinkronkan angka dengan data riil saat ini" : "Sync numbers with actual current database records"}
                >
                  <FontAwesomeIcon icon={faRotateRight} className="mr-1" />
                  <span>{isId ? "Sinkronkan Data Riil" : "Sync Real Data"}</span>
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {settingsForm.stats.items.map((stat, idx) => (
                  <div key={idx} className="p-3 bg-black/5 dark:bg-black rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/10 space-y-2">
                    <div>
                      <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? `Angka (Stat #${idx + 1})` : `Value (Stat #${idx + 1})`}</label>
                      <input
                        type="text"
                        value={stat.number}
                        onChange={(e) => {
                          const newItems = [...settingsForm.stats.items];
                          newItems[idx].number = e.target.value;
                          setSettingsForm({ ...settingsForm, stats: { ...settingsForm.stats, items: newItems } });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs font-bold rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? "Label" : "Label"}</label>
                      <input
                        type="text"
                        value={stat.label}
                        onChange={(e) => {
                          const newItems = [...settingsForm.stats.items];
                          newItems[idx].label = e.target.value;
                          setSettingsForm({ ...settingsForm, stats: { ...settingsForm.stats, items: newItems } });
                        }}
                        className="w-full px-2.5 py-1.5 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? "Keterangan Sub" : "Sub-caption"}</label>
                      <input
                        type="text"
                        value={stat.sub}
                        onChange={(e) => {
                          const newItems = [...settingsForm.stats.items];
                          newItems[idx].sub = e.target.value;
                          setSettingsForm({ ...settingsForm, stats: { ...settingsForm.stats, items: newItems } });
                        }}
                        className="w-full px-2.5 py-1.5 text-[11px] rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Section D: Perjalanan & Pencapaian Lab (Milestones) */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-black/5 dark:border-white/5 dark:border-white/10">
                <div className="flex items-center gap-2 text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                  <FontAwesomeIcon icon={faAward} className="text-[#0AB600]" />
                  <span>{isId ? "4. Perjalanan & Pencapaian Lab (Milestones)" : "4. Journey & Milestones"}</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    const newMilestones = [
                      ...(settingsForm.history?.milestones || []),
                      {
                        year: `${new Date().getFullYear()}`,
                        title: isId ? "Milestone Baru" : "New Milestone",
                        tag: isId ? "Inovasi" : "Innovation",
                        desc: isId ? "Deskripsi pencapaian laboratorium..." : "Description of laboratory achievement...",
                      },
                    ];
                    setSettingsForm({
                      ...settingsForm,
                      history: {
                        ...settingsForm.history,
                        milestones: newMilestones,
                      },
                    });
                  }}
                  className="px-3 py-1.5 bg-[#FFFFFF] dark:bg-[#0AB600]/10 hover:bg-[#0AB600] hover:text-white text-[#0AB600] dark:text-[#0AB600] text-xs font-bold rounded-2xl border border-[#0AB600]/20 dark:border-[#0AB600]/30 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faPlus} className="w-3 h-3" />
                  <span>{isId ? "Tambah Milestone" : "Add Milestone"}</span>
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                    {isId ? "Tag / Badge Bagian" : "Section Tag / Badge"}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.history?.tag || ""}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        history: { ...settingsForm.history, tag: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                    {isId ? "Judul Bagian" : "Section Title"}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.history?.title || ""}
                    onChange={(e) =>
                      setSettingsForm({
                        ...settingsForm,
                        history: { ...settingsForm.history, title: e.target.value },
                      })
                    }
                    className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF]"
                  />
                </div>
              </div>

              {/* Milestones List */}
              <div className="space-y-3 pt-2">
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block">
                  {isId
                    ? `Daftar Rekam Jejak / Milestone (${settingsForm.history?.milestones?.length || 0} Item)`
                    : `Milestone List (${settingsForm.history?.milestones?.length || 0} Items)`}
                </label>
                {(!settingsForm.history?.milestones || settingsForm.history.milestones.length === 0) ? (
                  <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 dark:border-white/10">
                    <EmptyState
                      compact
                      plain
                      title={isId ? "Belum Ada Item Milestone" : "No Milestones Found"}
                      message={isId ? 'Belum ada item milestone rekam jejak. Klik "Tambah Milestone" di atas untuk menambahkan.' : 'No milestones have been recorded yet. Click "Add Milestone" above to add one.'}
                    />
                  </div>
                ) : (
                  settingsForm.history.milestones.map((item, mIdx) => (
                    <div
                      key={mIdx}
                      className="p-4 bg-black/5 dark:bg-black rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/10 space-y-3 relative group"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold text-[#0AB600] dark:text-[#0AB600]">
                          Milestone #{mIdx + 1}
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            const newMilestones = settingsForm.history.milestones.filter((_, idx) => idx !== mIdx);
                            setSettingsForm({
                              ...settingsForm,
                              history: {
                                ...settingsForm.history,
                                milestones: newMilestones,
                              },
                            });
                          }}
                          className="text-xs text-[#416442] dark:text-[#0AB600] hover:text-[#416442] dark:text-[#0AB600] dark:text-[#0AB600] flex items-center gap-1 cursor-pointer"
                        >
                          <FontAwesomeIcon icon={faTrash} className="w-3 h-3" />
                          <span>{isId ? "Hapus" : "Delete"}</span>
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div>
                          <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? "Tahun" : "Year"}</label>
                          <input
                            type="text"
                            value={item.year}
                            onChange={(e) => {
                              const newMilestones = [...settingsForm.history.milestones];
                              newMilestones[mIdx].year = e.target.value;
                              setSettingsForm({
                                ...settingsForm,
                                history: { ...settingsForm.history, milestones: newMilestones },
                              });
                            }}
                            className="w-full px-2.5 py-1.5 text-xs font-bold rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? "Tag / Label" : "Tag / Label"}</label>
                          <input
                            type="text"
                            value={item.tag || ""}
                            onChange={(e) => {
                              const newMilestones = [...settingsForm.history.milestones];
                              newMilestones[mIdx].tag = e.target.value;
                              setSettingsForm({
                                ...settingsForm,
                                history: { ...settingsForm.history, milestones: newMilestones },
                              });
                            }}
                            placeholder={isId ? "e.g. Riset Awal" : "e.g. Early Research"}
                            className="w-full px-2.5 py-1.5 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 uppercase">{isId ? "Judul Milestone" : "Milestone Title"}</label>
                          <input
                            type="text"
                            value={item.title}
                            onChange={(e) => {
                              const newMilestones = [...settingsForm.history.milestones];
                              newMilestones[mIdx].title = e.target.value;
                              setSettingsForm({
                                ...settingsForm,
                                history: { ...settingsForm.history, milestones: newMilestones },
                              });
                            }}
                            className="w-full px-2.5 py-1.5 text-xs font-bold rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF]"
                          />
                        </div>
                      </div>

                      <div>
                        <RichTextEditor
                          label={isId ? "Deskripsi Pencapaian" : "Achievement Description"}
                          value={item.desc || ""}
                          onChange={(val) => {
                            const newMilestones = [...settingsForm.history.milestones];
                            newMilestones[mIdx].desc = val;
                            setSettingsForm({
                              ...settingsForm,
                              history: { ...settingsForm.history, milestones: newMilestones },
                            });
                          }}
                          placeholder={isId ? "Deskripsi pencapaian milestone..." : "Milestone achievement description..."}
                          minHeight="70px"
                        />
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Section E: Kontak & Alamat Lab */}
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#000000] dark:text-[#FFFFFF] pb-3 border-b border-black/5 dark:border-white/5 dark:border-white/10">
                <FontAwesomeIcon icon={faMapPin} className="text-[#000000]/70 dark:text-[#FFFFFF]/70" />
                <span>{isId ? "5. Informasi Kontak & Lokasi Lab" : "5. Contact & Lab Location Info"}</span>
              </div>
              <div>
                <RichTextEditor
                  label={isId ? "Alamat Laboratorium" : "Laboratory Address"}
                  value={settingsForm.contact.address}
                  onChange={(val) => setSettingsForm({ ...settingsForm, contact: { ...settingsForm.contact, address: val } })}
                  placeholder={isId ? "Gedung Laboratorium Riset, Lantai 3..." : "Research Laboratory Building, 3rd Floor..."}
                  minHeight="75px"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                    {isId ? "Email Resmi" : "Official Email"}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.contact.email}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contact: { ...settingsForm.contact, email: e.target.value } })}
                    className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 dark:text-[#FFFFFF]/80 block mb-1">
                    {isId ? "Nomor Telepon" : "Phone Number"}
                  </label>
                  <input
                    type="text"
                    value={settingsForm.contact.phone}
                    onChange={(e) => setSettingsForm({ ...settingsForm, contact: { ...settingsForm.contact, phone: e.target.value } })}
                    className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-black/5 dark:bg-black text-[#000000] dark:text-[#FFFFFF]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 9: USERS & ACCOUNT APPROVAL                           */}
      {/* ========================================================= */}
      {activeTab === "users" && (
        isUserModalOpen ? (
          <UserFormView
            form={userForm}
            setForm={setUserForm}
            onSave={handleSaveUser}
            onCancel={() => setIsUserModalOpen(false)}
            isSaving={isSavingUser}
            isEditing={Boolean(editingUser)}
          />
        ) : selectedUser ? (
          <UserDetailView
            user={selectedUser}
            onBack={() => setSelectedUser(null)}
            onEdit={(u) => {
              setSelectedUser(null);
              handleOpenEditUser(u);
            }}
            onDelete={(id, name) => {
              setSelectedUser(null);
              handleDeleteUser(id, name);
            }}
            onToggleApprove={handleToggleApprove}
            getRoleBadgeUI={getRoleBadgeUI}
          />
        ) : (
          <div className="space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 bg-[#0AB600] p-6 sm:p-8 rounded-3xl ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Manajemen Pengguna & Persetujuan Akun" : "User Management & Account Approvals"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Kelola Pengguna & Approval Akun" : "Manage Users & Account Approvals"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Setujui (ACC) akun pendaftar baru agar dapat login ke portal, tetapkan hak akses Administrator, kelola data pengguna, atau hapus akun."
                  : "Approve (ACC) newly registered accounts for portal access, assign Administrator privileges, manage user data, or remove accounts."}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-start lg:justify-end gap-2.5 max-w-full lg:max-w-md shrink-0 lg:ml-auto">
              <button
                onClick={handleOpenCreateUser}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-white hover:bg-black hover:text-white text-[#0AB600] text-xs font-extrabold rounded-2xl transition-all cursor-pointer shadow-sm"
              >
                <FontAwesomeIcon icon={faPlus} />
                <span>{isId ? "Tambah Pengguna" : "Add User"}</span>
              </button>
            </div>
          </div>

          {/* Search, Filter & Sort */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3">
            <div className="relative flex-1 min-w-[200px]">
              <input
                type="text"
                value={searchUserQuery}
                onChange={(e) => {
                  setSearchUserQuery(e.target.value);
                  setPageUser(1);
                }}
                placeholder={isId ? "Cari nama, email, institusi, atau NIM/NIP..." : "Search name, email, institution, or ID..."}
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 dark:border-white/15 bg-white dark:bg-[#000000] text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
              />
              <FontAwesomeIcon icon={faSearch} className="w-3.5 h-3.5 text-[#000000]/60 dark:text-[#FFFFFF]/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
              {searchUserQuery && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchUserQuery("");
                    setPageUser(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-white"
                >
                  <FontAwesomeIcon icon={faTimes} className="w-3 h-3" />
                </button>
              )}
            </div>

            <CustomSelect
              value={filterUserRole}
              onChange={(val) => {
                setFilterUserRole(val);
                setPageUser(1);
              }}
              options={[
                { value: "ALL", label: isId ? "Semua Pengguna" : "All Users" },
                { value: "PENDING", label: isId ? "Menunggu Persetujuan (Pending ACC)" : "Pending Approval (Pending ACC)" },
                { value: "APPROVED", label: isId ? "Akun Disetujui (Approved)" : "Approved Accounts" },
                { value: "ADMIN", label: isId ? "Admin Laboratorium" : "Lab Administrator" },
                { value: "USER", label: isId ? "Anggota / User" : "Member / User" },
              ]}
            />

            <CustomSelect
              value={sortUser}
              onChange={(val) => {
                setSortUser(val);
                setPageUser(1);
              }}
              icon={faSort}
              options={[
                { value: "NEWEST", label: isId ? "Pendaftar Terbaru" : "Newest Registrants" },
                { value: "OLDEST", label: isId ? "Pendaftar Terlama" : "Oldest Registrants" },
                { value: "NAME_ASC", label: isId ? "Nama Pengguna (A-Z)" : "User Name (A-Z)" },
                { value: "NAME_DESC", label: isId ? "Nama Pengguna (Z-A)" : "User Name (Z-A)" },
                { value: "ROLE", label: isId ? "Hak Akses / Role" : "Role / Access Level" },
                { value: "STATUS", label: isId ? "Status Persetujuan" : "Approval Status" },
              ]}
            />

            {(searchUserQuery !== "" || filterUserRole !== "ALL" || sortUser !== "NEWEST") && (
              <button
                type="button"
                onClick={() => {
                  setSearchUserQuery("");
                  setFilterUserRole("ALL");
                  setSortUser("NEWEST");
                  setPageUser(1);
                }}
                className="px-3.5 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Users Table */}
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 dark:border-white/10 rounded-3xl overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-black/5 dark:bg-white/5 border-b border-black/5 dark:border-white/5 dark:border-white/10 text-[10px] uppercase font-bold text-[#000000]/50 dark:text-[#FFFFFF]/50 tracking-wider">
                  <tr>
                    <th className="px-6 py-4">{isId ? "Nama Pengguna & Email" : "User Name & Email"}</th>
                    <th className="px-6 py-4">{isId ? "Hak Akses" : "Role / Access"}</th>
                    <th className="px-6 py-4">NIM / NIP</th>
                    <th className="px-6 py-4">{isId ? "Institusi" : "Institution"}</th>
                    <th className="px-6 py-4">{isId ? "Status Approval" : "Approval Status"}</th>
                    <th className="px-6 py-4 text-right">{isId ? "Aksi" : "Action"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-black/5 dark:divide-white/5 dark:divide-black/10 dark:divide-white/10">
                  {isLoadingUsers ? (
                    <TableRowsSkeleton rows={pageSizeUser || 5} cols={6} />
                  ) : sortedUsers.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-6 py-6 text-center">
                        <EmptyState
                          compact
                          plain
                          title={isId ? "Pengguna Tidak Ditemukan" : "No Users Found"}
                          message={isId ? "Tidak ada data pengguna yang sesuai dengan kriteria pencarian atau filter saat ini." : "No user data matches the current search query or filter options."}
                        />
                      </td>
                    </tr>
                  ) : (
                    paginatedUsers.map((u) => {
                      const isApproved = u.isApproved || u.isAdmin;

                      return (
                        <tr key={u.id} className="hover:bg-black/5/60 dark:hover:bg-black/40 transition-colors">
                          <td className="px-6 py-4">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 rounded-2xl bg-gradient-to-tr from-[#0AB600] to-[#166000] text-white flex items-center justify-center font-bold text-xs">
                                {u.name.charAt(0)}
                              </div>
                              <div>
                                <p className="font-bold text-[#000000] dark:text-[#FFFFFF]">{u.name}</p>
                                <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/40">{u.email}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">{getRoleBadgeUI(u.role, u.isAdmin)}</td>
                          <td className="px-6 py-4 font-mono text-[11px] text-[#000000]/70 dark:text-[#FFFFFF]/70 dark:text-[#FFFFFF]/80">
                            {u.nimNip || "-"}
                          </td>
                          <td className="px-6 py-4 text-[#000000]/70 dark:text-[#FFFFFF]/70 dark:text-[#FFFFFF]/80 max-w-[180px] truncate">
                            {u.institution || (isId ? "Umum" : "General")}
                          </td>
                          <td className="px-6 py-4">
                            {isApproved ? (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#0AB600]/10 dark:bg-[#0AB600]/10 text-[#0AB600] dark:text-[#0AB600] border border-[#0AB600]/20 dark:border-[#0AB600]/30">
                                <FontAwesomeIcon icon={faCheckCircle} className="w-2.5 h-2.5" />
                                <span>{isId ? "Disetujui (ACC)" : "Approved (ACC)"}</span>
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold bg-[#416442]/15 dark:bg-[#416442]/15 text-[#416442] dark:text-[#0AB600] dark:text-[#0AB600] border border-[#416442]/30 dark:border-[#416442]/30 animate-pulse">
                                <FontAwesomeIcon icon={faClock} className="w-2.5 h-2.5" />
                                <span>{isId ? "Menunggu ACC" : "Pending ACC"}</span>
                              </span>
                            )}
                          </td>
                          <td className="px-6 py-4 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {!isApproved ? (
                                <button
                                  onClick={() => handleToggleApprove(u)}
                                  className="px-2.5 py-1.5 bg-[#0AB600] hover:bg-[#166000] text-white font-bold text-[11px] rounded-xl transition-colors flex items-center gap-1 shadow-xs cursor-pointer"
                                  title={isId ? "Setujui (ACC) Akun Pengguna Ini" : "Approve (ACC) This User Account"}
                                >
                                  <FontAwesomeIcon icon={faCheckCircle} className="w-3 h-3" />
                                  <span>ACC</span>
                                </button>
                              ) : null}

                              <button
                                onClick={() => setSelectedUser(u)}
                                className="p-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                                title={isId ? "Lihat Detail Pengguna" : "View User Details"}
                              >
                                <FontAwesomeIcon icon={faEye} className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleOpenEditUser(u)}
                                className="p-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                                title={isId ? "Edit Data Pengguna" : "Edit User Data"}
                              >
                                <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => handleDeleteUser(u.id, u.name)}
                                className="p-2 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-xs flex items-center justify-center cursor-pointer"
                                title={isId ? "Hapus Pengguna" : "Delete User"}
                              >
                                <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination Controls */}
            <TablePagination
              currentPage={pageUser}
              totalPages={totalPagesUsers}
              totalItems={sortedUsers.length}
              pageSize={pageSizeUser}
              onPageChange={setPageUser}
              onPageSizeChange={(size) => {
                setPageSizeUser(size);
                setPageUser(1);
              }}
              itemLabel={isId ? "pengguna" : "users"}
            />
          </div>
        </div>
      )
    )}

      {/* ========================================================= */}
      {/* 10. TAB: PENGATURAN PROFIL & PASSKEY (ACCOUNT SETTINGS)  */}
      {/* ========================================================= */}
      {activeTab === "account" && (
        <div className="space-y-6 animate-in fade-in duration-200">
          {/* Header Card */}
          <div className="bg-[#0AB600] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6 ">
            <div className="flex-1 min-w-0">
              <span className="inline-block text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-white px-3.5 py-1 rounded-full shadow-sm mb-2.5">
                {isId ? "Keamanan & Akses Biometrik" : "Security & Biometric Access"}
              </span>
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                {isId ? "Pengaturan Profil & Keamanan Passkey" : "Profile Settings & Passkey Security"}
              </h2>
              <p className="text-xs sm:text-sm text-white/95 mt-1.5 leading-relaxed max-w-3xl font-medium">
                {isId
                  ? "Kelola data identitas akun Administrator, perbarui kata sandi, dan aktifkan autentikasi biometrik Passkey (Windows Hello, Touch ID, Face ID) untuk login instan tanpa kata sandi."
                  : "Manage Administrator identity information, update passwords, and register biometric Passkeys (Windows Hello, Touch ID, Face ID) for passwordless instant login."}
              </p>
            </div>
          </div>

          {/* Main Grid: Left (Profile & Password Form), Right (Passkey Devices & Auth Info) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: Profile Details & Password */}
            <div className="lg:col-span-7 space-y-6">
              <form onSubmit={handleSaveAdminProfile} className="space-y-6">
                {/* 1. Identity & Profile Card */}
                <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                      <FontAwesomeIcon icon={faUserGear} className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                        {isId ? "Informasi Profil Administrator" : "Administrator Profile Details"}
                      </h3>
                      <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                        {isId ? "Perbarui informasi kontak dan identitas peneliti/pengelola Anda" : "Update your contact details and researcher/manager identity"}
                      </p>
                    </div>
                  </div>

                  {/* Avatar Upload */}
                  <ImageUploadInput
                    label={isId ? "Foto Profil Administrator" : "Administrator Profile Photo"}
                    value={adminProfileForm.avatar}
                    onChange={(url) => setAdminProfileForm((prev) => ({ ...prev, avatar: url }))}
                    helperText={isId ? "Unggah foto avatar Anda (rasio 1:1 direkomendasikan)." : "Upload your avatar image (1:1 ratio recommended)."}
                  />

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Nama Lengkap & Gelar" : "Full Name & Degree"} <span className="text-[#0AB600]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={adminProfileForm.name}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, name: e.target.value })}
                        placeholder={isId ? "Contoh: Dr. Ir. Administrator, M.T." : "e.g., Dr. Jane Doe, Ph.D."}
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Username Login" : "Login Username"} <span className="text-[#0AB600]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        value={adminProfileForm.username}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, username: e.target.value })}
                        placeholder="admin.stas"
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Alamat Email" : "Email Address"} <span className="text-[#0AB600]">*</span>
                      </label>
                      <input
                        type="email"
                        required
                        value={adminProfileForm.email}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, email: e.target.value })}
                        placeholder="admin@stas.telkomuniversity.ac.id"
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        NIM / NIP / NIDN
                      </label>
                      <input
                        type="text"
                        value={adminProfileForm.nimNip}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, nimNip: e.target.value })}
                        placeholder="198701012015011001"
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Institusi / Laboratorium" : "Institution / Laboratory"}
                      </label>
                      <input
                        type="text"
                        value={adminProfileForm.institution}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, institution: e.target.value })}
                        placeholder="CoE STAS-RG Telkom University"
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Nomor Telepon / WhatsApp" : "Phone / WhatsApp Number"}
                      </label>
                      <input
                        type="text"
                        value={adminProfileForm.phone}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, phone: e.target.value })}
                        placeholder="+62 812-3456-7890"
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>
                  </div>
                </div>

                {/* 2. Change Password Card */}
                <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                  <div className="flex items-center gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                    <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                      <FontAwesomeIcon icon={faKey} className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                        {isId ? "Ganti Kata Sandi" : "Change Password"}
                      </h3>
                      <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                        {isId ? "Kosongkan bagian ini jika Anda tidak ingin mengubah kata sandi akun" : "Leave this section blank if you do not want to change your password"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                      {isId ? "Kata Sandi Saat Ini" : "Current Password"}
                    </label>
                    <input
                      type="password"
                      value={adminProfileForm.currentPassword}
                      onChange={(e) => setAdminProfileForm({ ...adminProfileForm, currentPassword: e.target.value })}
                      placeholder={isId ? "Masukkan kata sandi lama Anda" : "Enter your existing password"}
                      className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Kata Sandi Baru" : "New Password"}
                      </label>
                      <input
                        type="password"
                        value={adminProfileForm.newPassword}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, newPassword: e.target.value })}
                        placeholder={isId ? "Minimal 8 karakter" : "Minimum 8 characters"}
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1.5">
                        {isId ? "Konfirmasi Kata Sandi Baru" : "Confirm New Password"}
                      </label>
                      <input
                        type="password"
                        value={adminProfileForm.confirmNewPassword}
                        onChange={(e) => setAdminProfileForm({ ...adminProfileForm, confirmNewPassword: e.target.value })}
                        placeholder={isId ? "Ulangi kata sandi baru" : "Repeat new password"}
                        className="w-full px-4 py-2.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-sm text-[#000000] dark:text-[#FFFFFF] focus:outline-hidden focus:border-[#0AB600]"
                      />
                    </div>
                  </div>
                </div>

                {/* Save Button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isSavingAdminProfile}
                    className="px-6 py-3 bg-[#0AB600] hover:bg-[#166000] text-[#FFFFFF] rounded-2xl text-sm font-semibold transition-all  flex items-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {isSavingAdminProfile ? (
                      <>
                        <FontAwesomeIcon icon={faSpinner} className="animate-spin w-4 h-4" />
                        <span>{isId ? "Menyimpan Perubahan..." : "Saving Changes..."}</span>
                      </>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faFloppyDisk} className="w-4 h-4" />
                        <span>{isId ? "Simpan Perubahan Profil & Sandi" : "Save Profile & Password"}</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            </div>

            {/* RIGHT COLUMN: Passkey Biometrics Management & Access Info */}
            <div className="lg:col-span-5 space-y-6">
              {/* Passkey / WebAuthn Card */}
              <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
                <div className="flex items-center gap-3 pb-4 border-b border-black/10 dark:border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                    <FontAwesomeIcon icon={faFingerprint} className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#000000] dark:text-[#FFFFFF]">
                      {isId ? "Kredensial Passkey & Biometrik" : "Passkey & Biometric Credentials"}
                    </h3>
                    <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                      Standar FIDO2 WebAuthn: Windows Hello, Touch ID, Face ID
                    </p>
                  </div>
                </div>

                {/* Passkey Info Banner */}
                <div className="p-4 rounded-2xl bg-[#0AB600]/10 border border-[#0AB600]/20 flex items-start gap-3">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4 text-[#0AB600] mt-0.5 shrink-0" />
                  <p className="text-xs text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                    {isId
                      ? "Passkey menggantikan kata sandi tradisional dengan kriptografi kunci publik yang terikat aman pada perangkat keras Anda. Tidak rentan phishing atau kebocoran kata sandi."
                      : "Passkeys replace traditional passwords with hardware-bound public key cryptography. Fully immune to phishing and credential leaks."}
                  </p>
                </div>

                {/* Register Device Button */}
                <button
                  type="button"
                  onClick={handleRegisterPasskeyDevice}
                  disabled={isRegisteringPasskey}
                  className="w-full py-3 px-4 bg-[#0AB600] hover:bg-[#166000] text-[#FFFFFF] rounded-2xl text-xs font-bold transition-all  flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isRegisteringPasskey ? (
                    <>
                      <FontAwesomeIcon icon={faSpinner} className="animate-spin w-4 h-4" />
                      <span>{isId ? "Menghubungkan Sensor Biometrik..." : "Connecting Biometric Sensor..."}</span>
                    </>
                  ) : (
                    <>
                      <FontAwesomeIcon icon={faFingerprint} className="w-4 h-4" />
                      <span>{isId ? "Daftarkan Perangkat Ini sebagai Passkey" : "Register This Device as a Passkey"}</span>
                    </>
                  )}
                </button>

                {/* List of Registered Passkeys */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70">
                    <span>{isId ? "Perangkat Terdaftar" : "Registered Devices"} ({adminPasskeys.length})</span>
                    {adminPasskeys.length > 0 && (
                      <button
                        type="button"
                        onClick={handleTestPasskeyInDashboard}
                        disabled={isTestingPasskey}
                        className="text-[#0AB600] hover:underline flex items-center gap-1 cursor-pointer disabled:opacity-50"
                      >
                        {isTestingPasskey ? (
                          <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3 h-3" />
                        ) : (
                          <FontAwesomeIcon icon={faCheckCircle} className="w-3 h-3" />
                        )}
                        <span>{isId ? "Uji Coba Sensor" : "Test Sensor"}</span>
                      </button>
                    )}
                  </div>

                  {adminPasskeys.length === 0 ? (
                    <div className="p-6 rounded-2xl bg-black/5 dark:bg-white/5 border border-dashed border-black/15 dark:border-white/15 text-center space-y-2">
                      <FontAwesomeIcon icon={faFingerprint} className="w-8 h-8 text-[#000000]/30 dark:text-[#FFFFFF]/30 mx-auto" />
                      <p className="text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70">
                        {isId ? "Belum ada Passkey terdaftar" : "No Passkeys registered yet"}
                      </p>
                      <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 max-w-xs mx-auto">
                        {isId
                          ? "Klik tombol di atas untuk mengaktifkan login biometrik menggunakan sensor sidik jari atau wajah perangkat ini."
                          : "Click the button above to enable biometric login using this device's fingerprint or facial recognition sensor."}
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {adminPasskeys.map((p: any) => (
                        <div
                          key={p.id}
                          className="p-3.5 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 flex items-center justify-between gap-3 group hover:border-[#0AB600]/40 transition-all"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <div className="w-8 h-8 rounded-xl bg-[#0AB600]/15 text-[#0AB600] flex items-center justify-center shrink-0">
                              <FontAwesomeIcon icon={faFingerprint} className="w-4 h-4" />
                            </div>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <p className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF] truncate">
                                  {p.deviceName || (isId ? "Perangkat Terverifikasi" : "Verified Device")}
                                </p>
                                <span className="px-1.5 py-0.5 rounded-full text-[9px] font-bold bg-[#0AB600]/20 text-[#0AB600] shrink-0">
                                  {isId ? "Aktif" : "Active"}
                                </span>
                              </div>
                              <p className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 mt-0.5">
                                {isId ? "Terdaftar: " : "Registered: "}{p.registeredAt ? new Date(p.registeredAt).toLocaleDateString(isId ? "id-ID" : "en-US", { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }) : (isId ? "Kredensial Aktif" : "Active Credential")}
                              </p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => handleDeletePasskeyDevice(p.id, p.deviceName || (isId ? "Perangkat Ini" : "This Device"))}
                            className="p-2 rounded-xl text-[#000000]/60 dark:text-[#FFFFFF]/40 hover:text-red-500 hover:bg-red-500/10 transition-all cursor-pointer shrink-0"
                            title={isId ? "Hapus Passkey" : "Delete Passkey"}
                          >
                            <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              {/* Account Security & Authorization Summary Card */}
              <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-sm space-y-4">
                <div className="flex items-center gap-3 pb-3 border-b border-black/10 dark:border-white/10">
                  <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                    <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                      {isId ? "Ringkasan Hak Akses Administrator" : "Administrator Privileges Summary"}
                    </h3>
                    <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                      {isId ? "Tingkat otorisasi dan kontrol keamanan sistem" : "System authorization level and security controls"}
                    </p>
                  </div>
                </div>

                <div className="space-y-2.5 text-xs">
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-black/5 dark:bg-white/5">
                    <span className="text-[#000000]/70 dark:text-[#FFFFFF]/70">{isId ? "Peran Akun" : "Account Role"}</span>
                    <span className="font-bold text-[#0AB600]">{isId ? "Administrator Laboratorium" : "Laboratory Administrator"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-black/5 dark:bg-white/5">
                    <span className="text-[#000000]/70 dark:text-[#FFFFFF]/70">{isId ? "Status Akun" : "Account Status"}</span>
                    <span className="font-bold text-[#0AB600]">{isId ? "Terverifikasi & Disetujui" : "Verified & Approved"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-black/5 dark:bg-white/5">
                    <span className="text-[#000000]/70 dark:text-[#FFFFFF]/70">{isId ? "Metode Login" : "Login Methods"}</span>
                    <span className="text-[#000000] dark:text-[#FFFFFF]">{isId ? "Kata Sandi & Passkey FIDO2" : "Password & FIDO2 Passkey"}</span>
                  </div>
                  <div className="flex items-center justify-between p-2.5 rounded-2xl bg-black/5 dark:bg-white/5">
                    <span className="text-[#000000]/70 dark:text-[#FFFFFF]/70">{isId ? "Akses Pengelolaan" : "Management Scope"}</span>
                    <span className="text-[#000000] dark:text-[#FFFFFF]">{isId ? "Semua Modul CoE STAS-RG" : "All CoE STAS-RG Modules"}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      <AdminGlobalSearchModal
        isOpen={isGlobalSearchOpen}
        onClose={() => setIsGlobalSearchOpen(false)}
        researchList={researchList}
        publicationsList={publicationsList}
        eventsList={eventsList}
        newsList={newsList}
        partnersList={partnersList}
        usersList={usersList}
        navItems={dynamicNavItems}
        onSelectItem={handleSelectSearchResult}
      />
    </DashboardLayout>
  );
}

export default function AdminDashboard() {
  return (
    <Suspense fallback={<AdminFullDashboardSkeleton />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
