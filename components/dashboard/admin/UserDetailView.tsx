"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faPenToSquare,
  faTrash,
  faUser,
  faCheckCircle,
  faClock,
  faShieldHalved,
  faBuilding,
  faEnvelope,
  faPhone,
  faIdCard,
  faCalendarDays,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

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

interface UserDetailViewProps {
  user: DbUser;
  onBack: () => void;
  onEdit: (user: DbUser) => void;
  onDelete: (id: string, name: string) => void;
  onToggleApprove: (user: DbUser) => void;
  getRoleBadgeUI: (role: string, isAdmin?: boolean) => React.ReactNode;
}

export default function UserDetailView({
  user,
  onBack,
  onEdit,
  onDelete,
  onToggleApprove,
  getRoleBadgeUI,
}: UserDetailViewProps) {
  const { language } = useLanguage();
  const isId = language !== "en";

  const isApproved = user.isApproved || user.isAdmin;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 shadow-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onBack}
            className="w-11 h-11 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600] hover:text-white dark:hover:bg-[#0AB600] text-[#000000] dark:text-[#FFFFFF] transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
            title={isId ? "Kembali ke Daftar Pengguna" : "Back to User List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isId ? "Detail Pengguna" : "User Details"}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-mono">
                ID: {user.id.slice(0, 8)}...
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {user.name}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          {!isApproved && (
            <button
              type="button"
              onClick={() => onToggleApprove(user)}
              className="px-4 py-2.5 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
            >
              <FontAwesomeIcon icon={faCheckCircle} className="w-3.5 h-3.5" />
              <span>{isId ? "Setujui Akun (ACC)" : "Approve Account (ACC)"}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => onEdit(user)}
            className="px-4 py-2.5 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm flex items-center gap-1.5 cursor-pointer"
          >
            <FontAwesomeIcon icon={faPenToSquare} className="w-3.5 h-3.5" />
            <span>{isId ? "Edit Data" : "Edit Data"}</span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(user.id, user.name)}
            className="p-2.5 rounded-2xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold transition-all shadow-sm flex items-center justify-center cursor-pointer"
            title={isId ? "Hapus Akun Pengguna" : "Delete User Account"}
          >
            <FontAwesomeIcon icon={faTrash} className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Factsheet Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Profile Card */}
        <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs text-center space-y-4">
          <div className="w-20 h-20 rounded-3xl bg-gradient-to-tr from-[#0AB600] to-[#166000] text-white text-2xl font-black flex items-center justify-center mx-auto shadow-md shadow-[#0AB600]/20">
            {user.name.charAt(0)}
          </div>
          <div>
            <h3 className="text-lg font-black text-[#000000] dark:text-[#FFFFFF]">{user.name}</h3>
            <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 mt-0.5">{user.email}</p>
          </div>

          <div className="pt-2 flex justify-center">
            {getRoleBadgeUI(user.role, user.isAdmin)}
          </div>

          <div className="pt-4 border-t border-black/5 dark:border-white/5 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#000000]/60 dark:text-[#FFFFFF]/60">{isId ? "Status Akun" : "Account Status"}</span>
              {isApproved ? (
                <span className="inline-flex items-center gap-1 font-bold text-[#0AB600]">
                  <FontAwesomeIcon icon={faCheckCircle} className="w-3 h-3" />
                  <span>{isId ? "Disetujui" : "Approved"}</span>
                </span>
              ) : (
                <span className="inline-flex items-center gap-1 font-bold text-amber-500">
                  <FontAwesomeIcon icon={faClock} className="w-3 h-3" />
                  <span>{isId ? "Menunggu ACC" : "Pending Approval"}</span>
                </span>
              )}
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-[#000000]/60 dark:text-[#FFFFFF]/60">{isId ? "Verifikasi Email" : "Email Verification"}</span>
              <span className={`font-bold ${user.isVerified ? "text-blue-600" : "text-slate-400"}`}>
                {user.isVerified ? (isId ? "Terverifikasi" : "Verified") : (isId ? "Belum Verifikasi" : "Unverified")}
              </span>
            </div>
          </div>
        </div>

        {/* Right Factsheet Details */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
            <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF] pb-3 border-b border-black/5 dark:border-white/5 flex items-center gap-2">
              <FontAwesomeIcon icon={faIdCard} className="w-4 h-4 text-[#0AB600]" />
              <span>{isId ? "Informasi Detail Akun & Afiliasi" : "Account & Affiliation Details"}</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <p className="text-[10px] font-extrabold uppercase text-[#000000]/50 dark:text-[#FFFFFF]/50">
                  NIM / NIP
                </p>
                <p className="text-xs font-mono font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {user.nimNip || "-"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <p className="text-[10px] font-extrabold uppercase text-[#000000]/50 dark:text-[#FFFFFF]/50">
                  {isId ? "No. Telepon / WhatsApp" : "Phone / WhatsApp Number"}
                </p>
                <p className="text-xs font-semibold text-[#000000] dark:text-[#FFFFFF]">
                  {user.phone || "-"}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <p className="text-[10px] font-extrabold uppercase text-[#000000]/50 dark:text-[#FFFFFF]/50">
                  {isId ? "Institusi / Unit Afiliasi" : "Affiliated Institution / Unit"}
                </p>
                <p className="text-xs font-semibold text-[#000000] dark:text-[#FFFFFF]">
                  {user.institution || (isId ? "Civitas Telkom University / Umum" : "Telkom University Community / General")}
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/5 dark:border-white/5 space-y-1">
                <p className="text-[10px] font-extrabold uppercase text-[#000000]/50 dark:text-[#FFFFFF]/50">
                  {isId ? "Tanggal Pendaftaran Akun" : "Account Registration Date"}
                </p>
                <p className="text-xs font-semibold text-[#000000] dark:text-[#FFFFFF]">
                  {new Date(user.createdAt).toLocaleDateString(isId ? "id-ID" : "en-US", {
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            <div className="pt-3 border-t border-black/5 dark:border-white/5 flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={onBack}
                className="px-4 py-2 rounded-xl bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 font-bold transition-colors cursor-pointer"
              >
                {isId ? "← Kembali ke Daftar Pengguna" : "← Back to User List"}
              </button>

              <button
                type="button"
                onClick={() => onEdit(user)}
                className="px-5 py-2 rounded-xl bg-[#0AB600] hover:bg-[#166000] text-white font-bold transition-all shadow-xs cursor-pointer"
              >
                {isId ? "Edit Akun Ini" : "Edit This Account"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

