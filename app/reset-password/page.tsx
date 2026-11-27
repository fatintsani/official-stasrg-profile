"use client";
import React, { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faKey,
  faLock,
  faEye,
  faEyeSlash,
  faCircleCheck,
  faArrowRight,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import AuthLayout from "@/components/auth/AuthLayout";
import PasswordStrengthIndicator from "@/components/auth/PasswordStrengthIndicator";
import ToastNotification from "@/components/elements/ToastNotification";

function ResetPasswordForm() {
  const { t } = useLanguage();
  const { resetPassword } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token") || "default_token";

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!newPassword || !confirmPassword) {
      setErrorMessage(t.auth.errors.allFieldsRequired);
      return;
    }

    if (newPassword.length < 8) {
      setErrorMessage(t.auth.errors.passwordTooShort);
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage(t.auth.errors.passwordMismatch);
      return;
    }

    setIsLoading(true);
    const res = await resetPassword(token, newPassword);
    if (res.success) {
      setIsSuccess(true);
      setTimeout(() => {
        router.push("/login");
      }, 1500);
    } else {
      setErrorMessage(res.error || "Gagal mengatur ulang kata sandi.");
    }
    setIsLoading(false);
  };

  return (
    <AuthLayout
      title={t.auth.reset.title}
      subtitle={t.auth.reset.subtitle}
      maxWidth="md"
    >
      {isSuccess ? (
        <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-6 sm:p-8 text-center">
          <div className="w-14 h-14 bg-[#0AB600] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md shadow-[#0AB600]/25">
            <FontAwesomeIcon icon={faCircleCheck} className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#0AB600] mb-2">
            {t.auth.reset.successTitle}
          </h3>
          <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-6 leading-relaxed">
            {t.auth.reset.successDesc}
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0AB600] text-white text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all cursor-pointer"
          >
            <span>{t.auth.reset.goToLogin}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
          </Link>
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

          <div className="relative">
            <input
              type={showNewPassword ? "text" : "password"}
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder={t.auth.reset.newPasswordPlaceholder}
              className="w-full pl-11 pr-11 py-3 sm:py-3.5 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] placeholder-[#000000]/40 dark:placeholder-[#FFFFFF]/40 transition-all shadow-xs"
            />
            <FontAwesomeIcon
              icon={faLock}
              className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <button
              type="button"
              onClick={() => setShowNewPassword(!showNewPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl text-[#000000]/50 dark:text-[#FFFFFF]/50 hover:text-[#000000] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle password visibility"
            >
              <FontAwesomeIcon icon={showNewPassword ? faEyeSlash : faEye} className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="relative">
            <input
              type={showConfirmPassword ? "text" : "password"}
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder={t.auth.reset.confirmPasswordPlaceholder}
              className="w-full pl-11 pr-11 py-3 sm:py-3.5 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] placeholder-[#000000]/40 dark:placeholder-[#FFFFFF]/40 transition-all shadow-xs"
            />
            <FontAwesomeIcon
              icon={faLock}
              className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center rounded-xl text-[#000000]/50 dark:text-[#FFFFFF]/50 hover:text-[#000000] dark:hover:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 transition-colors focus:outline-none cursor-pointer"
              aria-label="Toggle confirm password visibility"
            >
              <FontAwesomeIcon icon={showConfirmPassword ? faEyeSlash : faEye} className="w-3.5 h-3.5" />
            </button>
          </div>

          <PasswordStrengthIndicator password={newPassword} />

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-[#0AB600] hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 hover:shadow-lg hover:shadow-[#0AB600]/35 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 mt-2 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.reset.resetting}</span>
              </>
            ) : (
              <>
                <span>{t.auth.reset.resetBtn}</span>
                <FontAwesomeIcon icon={faKey} className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>
      )}
    </AuthLayout>
  );
}

export default function ResetPasswordPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF]">Memuat...</div>}>
      <ResetPasswordForm />
    </Suspense>
  );
}
