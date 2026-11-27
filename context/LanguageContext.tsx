"use client";
import React, { createContext, useContext, useState, useEffect } from "react";
import { Language, translations } from "./translations";

type TranslationType = typeof translations.id;

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: TranslationType;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>("id");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const savedLang = localStorage.getItem("stas_lang") as Language | null;
      if (savedLang === "id" || savedLang === "en") {
        setLanguageState(savedLang);
      }
    } catch {
      // localStorage may not be accessible in some environments
    }
    setMounted(true);
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem("stas_lang", lang);
    } catch {
      // ignore storage errors
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === "id" ? "en" : "id";
    setLanguage(nextLang);
  };

  const t = translations[language];

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback if accessed outside LanguageProvider to prevent crashes
    return {
      language: "id" as Language,
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: translations.id,
    };
  }
  return context;
}
