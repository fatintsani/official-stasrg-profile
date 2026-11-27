"use client";
import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCheck, faXmark } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "@/context/LanguageContext";

interface Props {
  password: string;
}

export default function PasswordStrengthIndicator({ password }: Props) {
  const { t } = useLanguage();

  const hasMinLength = password.length >= 8;
  const hasUppercase = /[A-Z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);

  const score = [hasMinLength, hasUppercase, hasNumber, hasSymbol].filter(Boolean).length;

  const getStrengthInfo = () => {
    if (password.length === 0) return { label: "", color: "bg-black/10 dark:bg-white/10", text: "text-[#000000]/40 dark:text-[#FFFFFF]/40" };
    if (score <= 1) return { label: t.auth.strength.weak, color: "bg-[#416442]/50", text: "text-[#416442]" };
    if (score === 2) return { label: t.auth.strength.fair, color: "bg-[#416442]", text: "text-[#416442]" };
    if (score === 3) return { label: t.auth.strength.good, color: "bg-[#0AB600]/80", text: "text-[#0AB600]" };
    return { label: t.auth.strength.strong, color: "bg-[#0AB600]", text: "text-[#0AB600]" };
  };

  if (!password) return null;

  const strength = getStrengthInfo();

  return (
    <div className="space-y-2 mt-2 pt-1 text-xs">
      {/* Strength Bar */}
      <div className="flex items-center justify-between">
        <span className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60 font-medium">
          {t.auth.strength.label}
        </span>
        <span className={`text-[11px] font-bold ${strength.text}`}>
          {strength.label}
        </span>
      </div>

      <div className="grid grid-cols-4 gap-1.5 h-1.5 w-full">
        <div className={`h-full rounded-full transition-colors duration-300 ${score >= 1 ? strength.color : "bg-black/10 dark:bg-white/10"}`} />
        <div className={`h-full rounded-full transition-colors duration-300 ${score >= 2 ? strength.color : "bg-black/10 dark:bg-white/10"}`} />
        <div className={`h-full rounded-full transition-colors duration-300 ${score >= 3 ? strength.color : "bg-black/10 dark:bg-white/10"}`} />
        <div className={`h-full rounded-full transition-colors duration-300 ${score >= 4 ? strength.color : "bg-black/10 dark:bg-white/10"}`} />
      </div>

      {/* Checklist items */}
      <div className="grid grid-cols-2 gap-x-2 gap-y-1 pt-1.5">
        <div className={`flex items-center gap-1.5 text-[10px] ${hasMinLength ? "text-[#0AB600] font-medium" : "text-[#000000]/40 dark:text-[#FFFFFF]/40"}`}>
          <FontAwesomeIcon icon={hasMinLength ? faCheck : faXmark} className="w-2.5 h-2.5" />
          <span>{t.auth.strength.reqLength}</span>
        </div>
        <div className={`flex items-center gap-1.5 text-[10px] ${hasUppercase ? "text-[#0AB600] font-medium" : "text-[#000000]/40 dark:text-[#FFFFFF]/40"}`}>
          <FontAwesomeIcon icon={hasUppercase ? faCheck : faXmark} className="w-2.5 h-2.5" />
          <span>{t.auth.strength.reqUppercase}</span>
        </div>
        <div className={`flex items-center gap-1.5 text-[10px] ${hasNumber ? "text-[#0AB600] font-medium" : "text-[#000000]/40 dark:text-[#FFFFFF]/40"}`}>
          <FontAwesomeIcon icon={hasNumber ? faCheck : faXmark} className="w-2.5 h-2.5" />
          <span>{t.auth.strength.reqNumber}</span>
        </div>
        <div className={`flex items-center gap-1.5 text-[10px] ${hasSymbol ? "text-[#0AB600] font-medium" : "text-[#000000]/40 dark:text-[#FFFFFF]/40"}`}>
          <FontAwesomeIcon icon={hasSymbol ? faCheck : faXmark} className="w-2.5 h-2.5" />
          <span>{t.auth.strength.reqSymbol}</span>
        </div>
      </div>
    </div>
  );
}
