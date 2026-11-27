"use client";
import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faRightToBracket,
  faEnvelope,
  faLock,
  faEye,
  faEyeSlash,
  faCircleCheck,
  faArrowRight,
  faSpinner,
  faFingerprint,
  faXmark,
  faCodeBranch,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import AuthLayout from "@/components/auth/AuthLayout";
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

export default function LoginPage() {
  const { t, language } = useLanguage();
  const { login, isAuthenticated, user } = useAuth();
  const router = useRouter();

  // Form states
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [noticeMessage, setNoticeMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  // Under Development Modal State (Google only)
  const [activeDevModal, setActiveDevModal] = useState<"google" | null>(null);
  const [isPasskeyLoading, setIsPasskeyLoading] = useState(false);

  const { loginWithPasskey } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");
    setNoticeMessage("");
    setIsLoading(true);

    if (!emailOrUsername || !password) {
      setErrorMessage(t.auth.errors.allFieldsRequired);
      setIsLoading(false);
      return;
    }

    const res = await login(emailOrUsername, password, rememberMe);
    if (res.success) {
      setIsSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 900);
    } else {
      setErrorMessage(res.error || t.auth.errors.invalidCredentials);
    }
    setIsLoading(false);
  };

  const handlePasskeyLogin = async () => {
    setErrorMessage("");
    setNoticeMessage("");
    setIsPasskeyLoading(true);

    const res = await loginWithPasskey(emailOrUsername || undefined);
    if (res.success) {
      setIsSuccess(true);
      setTimeout(() => {
        router.push("/dashboard");
      }, 900);
    } else {
      setErrorMessage(res.error || "Autentikasi Passkey gagal.");
    }
    setIsPasskeyLoading(false);
  };

  const handleDevFeatureClick = (type: "google") => {
    setErrorMessage("");
    setActiveDevModal(type);
  };

  return (
    <AuthLayout
      title={t.auth.login.title}
      subtitle={t.auth.login.subtitle}
      maxWidth="md"
    >
      {isSuccess || (isAuthenticated && !isLoading && !errorMessage) ? (
        <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-5 sm:p-6 text-center">
          <div className="w-12 h-12 bg-[#0AB600] text-[#FFFFFF] rounded-full flex items-center justify-center mx-auto mb-3">
            <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-[#0AB600] mb-1">
            {t.auth.login.verifiedTitle}
          </h3>
          <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1 leading-relaxed">
            {t.auth.login.verifiedDesc} {user?.name ? `(${user.name})` : ""}
          </p>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFFFFF] dark:bg-[#000000] border border-[#0AB600]/30 text-[11px] font-bold text-[#0AB600] mb-4">
            <span>Peran: {user?.role || "Mahasiswa Riset & Anggota"}</span>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2">
            {user?.isAdmin || user?.role === "Admin Laboratorium" ? (
              <Link
                href="/dashboard/admin"
                className="w-full sm:w-auto px-6 py-3 bg-[#0AB600] text-[#FFFFFF] text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{language === "en" ? "Open Admin Dashboard" : "Buka Dashboard Admin"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            ) : (
              <Link
                href="/"
                className="w-full sm:w-auto px-6 py-3 bg-[#0AB600] text-[#FFFFFF] text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span>{language === "en" ? "Explore STAS-RG Portal" : "Jelajahi Portal STAS-RG"}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
              </Link>
            )}
            <Link
              href="/"
              className="w-full sm:w-auto px-5 py-3 bg-[#FFFFFF] dark:bg-[#000000] border border-black/15 dark:border-white/15 text-xs font-bold text-[#000000] dark:text-[#FFFFFF] rounded-2xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
            >
              {t.auth.login.returnHome}
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          {errorMessage && (
            <ToastNotification
              type="error"
              message={errorMessage}
              onClose={() => setErrorMessage("")}
            />
          )}

          {noticeMessage && (
            <ToastNotification
              type="warning"
              message={noticeMessage}
              onClose={() => setNoticeMessage("")}
            />
          )}

          {/* Top Google Social Sign In Button */}
          <button
            type="button"
            onClick={() => handleDevFeatureClick("google")}
            className="w-full py-3 px-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#000000] hover:bg-black/5 dark:hover:bg-white/5 border border-black/15 dark:border-white/15 hover:border-[#0AB600] dark:hover:border-[#0AB600] text-[#000000] dark:text-[#FFFFFF] font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-xs active:scale-[0.99]"
          >
            <GoogleColorIcon className="w-4 h-4" />
            <span>Google</span>
          </button>

          {/* Divider */}
          <div className="flex items-center gap-3 my-3 sm:my-4">
            <div className="flex-1 border-t border-black/10 dark:border-white/10" />
            <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 font-medium text-center select-none px-1">
              or sign in with email
            </span>
            <div className="flex-1 border-t border-black/10 dark:border-white/10" />
          </div>

          {/* Email or Username Input */}
          <div className="relative">
            <input
              type="text"
              required
              value={emailOrUsername}
              onChange={(e) => setEmailOrUsername(e.target.value)}
              placeholder={t.auth.login.emailPlaceholder}
              className="w-full pl-11 pr-5 py-3 sm:py-3.5 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
            />
            <FontAwesomeIcon
              icon={faEnvelope}
              className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          {/* Password Input */}
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder={t.auth.login.passwordPlaceholder}
              className="w-full pl-11 pr-11 py-3 sm:py-3.5 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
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

          {/* Remember Me & Forgot Password */}
          <div className="flex items-center justify-between text-xs px-1 pt-0.5">
            <Checkbox
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              label={t.auth.login.rememberMe}
              size="sm"
              labelClassName="text-[11px] font-medium"
            />
            <Link
              href="/forgot-password"
              className="text-[11px] text-[#0AB600] font-semibold hover:text-[#166000] dark:hover:text-[#0AB600]/80"
            >
              {t.auth.login.forgotPassword}
            </Link>
          </div>

          {/* Primary Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-[#FFFFFF] bg-[#0AB600] hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 hover:shadow-lg hover:shadow-[#0AB600]/35 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 mt-1.5 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.login.signingIn}</span>
              </>
            ) : (
              <>
                <span>Masuk dengan Email / Username</span>
                <FontAwesomeIcon icon={faRightToBracket} className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          {/* Passkey / Biometrics Button (Solid Border, Matching 5-Color Palette) */}
          <div className="pt-0.5">
            <button
              type="button"
              disabled={isPasskeyLoading || isLoading}
              onClick={handlePasskeyLogin}
              className="w-full py-3 px-4 rounded-2xl border border-black/15 dark:border-white/15 bg-[#FFFFFF] dark:bg-[#000000] hover:bg-black/5 dark:hover:bg-white/5 hover:border-[#0AB600] dark:hover:border-[#0AB600] text-[#000000] dark:text-[#FFFFFF] transition-all text-xs font-semibold inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs active:scale-[0.99] group disabled:opacity-60"
            >
              {isPasskeyLoading ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin text-[#0AB600]" />
                  <span>Memverifikasi Biometrik / Passkey...</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faFingerprint} className="w-3.5 h-3.5 text-[#0AB600] group-hover:scale-110 transition-transform" />
                  <span>{t.auth.login.passkeyBtn}</span>
                </>
              )}
            </button>
          </div>

          {/* Registration Navigation Link */}
          <div className="text-center pt-3 border-t border-black/10 dark:border-white/10">
            <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
              {t.auth.login.noAccount}{" "}
              <Link
                href="/register"
                className="font-bold text-[#0AB600] hover:text-[#166000] dark:hover:text-[#0AB600]/80 inline-flex items-center gap-1"
              >
                <span>{t.auth.login.registerLink}</span>
                <FontAwesomeIcon icon={faArrowRight} className="w-2.5 h-2.5" />
              </Link>
            </p>
          </div>
        </form>
      )}

      {/* MODAL: Under Development Notice */}
      <AnimatePresence>
        {activeDevModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-sm">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              transition={{ duration: 0.2 }}
              className="max-w-md w-full bg-[#FFFFFF] dark:bg-[#000000] rounded-2xl sm:rounded-3xl p-6 border border-black/15 dark:border-white/15 relative"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setActiveDevModal(null)}
                className="absolute top-4 right-4 text-[#000000]/40 hover:text-[#000000] dark:text-[#FFFFFF]/40 dark:hover:text-[#FFFFFF] p-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/10 transition-colors"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>

              {/* Service Icon & Badge */}
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3.5 border bg-[#FFFFFF] dark:bg-[#000000] border-black/15 dark:border-white/15">
                  <GoogleColorIcon className="w-7 h-7" />
                </div>

                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#0AB600]/10 text-[#0AB600] border border-[#0AB600]/30 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0AB600] animate-pulse" />
                  <span>{t.auth.login.underDevelopmentBadge}</span>
                </div>

                <h3 className="text-base sm:text-lg font-extrabold text-[#000000] dark:text-[#FFFFFF] tracking-tight mb-2">
                  {t.auth.login.googleDevTitle}
                </h3>

                <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 leading-relaxed mb-5">
                  {t.auth.login.googleDevDesc}
                </p>

                {/* Info Callout */}
                <div className="w-full p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[11px] text-[#000000]/70 dark:text-[#FFFFFF]/70 flex items-center gap-2 text-left mb-5">
                  <FontAwesomeIcon icon={faCodeBranch} className="w-3.5 h-3.5 text-[#0AB600] flex-shrink-0" />
                  <span>Gunakan autentikasi Email / NIP terdaftar dan Kata Sandi Anda untuk masuk ke sistem.</span>
                </div>

                {/* Primary Action Button */}
                <button
                  type="button"
                  onClick={() => {
                    setNoticeMessage(t.auth.login.googleDevDesc);
                    setActiveDevModal(null);
                  }}
                  className="w-full py-3 rounded-2xl font-bold text-xs text-[#FFFFFF] bg-[#0AB600] hover:bg-[#166000] transition-colors cursor-pointer"
                >
                  {t.auth.login.underDevelopmentClose}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </AuthLayout>
  );
}
