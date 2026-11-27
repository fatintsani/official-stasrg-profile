"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPaperPlane,
  faEnvelope,
  faCircleCheck,
  faArrowLeft,
  faArrowRight,
  faSpinner,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import AuthLayout from "@/components/auth/AuthLayout";
import ToastNotification from "@/components/elements/ToastNotification";

export default function ForgotPasswordPage() {
  const { t } = useLanguage();
  const { forgotPassword } = useAuth();

  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [countdown, setCountdown] = useState(60);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isSent && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isSent, countdown]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!email) {
      setErrorMessage(t.auth.errors.invalidEmail);
      return;
    }

    setIsLoading(true);
    const res = await forgotPassword(email);
    if (res.success) {
      setIsSent(true);
      setCountdown(60);
    } else {
      setErrorMessage(res.error || "Gagal mengirimkan email pemulihan");
    }
    setIsLoading(false);
  };

  const handleResend = async () => {
    if (countdown > 0) return;
    setIsLoading(true);
    const res = await forgotPassword(email);
    if (res.success) {
      setCountdown(60);
    }
    setIsLoading(false);
  };

  return (
    <AuthLayout
      title={t.auth.forgot.title}
      subtitle={t.auth.forgot.subtitle}
      maxWidth="md"
    >
      {isSent ? (
        <div className="space-y-5">
          <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-6 text-center">
            <div className="w-12 h-12 bg-[#0AB600] text-[#FFFFFF] rounded-full flex items-center justify-center mx-auto mb-3 shadow-md shadow-[#0AB600]/25">
              <FontAwesomeIcon icon={faCircleCheck} className="w-6 h-6" />
            </div>
            <h3 className="text-base font-bold text-[#0AB600] mb-1">
              {t.auth.forgot.successTitle}
            </h3>
            <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-2 leading-relaxed">
              {t.auth.forgot.successDesc} <strong className="text-[#000000] dark:text-[#FFFFFF] font-mono">{email}</strong>
            </p>
            <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
              {t.auth.forgot.checkInbox}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-[#FFFFFF] dark:bg-[#000000] border border-black/15 dark:border-white/15 text-center">
            <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 leading-relaxed">
              Tautan reset kata sandi telah dikirimkan secara aman ke alamat email Anda. Demi keamanan akun, tautan tersebut hanya berlaku selama <strong>1 jam</strong>.
            </p>
          </div>

          {/* Resend countdown */}
          <div className="text-center pt-1">
            {countdown > 0 ? (
              <p className="text-xs text-[#000000]/50 dark:text-[#FFFFFF]/50">
                {t.auth.forgot.resendIn} <span className="font-bold text-[#0AB600]">{countdown}</span> {t.auth.forgot.seconds}
              </p>
            ) : (
              <button
                type="button"
                onClick={handleResend}
                disabled={isLoading}
                className="text-xs font-bold text-[#0AB600] hover:text-[#166000] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                <span>{t.auth.forgot.resendBtn}</span>
              </button>
            )}
          </div>

          <div className="text-center pt-3 border-t border-black/10 dark:border-white/10">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:text-[#000000] dark:hover:text-[#FFFFFF]"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-2.5 h-2.5" />
              <span>{t.auth.forgot.backToLogin}</span>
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

          <div className="relative">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={t.auth.forgot.emailPlaceholder}
              className="w-full pl-11 pr-5 py-3 sm:py-3.5 rounded-2xl border border-black/15 dark:border-white/15 focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 text-xs sm:text-sm bg-[#FFFFFF] dark:bg-[#000000] text-[#000000] dark:text-[#FFFFFF] placeholder:text-[#000000]/40 dark:placeholder:text-[#FFFFFF]/40 transition-all shadow-xs"
            />
            <FontAwesomeIcon
              icon={faEnvelope}
              className="w-4 h-4 text-[#000000]/40 dark:text-[#FFFFFF]/40 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
            />
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-[#FFFFFF] bg-[#0AB600] hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 hover:shadow-lg hover:shadow-[#0AB600]/35 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 mt-2 disabled:opacity-60 cursor-pointer"
          >
            {isLoading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.forgot.sending}</span>
              </>
            ) : (
              <>
                <span>{t.auth.forgot.sendBtn}</span>
                <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          <div className="text-center pt-3 border-t border-black/10 dark:border-white/10">
            <Link
              href="/login"
              className="inline-flex items-center gap-1.5 text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 hover:text-[#000000] dark:hover:text-[#FFFFFF]"
            >
              <FontAwesomeIcon icon={faArrowLeft} className="w-2.5 h-2.5" />
              <span>{t.auth.forgot.backToLogin}</span>
            </Link>
          </div>
        </form>
      )}
    </AuthLayout>
  );
}
