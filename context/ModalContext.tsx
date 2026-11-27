"use client";
import React, { createContext, useContext, useState, useCallback } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTriangleExclamation,
  faCircleInfo,
  faCircleCheck,
  faTrash,
  faXmark,
} from "@fortawesome/free-solid-svg-icons";

export type ModalType = "danger" | "warning" | "info" | "success";

export interface ConfirmOptions {
  title?: string;
  message: string;
  description?: string;
  type?: ModalType;
  confirmText?: string;
  cancelText?: string;
  confirmIcon?: any;
}

export interface AlertOptions {
  title?: string;
  message: string;
  description?: string;
  type?: ModalType;
  buttonText?: string;
}

interface ModalContextType {
  confirm: (options: ConfirmOptions | string) => Promise<boolean>;
  alert: (options: AlertOptions | string) => Promise<void>;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    isAlert: boolean;
    title: string;
    message: string;
    description?: string;
    type: ModalType;
    confirmText: string;
    cancelText: string;
    resolve?: (val: boolean) => void;
  }>({
    isOpen: false,
    isAlert: false,
    title: "",
    message: "",
    type: "danger",
    confirmText: "Ya, Lanjutkan",
    cancelText: "Batal",
  });

  const confirm = useCallback((options: ConfirmOptions | string): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      const opts: ConfirmOptions =
        typeof options === "string" ? { message: options } : options;

      setModalState({
        isOpen: true,
        isAlert: false,
        title: opts.title || (opts.type === "danger" ? "Konfirmasi Hapus" : "Konfirmasi Tindakan"),
        message: opts.message,
        description: opts.description,
        type: opts.type || "danger",
        confirmText: opts.confirmText || (opts.type === "danger" ? "Ya, Hapus" : "Ya, Lanjutkan"),
        cancelText: opts.cancelText || "Batal",
        resolve,
      });
    });
  }, []);

  const alert = useCallback((options: AlertOptions | string): Promise<void> => {
    return new Promise<void>((resolve) => {
      const opts: AlertOptions =
        typeof options === "string" ? { message: options } : options;

      setModalState({
        isOpen: true,
        isAlert: true,
        title: opts.title || "Informasi Sistem",
        message: opts.message,
        description: opts.description,
        type: opts.type || "info",
        confirmText: opts.buttonText || "Mengerti",
        cancelText: "",
        resolve: () => resolve(),
      });
    });
  }, []);

  const handleConfirm = () => {
    if (modalState.resolve) modalState.resolve(true);
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const handleCancel = () => {
    if (modalState.resolve) modalState.resolve(false);
    setModalState((prev) => ({ ...prev, isOpen: false }));
  };

  const getTypeStyles = (type: ModalType) => {
    switch (type) {
      case "danger":
        return {
          icon: faTrash,
          iconBg: "bg-red-50 dark:bg-red-950/60 border-red-200 dark:border-red-900/60 text-red-600 dark:text-red-400",
          confirmBtn: "bg-red-600 hover:bg-red-700 text-white shadow-xs border border-red-600",
        };
      case "warning":
        return {
          icon: faTriangleExclamation,
          iconBg: "bg-amber-50 dark:bg-amber-950/60 border-amber-200 dark:border-amber-900/60 text-amber-600 dark:text-amber-400",
          confirmBtn: "bg-amber-600 hover:bg-amber-700 text-white shadow-xs border border-amber-600",
        };
      case "success":
        return {
          icon: faCircleCheck,
          iconBg: "bg-emerald-50 dark:bg-emerald-950/60 border-emerald-200 dark:border-emerald-900/60 text-[#0AB600] dark:text-[#0AB600]",
          confirmBtn: "bg-[#0AB600] hover:bg-[#166000] text-white shadow-xs border border-emerald-600",
        };
      default:
        return {
          icon: faCircleInfo,
          iconBg: "bg-blue-50 dark:bg-blue-950/60 border-blue-200 dark:border-blue-900/60 text-blue-600 dark:text-blue-400",
          confirmBtn: "bg-[#0AB600] hover:bg-[#166000] text-white shadow-xs border border-emerald-600",
        };
    }
  };

  const currentStyle = getTypeStyles(modalState.type);

  return (
    <ModalContext.Provider value={{ confirm, alert }}>
      {children}

      <AnimatePresence>
        {modalState.isOpen && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {/* Backdrop Blur Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={handleCancel}
              className="fixed inset-0 bg-slate-900/60 dark:bg-black/80 backdrop-blur-xs transition-opacity"
            />

            {/* Custom Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: "spring", duration: 0.25, bounce: 0.15 }}
              className="relative w-full max-w-md bg-white dark:bg-[#000000] border border-slate-200 dark:border-slate-800 rounded-3xl p-6 sm:p-7 shadow-2xl text-center z-10 my-auto"
            >
              {/* Close Icon Button */}
              <button
                onClick={handleCancel}
                className="absolute top-4 right-4 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Tutup Dialog"
              >
                <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
              </button>

              {/* Status Icon */}
              <div
                className={`w-14 h-14 rounded-2xl border flex items-center justify-center mx-auto mb-4 ${currentStyle.iconBg}`}
              >
                <FontAwesomeIcon icon={currentStyle.icon} className="w-6 h-6" />
              </div>

              {/* Title */}
              <h3 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white mb-2 tracking-tight">
                {modalState.title}
              </h3>

              {/* Message */}
              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-1">
                {modalState.message}
              </p>

              {modalState.description && (
                <p className="text-[11px] text-slate-400 dark:text-slate-500 mb-5 leading-relaxed">
                  {modalState.description}
                </p>
              )}

              {/* Action Buttons */}
              <div
                className={`mt-6 flex gap-3 items-center ${
                  modalState.isAlert ? "justify-center" : "flex-col-reverse sm:flex-row justify-end"
                }`}
              >
                {!modalState.isAlert && (
                  <button
                    onClick={handleCancel}
                    className="w-full sm:flex-1 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700/80 transition-colors cursor-pointer border border-slate-200 dark:border-slate-700"
                  >
                    {modalState.cancelText}
                  </button>
                )}

                <button
                  onClick={handleConfirm}
                  autoFocus
                  className={`w-full sm:flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition-colors cursor-pointer inline-flex items-center justify-center gap-2 ${currentStyle.confirmBtn}`}
                >
                  <span>{modalState.confirmText}</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ModalContext.Provider>
  );
}

export function useModal() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error("useModal must be used within a ModalProvider");
  }
  return context;
}
