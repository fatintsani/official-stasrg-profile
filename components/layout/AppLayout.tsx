"use client";
import React from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import Header from "./Header";
import Footer from "./Footer";
import AccessibilityWidget from "@/components/elements/AccessibilityWidget";
import CookieConsentBanner from "@/components/legal/CookieConsentBanner";

const NO_LAYOUT_ROUTES = [
  "/login",
  "/register",
  "/forgot-password",
  "/reset-password",
  "/verify-otp",
  "/dashboard",
  "/admin",
  "/student",
  "/researcher",
  "/developer",
  "/user",
];

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const shouldHidePublicLayout = NO_LAYOUT_ROUTES.some((route) => pathname.startsWith(route));

  if (shouldHidePublicLayout) {
    return (
      <AnimatePresence mode="wait">
        <motion.div
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="w-full min-h-screen flex flex-col"
        >
          {children}
          {/* Universal Accessibility Controls */}
          <AccessibilityWidget />
          {/* Global Privacy & Cookie Consent */}
          <CookieConsentBanner />
        </motion.div>
      </AnimatePresence>
    );
  }

  return (
    <>
      <Header />
      <AnimatePresence mode="wait">
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="flex-1 w-full"
        >
          {children}
        </motion.main>
      </AnimatePresence>
      <Footer />
      {/* Universal Accessibility Controls */}
      <AccessibilityWidget />
      {/* Global Privacy & Cookie Consent Banner */}
      <CookieConsentBanner />
    </>
  );
}
