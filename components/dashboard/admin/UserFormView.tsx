"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faFloppyDisk,
  faUsers,
  faShieldHalved,
  faKey,
  faSpinner,
  faBuilding,
  faPhone,
} from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "@/components/elements/CustomSelect";
import Checkbox from "@/components/ui/Checkbox";
import { useLanguage } from "@/context/LanguageContext";

interface UserFormViewProps {
  form: {
    name: string;
    email: string;
    password?: string;
    isAdmin: boolean;
    role?: string;
    nimNip: string;
    institution: string;
    phone: string;
    isApproved: boolean;
    isVerified: boolean;
  };
  setForm: React.Dispatch<React.SetStateAction<any>>;
  onSave: (e: React.FormEvent) => void;
  onCancel: () => void;
  isSaving: boolean;
  isEditing: boolean;
}

export default function UserFormView({
  form,
  setForm,
  onSave,
  onCancel,
  isSaving,
  isEditing,
}: UserFormViewProps) {
  const { language } = useLanguage();
  const isId = language !== "en";

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 rounded-3xl bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 shadow-xs">
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={onCancel}
            className="w-11 h-11 rounded-2xl bg-black/5 dark:bg-white/5 hover:bg-[#0AB600] hover:text-white dark:hover:bg-[#0AB600] text-[#000000] dark:text-[#FFFFFF] transition-all flex items-center justify-center cursor-pointer shrink-0 shadow-xs"
            title={isId ? "Kembali ke Daftar Pengguna" : "Back to User List"}
          >
            <FontAwesomeIcon icon={faArrowLeft} className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0AB600] bg-[#0AB600]/10 px-3 py-0.5 rounded-full">
                {isEditing ? (isId ? "Mode Edit Pengguna" : "Edit User Mode") : (isId ? "Akun Pengguna Baru" : "New User Account")}
              </span>
              <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium">
                {isId ? "Pusat Otorisasi & Pengguna" : "Authorization & User Center"}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-[#000000] dark:text-[#FFFFFF] tracking-tight">
              {isEditing
                ? `${isId ? "Edit Pengguna" : "Edit User"}: ${form.name || "User"}`
                : (isId ? "Tambah & Daftarkan Pengguna Baru" : "Add & Register New User")}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="px-5 py-2.5 rounded-2xl border border-black/10 dark:border-white/10 text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 transition-all cursor-pointer"
          >
            {isId ? "Batal" : "Cancel"}
          </button>
          <button
            type="button"
            onClick={onSave}
            disabled={isSaving}
            className="px-6 py-2.5 rounded-2xl bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold transition-all  flex items-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {isSaving ? (
              <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3.5 h-3.5" />
            ) : (
              <FontAwesomeIcon icon={faFloppyDisk} className="w-3.5 h-3.5" />
            )}
            <span>{isEditing ? (isId ? "Simpan Perubahan Akun" : "Save Account Changes") : (isId ? "Daftarkan Pengguna" : "Register User")}</span>
          </button>
        </div>
      </div>

      {/* Main Form Formats */}
      <form onSubmit={onSave} className="space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column (2 Cols): Credentials & Identity */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 sm:p-8 shadow-xs space-y-5">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-9 h-9 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faUsers} className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF]">
                    {isId ? "1. Data Kredensial & Identitas Akun" : "1. Account Credentials & Identity Data"}
                  </h3>
                  <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
                    {isId ? "Nama lengkap, email, kata sandi, dan data nomor induk" : "Full name, email, password, and identification numbers"}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Nama Lengkap" : "Full Name"} <span className="text-[#0AB600]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder={isId ? "Contoh: Muhammad Raihan, S.T." : "e.g., John Doe, M.Sc."}
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Alamat Email" : "Email Address"} <span className="text-[#0AB600]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="email@telkomuniversity.ac.id"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isEditing
                    ? (isId ? "Ganti Kata Sandi (Kosongkan jika tidak ingin diubah)" : "Change Password (Leave blank to keep current)")
                    : (isId ? "Kata Sandi Awal *" : "Initial Password *")}
                </label>
                <div className="relative">
                  <input
                    type="password"
                    required={!isEditing}
                    value={form.password || ""}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    placeholder={isEditing ? (isId ? "Minimal 6 karakter baru jika ingin ganti" : "Min. 6 new characters to change") : (isId ? "Minimal 6 karakter kata sandi" : "Minimum 6 characters")}
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                  <FontAwesomeIcon icon={faKey} className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    NIM / NIP
                  </label>
                  <input
                    type="text"
                    value={form.nimNip}
                    onChange={(e) => setForm({ ...form, nimNip: e.target.value })}
                    placeholder="Contoh: 196803151994031001"
                    className="w-full px-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                </div>
                <div>
                  <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                    {isId ? "Institusi / Unit" : "Institution / Department"}
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={form.institution}
                      onChange={(e) => setForm({ ...form, institution: e.target.value })}
                      placeholder="Telkom University / Instansi Mitra"
                      className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                    />
                    <FontAwesomeIcon icon={faBuilding} className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  </div>
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-[#000000]/80 dark:text-[#FFFFFF]/80 block mb-1.5">
                  {isId ? "No. Telepon / WhatsApp" : "Phone / WhatsApp Number"}
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+62 812-xxxx-xxxx"
                    className="w-full pl-9 pr-4 py-2.5 rounded-2xl border border-black/10 dark:border-white/15 bg-white dark:bg-black text-xs text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                  />
                  <FontAwesomeIcon icon={faPhone} className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (1 Col): Role, Approval & Verifications */}
          <div className="space-y-6">
            <div className="bg-white dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl p-6 shadow-xs space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-black/5 dark:border-white/5">
                <div className="w-8 h-8 rounded-xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center">
                  <FontAwesomeIcon icon={faShieldHalved} className="w-4 h-4" />
                </div>
                <h3 className="text-xs font-bold text-[#000000] dark:text-[#FFFFFF]">
                  {isId ? "Hak Akses & Otorisasi" : "Access Level & Authorization"}
                </h3>
              </div>

              <div>
                <CustomSelect
                  label={isId ? "Peran / Hak Akses Akun" : "Account Role / Access Level"}
                  value={form.isAdmin ? "ADMIN" : "USER"}
                  onChange={(val) => {
                    const isAdmin = val === "ADMIN";
                    setForm({
                      ...form,
                      isAdmin,
                      role: isAdmin ? "ADMIN_LAB" : "USER_UMUM",
                    });
                  }}
                  options={[
                    { value: "USER", label: isId ? "Anggota / Pengguna Umum" : "Member / General User" },
                    { value: "ADMIN", label: isId ? "Administrator Laboratorium" : "Laboratory Administrator" },
                  ]}
                />
              </div>

              <div className="space-y-3.5 pt-3 border-t border-black/5 dark:border-white/5">
                <Checkbox
                  id="userIsApprovedCheckbox"
                  checked={form.isApproved}
                  onChange={(e) => setForm({ ...form, isApproved: e.target.checked })}
                  label={isId ? "Setujui Akun (ACC) — Pengguna diizinkan login ke sistem" : "Approve Account (ACC) — User is permitted to login"}
                  size="md"
                />

                <Checkbox
                  id="userIsVerifiedCheckbox"
                  checked={form.isVerified}
                  onChange={(e) => setForm({ ...form, isVerified: e.target.checked })}
                  label={isId ? "Tandai akun sebagai terverifikasi email & kontak" : "Mark account as email & contact verified"}
                  size="md"
                />
              </div>
            </div>

            {/* Bottom Actions Sticky Card */}
            <div className="bg-[#0AB600]/5 border border-[#0AB600]/20 rounded-3xl p-6 space-y-3">
              <p className="text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80 leading-relaxed">
                {isId
                  ? "Pengguna yang disetujui akan dapat mengakses portal STAS-RG sesuai level otorisasi yang ditentukan."
                  : "Approved users will be granted access to the STAS-RG portal based on their assigned authorization level."}
              </p>
              <div className="flex flex-col gap-2 pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="w-full py-3 px-4 bg-[#0AB600] hover:bg-[#166000] text-white rounded-2xl text-xs font-bold transition-all  flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <FontAwesomeIcon icon={faSpinner} className="animate-spin w-4 h-4" />
                  ) : (
                    <FontAwesomeIcon icon={faFloppyDisk} className="w-4 h-4" />
                  )}
                  <span>{isEditing ? (isId ? "Simpan Perubahan Akun" : "Save Account Changes") : (isId ? "Daftarkan Pengguna" : "Register User")}</span>
                </button>
                <button
                  type="button"
                  onClick={onCancel}
                  className="w-full py-2.5 px-4 bg-black/5 dark:bg-white/5 hover:bg-black/10 dark:hover:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 rounded-2xl text-xs font-bold transition-all cursor-pointer text-center"
                >
                  {isId ? "Batal & Kembali" : "Cancel & Return"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}

