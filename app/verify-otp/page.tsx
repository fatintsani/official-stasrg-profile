"use client";
import React, { useState, useRef, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faShieldHalved,
  faCircleCheck,
  faArrowRight,
  faSpinner,
  faRotateRight,
} from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";
import { useAuth } from "@/context/AuthContext";
import AuthLayout from "@/components/auth/AuthLayout";
import ToastNotification from "@/components/elements/ToastNotification";

function VerifyOtpContent() {
  const { t } = useLanguage();
  const { verifyOtp, resendOtp, pendingEmailForVerification } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const emailParam = searchParams.get("email") || pendingEmailForVerification || "researcher@telkomuniversity.ac.id";

  const [digits, setDigits] = useState<string[]>(["", "", "", "", "", ""]);
  const [countdown, setCountdown] = useState(60);
  const [isLoading, setIsLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [infoMessage, setInfoMessage] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [countdown]);

  const handleChange = (index: number, value: string) => {
    if (!/^\d*$/.test(value)) return;

    const newDigits = [...digits];
    newDigits[index] = value.slice(-1);
    setDigits(newDigits);

    // Auto-advance
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !digits[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pasted = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (pasted) {
      const newDigits = [...digits];
      for (let i = 0; i < 6; i++) {
        newDigits[i] = pasted[i] || "";
      }
      setDigits(newDigits);
      const nextIndex = Math.min(pasted.length, 5);
      inputRefs.current[nextIndex]?.focus();
    }
  };

  const [isApprovalPending, setIsApprovalPending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = digits.join("");
    if (code.length < 6) {
      setErrorMessage("Mohon lengkapi 6 digit kode verifikasi.");
      return;
    }

    setIsLoading(true);
    setErrorMessage("");
    setInfoMessage("");

    const res = await verifyOtp(emailParam, code);
    if (res.success) {
      if (res.requiresApproval) {
        setIsApprovalPending(true);
      } else {
        setIsSuccess(true);
        setTimeout(() => {
          router.push("/dashboard");
        }, 1200);
      }
    } else {
      setErrorMessage(res.error || t.auth.errors.invalidOtp);
    }
    setIsLoading(false);
  };

  const handleResend = async () => {
    if (countdown > 0 || isResending) return;
    setIsResending(true);
    setErrorMessage("");
    setInfoMessage("");

    const res = await resendOtp(emailParam);
    setIsResending(false);

    if (res.success) {
      setInfoMessage(res.message || "Kode OTP baru telah dikirim ke email Anda.");
      setCountdown(60);
      setDigits(["", "", "", "", "", ""]);
      inputRefs.current[0]?.focus();
    } else {
      setErrorMessage(res.error || "Gagal mengirim ulang kode OTP.");
    }
  };

  return (
    <AuthLayout
      title={t.auth.verify.title}
      subtitle={t.auth.verify.subtitle}
      maxWidth="md"
    >
      {isApprovalPending ? (
        <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 bg-[#0AB600] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md shadow-[#0AB600]/25">
            <FontAwesomeIcon icon={faCircleCheck} className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#0AB600] mb-2">
            Email Berhasil Diverifikasi!
          </h3>
          <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-6 leading-relaxed">
            Akun Anda telah terkonfirmasi dan sedang menunggu persetujuan (approval) resmi dari Administrator Laboratorium STAS-RG. Anda akan menerima notifikasi email setelah akun disetujui.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0AB600] text-white text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all"
          >
            <span>Kembali ke Halaman Masuk</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
          </Link>
        </div>
      ) : isSuccess ? (
        <div className="bg-[#0AB600]/10 border border-[#0AB600]/30 rounded-2xl p-8 text-center">
          <div className="w-14 h-14 bg-[#0AB600] text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-md shadow-[#0AB600]/25">
            <FontAwesomeIcon icon={faCircleCheck} className="w-7 h-7" />
          </div>
          <h3 className="text-lg font-bold text-[#0AB600] mb-2">
            {t.auth.verify.successTitle}
          </h3>
          <p className="text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-6 leading-relaxed">
            {t.auth.verify.successDesc}
          </p>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#0AB600] text-white text-xs font-bold rounded-2xl hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 transition-all"
          >
            <span>{t.auth.verify.continueToPortal}</span>
            <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
          </Link>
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

          {infoMessage && (
            <ToastNotification
              type="success"
              message={infoMessage}
              onClose={() => setInfoMessage("")}
            />
          )}

          <div className="p-3 rounded-2xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-center">
            <span className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
              Kode verifikasi dikirim ke: <strong className="text-[#000000] dark:text-[#FFFFFF] font-mono">{emailParam}</strong>
            </span>
          </div>

          {/* 6 Digit Input Grid */}
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-3 text-center">
              {t.auth.verify.enterCode}
            </label>
            <div className="flex items-center justify-center gap-2 sm:gap-2.5" onPaste={handlePaste}>
              {digits.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => {
                    inputRefs.current[idx] = el;
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className="w-10 h-12 sm:w-11 sm:h-13 text-center text-lg sm:text-xl font-extrabold rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20 transition-all shadow-xs"
                />
              ))}
            </div>
          </div>

          {/* Verify Button */}
          <button
            type="submit"
            disabled={isLoading || digits.join("").length < 6}
            className="w-full py-3.5 rounded-2xl font-bold text-xs sm:text-sm text-white bg-[#0AB600] hover:bg-[#166000] shadow-md shadow-[#0AB600]/25 hover:shadow-lg hover:shadow-[#0AB600]/35 active:scale-[0.99] transition-all inline-flex items-center justify-center gap-2 mt-2 disabled:opacity-50 cursor-pointer"
          >
            {isLoading ? (
              <>
                <FontAwesomeIcon icon={faSpinner} className="w-3.5 h-3.5 animate-spin" />
                <span>{t.auth.verify.verifying}</span>
              </>
            ) : (
              <>
                <span>{t.auth.verify.verifyBtn}</span>
                <FontAwesomeIcon icon={faShieldHalved} className="w-3.5 h-3.5" />
              </>
            )}
          </button>

          {/* Resend Code Section */}
          <div className="text-center pt-3 border-t border-black/10 dark:border-white/10">
            {countdown > 0 ? (
              <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                {t.auth.forgot.resendIn} <span className="font-bold text-[#0AB600]">{countdown}</span> {t.auth.forgot.seconds}
              </p>
            ) : (
              <div className="space-y-1">
                <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                  {t.auth.verify.didNotReceive}
                </p>
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-xs font-bold text-[#0AB600] hover:underline inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                  <span>{t.auth.verify.resendCode}</span>
                </button>
              </div>
            )}
          </div>
        </form>
      )}
    </AuthLayout>
  );
}

export default function VerifyOtpPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF]">Loading...</div>}>
      <VerifyOtpContent />
    </Suspense>
  );
}
