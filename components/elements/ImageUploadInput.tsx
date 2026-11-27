"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faUpload,
  faImage,
  faTrash,
  faSpinner,
  faLink,
  faCheckCircle,
} from "@fortawesome/free-solid-svg-icons";

import { useModal } from "@/context/ModalContext";

interface ImageUploadInputProps {
  label: string;
  required?: boolean;
  value: string;
  onChange: (url: string) => void;
  helperText?: string;
  placeholderText?: string;
}

export default function ImageUploadInput({
  label,
  required = false,
  value,
  onChange,
  helperText = "Format didukung: PNG, JPG, JPEG, WEBP, SVG (Maks. 5MB)",
  placeholderText = "Klik untuk pilih berkas gambar atau seret gambar ke sini",
}: ImageUploadInputProps) {
  const { alert } = useModal();
  const [isUploading, setIsUploading] = useState(false);
  const [isDragOver, setIsDragOver] = useState(false);
  const [showUrlInput, setShowUrlInput] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (file: File | null) => {
    if (!file) return;

    // Validate size (e.g. max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      alert({
        title: "Ukuran Gambar Terlalu Besar",
        message: "Ukuran gambar melebihi batas 10MB.",
        type: "warning",
      });
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.success && data.url) {
        onChange(data.url);
      } else {
        // Fallback to base64 Data URL if server upload fails
        const reader = new FileReader();
        reader.onload = () => {
          if (reader.result && typeof reader.result === "string") {
            onChange(reader.result);
          }
        };
        reader.readAsDataURL(file);
      }
    } catch {
      // Fallback to base64 Data URL
      const reader = new FileReader();
      reader.onload = () => {
        if (reader.result && typeof reader.result === "string") {
          onChange(reader.result);
        }
      };
      reader.readAsDataURL(file);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileChange(e.dataTransfer.files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between">
        <label className="text-xs font-bold text-slate-700 dark:text-slate-300">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
        <button
          type="button"
          onClick={() => setShowUrlInput(!showUrlInput)}
          className="text-[11px] font-semibold text-slate-400 hover:text-[#0AB600] dark:hover:text-[#0AB600] transition-colors flex items-center gap-1 cursor-pointer"
        >
          <FontAwesomeIcon icon={faLink} className="w-2.5 h-2.5" />
          <span>{showUrlInput ? "Gunakan Unggah Berkas" : "Gunakan Tautan URL"}</span>
        </button>
      </div>

      {showUrlInput ? (
        <div>
          <input
            type="text"
            required={required}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="https://contoh.com/gambar.png"
            className="w-full px-3.5 py-2.5 text-xs rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white focus:outline-none focus:border-[#0AB600]"
          />
        </div>
      ) : (
        <div>
          {value ? (
            /* Preview Container */
            <div className="flex items-center gap-4 p-3 bg-slate-50 dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div className="relative w-16 h-16 rounded-xl overflow-hidden bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shrink-0 flex items-center justify-center p-1">
                <img
                  src={value}
                  alt="Preview"
                  className="w-full h-full object-contain"
                />
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5 truncate">
                  <FontAwesomeIcon icon={faCheckCircle} className="text-[#0AB600] text-xs shrink-0" />
                  <span className="truncate">Gambar Terpasang</span>
                </p>
                <p className="text-[10px] text-slate-400 truncate mt-0.5">{value}</p>
                <div className="flex items-center gap-2 mt-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={isUploading}
                    className="px-2.5 py-1 text-[11px] font-bold bg-[#FFFFFF] dark:bg-emerald-950/60 text-[#0AB600] dark:text-[#0AB600] rounded-lg border border-emerald-200 dark:border-emerald-800 hover:bg-[#0AB600] hover:text-white transition-colors cursor-pointer"
                  >
                    {isUploading ? "Mengunggah..." : "Ganti Gambar"}
                  </button>
                  <button
                    type="button"
                    onClick={() => onChange("")}
                    className="p-1 text-[11px] text-red-500 hover:text-red-700 dark:hover:text-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer"
                    title="Hapus gambar"
                  >
                    <FontAwesomeIcon icon={faTrash} />
                  </button>
                </div>
              </div>
            </div>
          ) : (
            /* Upload Drop Area */
            <div
              onDrop={handleDrop}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-2xl p-5 text-center cursor-pointer transition-all flex flex-col items-center justify-center gap-2 ${
                isDragOver
                  ? "border-[#0AB600] bg-emerald-50/50 dark:bg-emerald-950/30"
                  : "border-slate-300 dark:border-slate-700 bg-slate-50/60 dark:bg-slate-900/50 hover:bg-slate-100 dark:hover:bg-slate-900 hover:border-[#0AB600]"
              }`}
            >
              {isUploading ? (
                <div className="py-2">
                  <FontAwesomeIcon icon={faSpinner} className="w-6 h-6 text-[#0AB600] animate-spin mb-2" />
                  <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                    Mengunggah dan memproses gambar...
                  </p>
                </div>
              ) : (
                <>
                  <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-950/60 text-[#0AB600] dark:text-[#0AB600] flex items-center justify-center">
                    <FontAwesomeIcon icon={faUpload} className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-800 dark:text-slate-200">
                      {placeholderText}
                    </p>
                    <p className="text-[10px] text-slate-400 mt-0.5">{helperText}</p>
                  </div>
                </>
              )}
            </div>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              if (e.target.files && e.target.files[0]) {
                handleFileChange(e.target.files[0]);
              }
            }}
            className="hidden"
          />
        </div>
      )}
    </div>
  );
}
