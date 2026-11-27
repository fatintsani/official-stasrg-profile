"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUserPlus,
  faEnvelope,
  faLock,
  faUser,
  faEye,
  faEyeSlash,
  faCircleCheck,
  faArrowRight,
  faSpinner,
  faAt,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import AuthLayout from "@/components/auth/AuthLayout";
import PasswordStrengthIndicator from "@/components/auth/PasswordStrengthIndicator";
import ToastNotification from "@/components/elements/ToastNotification";
import Checkbox from "@/components/ui/Checkbox";

function GoogleColorIcon({ className = "w-4 h-4 flex-shrink-0" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      />
      <path
        fill="#0AB600"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
      />
    </svg>
  );
}

export default function RegisterPage() {
  const { t } = useLanguage();
  const { register } = useAuth();
  const router = useRouter();

  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name || !email || !password || !confirmPassword) {
      setErrorMessage(t.auth.errors.allFieldsRequired);
      return;
    }

    if (password.length < 8) {
      setErrorMessage(t.auth.errors.passwordTooShort);
      return;
    }

    if (password !== confirmPassword) {
      setErrorMessage(t.auth.errors.passwordMismatch);
      return;
    }

    if (!agreeTerms) {
      setErrorMessage(t.auth.errors.termsRequired);
      return;
    }

    setIsLoading(true);

    const res = await register({
      name,
      username: username || undefined,
      email,
      password,
      role: "Anggota / User",
      nimNip: "-",
    });

    if (res.success) {
      setIsSuccess(true);
    } else {
      setErrorMessage(res.error || "Pendaftaran gagal.");
    }
    setIsLoading(false);
  };

  return (
    <AuthLayout
      title={t.auth.register.title}
      subtitle="Buat akun untuk akses sistem laboratorium STAS-RG"
      maxWidth="lg"
    >
      {isSuccess ? (
        <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-6 sm:p-8 text-center">
          <div className="w-14 h-14 bg-[#0AB600] text-[#FFFFFF] rounded-full flex items-center justify-center mx-auto mb-4 shadow-md shadow-[#0AB600]/25">
            <FontAwesomeIcon icon={faCircleCheck} className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#0AB600] mb-2">
            Pendaftaran Berhasil!
          </h3>
          <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-6 leading-relaxed max-w-md mx-auto">
            Akun Anda dengan email <strong className="text-[#000000] dark:text-[#FFFFFF] font-mono">{email}</strong> telah berhasil didaftarkan dan saat ini <strong>sedang menunggu persetujuan (approval)</strong> dari Administrator laboratorium sebelum dapat digunakan untuk masuk.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/login"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#0AB600] text-[#FFFFFF] text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all cursor-pointer"
            >
              <span>Kembali ke Halaman Masuk</span>
              <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-3.5 sm:space-y-4">
          {errorMessage && (
            <ToastNotification
              type="error"
              message={errorMessage}
              onClose={() => setErrorMessage("")}
            />
          )}

          {/* Top Google Quick Sign-Up */}
          <button
            type="button"
            onClick={() => setErrorMessage("Pendaftaran via Google saat ini sedang dalam pengembangan.")}
            className="w-full py-3 px-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#000000] hover:bg-black/5 dark:hover:bg-white/5 border border-black/15 dark:border-white/15 hover:border-[#0AB600] dark:hover:border-[#0AB600] text-[#000000] dark:text-[#FFFFFF] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs active:scale-[0.99]"
          >
            <GoogleColorIcon className="w-4 h-4" />
            <span>Daftar dengan Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-2 sm:my-3">
            <div className="flex-1 border-t border-black/10 dark:border-white/10" />
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium text-center select-none px-1">
              or register with email
            </span>
            <div className="flex-1 border-t border-black/10 dark:border-white/10" />
          </div>

          <div className="space-y-3 sm:space-y-3.5">
            {/* Row 1: Full Name & Username */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {/* Full Name */}
              <div className="relative">
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={`${t.auth.register.nameLabel} *`}
                  className="w-full pl-11 pr-5 py-3 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
                />
                <FontAwesomeIcon
                  icon={faUser}
                  className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>

              {/* Username */}
              <div className="relative">
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/\s+/g, ""))}
                  placeholder={t.auth.register.usernameLabel}
                  className="w-full pl-11 pr-5 py-3 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
                />
                <FontAwesomeIcon
                  icon={faAt}
                  className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                />
              </div>
            </div>

            {/* Email Address */}
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={`${t.auth.register.emailLabel} *`}
                className="w-full pl-11 pr-5 py-3 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
              />
              <FontAwesomeIcon
                icon={faEnvelope}
                className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
              />
            </div>

            {/* Row 2: Password & Confirm Password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-3.5">
              {/* Password */}
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={`${t.auth.register.passwordLabel} *`}
                  className="w-full pl-11 pr-11 py-3 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
                />
                <FontAwesomeIcon
                  icon={faLock}
                  className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  <FontAwesomeIcon icon={showPassword ? faEyeSlash : faEye} className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Confirm Password */}
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder={`${t.auth.register.confirmPasswordLabel} *`}
                  className="w-full pl-11 pr-11 py-3 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
                />
                <FontAwesomeIcon
                  icon={faLock}
                  className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/10 transition-colors focus:outline-none cursor-pointer"
                  aria-label="Toggle confirm password visibility"
                >
                  <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>

          {/* Password Strength Indicator */}
          <PasswordStrengthIndicator password={password} />

          {/* Terms Agreement Checkbox */}
          <div className="pt-1 px-1">
            <Checkbox
              required
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              size="sm"
              label={
                <span className="text-[11px] leading-relaxed text-[#000000]/80 dark:text-[#FFFFFF]/80">
                  {t.auth.register.agreePrefix}{" "}
                  <Link
                    href="/privacy"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0AB600] hover:text-[#166000] dark:hover:text-[#0AB600]/80 underline underline-offset-2 transition-colors"
                  >
                    {t.auth.register.agreePrivacy}
                  </Link>{" "}
                  {t.auth.register.agreeAnd}{" "}
                  <Link
                    href="/terms"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-[#0AB600] hover:text-[#166000] dark:hover:text-[#0AB600]/80 underline underline-offset-2 transition-colors"
                  >
                    {t.auth.register.agreeTermsText}
                  </Link>{" "}
                  {t.auth.register.agreeSuffix}
                </span>
              }
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-[#FFFFFF] bg-[#0AB600] hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 hover:shadow-lg hover:shadow-[#0AB600]/35 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 mt-1.5 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.register.signingUp}</span>
              </>
            ) : (
              <>
                <span>{t.auth.register.signUpBtn}</span>
                <FontAwesomeIcon icon={faUserPlus} className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          {/* Login Navigation Link */}
          <div className="text-center pt-3 border-t border-black/10 dark:border-white/10">
            <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
              {t.auth.register.alreadyAccount}{" "}
              <Link
                href="/login"
                className="font-bold text-[#0AB600] hover:text-[#166000] dark:hover:text-[#0AB600]/80 inline-flex items-center gap-1"
              >
                <span>{t.auth.register.loginLink}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </p>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
