"use client";

import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronLeft,
  faChevronRight,
  faAnglesLeft,
  faAnglesRight,
} from "@fortawesome/free-solid-svg-icons";
import CustomSelect from "@/components/elements/CustomSelect";

export interface TablePaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (size: number) => void;
  pageSizeOptions?: number[];
  itemLabel?: string;
  className?: string;
}

export default function TablePagination({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [5, 10, 20, 50],
  itemLabel = "data",
  className = "",
}: TablePaginationProps) {
  if (totalItems === 0) return null;

  const validTotalPages = Math.max(1, totalPages);
  const validCurrentPage = Math.min(Math.max(1, currentPage), validTotalPages);

  const startItem = (validCurrentPage - 1) * pageSize + 1;
  const endItem = Math.min(validCurrentPage * pageSize, totalItems);

  // Generate pagination buttons with ellipsis
  const getPageNumbers = () => {
    const pages: (number | string)[] = [];
    if (validTotalPages <= 7) {
      for (let i = 1; i <= validTotalPages; i++) {
        pages.push(i);
      }
    } else {
      if (validCurrentPage <= 4) {
        pages.push(1, 2, 3, 4, 5, "...", validTotalPages);
      } else if (validCurrentPage >= validTotalPages - 3) {
        pages.push(
          1,
          "...",
          validTotalPages - 4,
          validTotalPages - 3,
          validTotalPages - 2,
          validTotalPages - 1,
          validTotalPages
        );
      } else {
        pages.push(
          1,
          "...",
          validCurrentPage - 1,
          validCurrentPage,
          validCurrentPage + 1,
          "...",
          validTotalPages
        );
      }
    }
    return pages;
  };

  return (
    <div
      className={`flex flex-col md:flex-row items-center justify-between gap-4 px-6 py-4 bg-white dark:bg-[#000000] border-t border-black/5 dark:border-white/5 dark:border-white/10 ${className}`}
    >
      {/* Left: Summary text with exact format requested */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-[#000000]/70 dark:text-[#FFFFFF]/70">
        <span>
          Menampilkan <strong className="text-[#000000] dark:text-[#FFFFFF] font-bold">{startItem}</strong> -{" "}
          <strong className="text-[#000000] dark:text-[#FFFFFF] font-bold">{endItem}</strong> dari total{" "}
          <strong className="text-[#0AB600] font-bold">{totalItems}</strong> {itemLabel}
        </span>
        <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[11px] font-bold bg-black/5 dark:bg-white/5 text-[#000000]/80 dark:text-[#FFFFFF]/80 border border-black/10 dark:border-white/10">
          Halaman {validCurrentPage} dari {validTotalPages}
        </span>
      </div>

      {/* Right: Controls & Page Buttons */}
      <div className="flex flex-wrap items-center gap-3">
        {/* Optional Page Size Selector */}
        {onPageSizeChange && (
          <div className="flex items-center gap-1.5 text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
            <span className="hidden lg:inline text-[11px]">Tampilkan:</span>
            <CustomSelect
              value={pageSize}
              onChange={(val) => onPageSizeChange(Number(val))}
              options={pageSizeOptions.map((opt) => ({
                value: opt,
                label: `${opt} / hal`,
              }))}
              variant="compact"
            />
          </div>
        )}

        {/* Navigation Buttons */}
        <div className="flex items-center gap-1">
          {/* First Page */}
          <button
            onClick={() => onPageChange(1)}
            disabled={validCurrentPage === 1}
            title="Halaman Pertama"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-xs border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FontAwesomeIcon icon={faAnglesLeft} className="w-3 h-3" />
          </button>

          {/* Previous Page */}
          <button
            onClick={() => onPageChange(validCurrentPage - 1)}
            disabled={validCurrentPage === 1}
            title="Halaman Sebelumnya"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-xs border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FontAwesomeIcon icon={faChevronLeft} className="w-3 h-3" />
          </button>

          {/* Numbered Page Buttons */}
          <div className="flex items-center gap-1 px-1">
            {getPageNumbers().map((p, idx) => {
              if (p === "...") {
                return (
                  <span
                    key={`ellipsis-${idx}`}
                    className="w-6 text-center text-xs text-[#000000]/40 dark:text-[#FFFFFF]/40 font-bold select-none"
                  >
                    ...
                  </span>
                );
              }

              const pageNum = Number(p);
              const isActive = pageNum === validCurrentPage;

              return (
                <button
                  key={pageNum}
                  onClick={() => onPageChange(pageNum)}
                  className={`w-8 h-8 flex items-center justify-center rounded-xl text-xs font-bold transition-all ${
                    isActive
                      ? "bg-[#0AB600] text-white shadow-sm shadow-[#0AB600]/30 border border-[#0AB600]"
                      : "border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5"
                  }`}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>

          {/* Next Page */}
          <button
            onClick={() => onPageChange(validCurrentPage + 1)}
            disabled={validCurrentPage === validTotalPages}
            title="Halaman Selanjutnya"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-xs border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FontAwesomeIcon icon={faChevronRight} className="w-3 h-3" />
          </button>

          {/* Last Page */}
          <button
            onClick={() => onPageChange(validTotalPages)}
            disabled={validCurrentPage === validTotalPages}
            title="Halaman Terakhir"
            className="w-8 h-8 flex items-center justify-center rounded-xl text-xs border border-black/10 dark:border-white/10 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] hover:bg-black/5 dark:hover:bg-white/5 disabled:opacity-30 disabled:cursor-not-allowed transition-all"
          >
            <FontAwesomeIcon icon={faAnglesRight} className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
