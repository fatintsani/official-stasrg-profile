"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBold,
  faItalic,
  faUnderline,
  faStrikethrough,
  faListUl,
  faListOl,
  faQuoteLeft,
  faLink,
  faAlignLeft,
  faAlignCenter,
  faAlignRight,
  faRotateLeft,
  faRotateRight,
  faEraser,
  faCode,
  faHeading,
  faUnlink,
} from "@fortawesome/free-solid-svg-icons";

interface RichTextEditorProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  minHeight?: string;
  className?: string;
  disabled?: boolean;
  label?: string;
  required?: boolean;
  helperText?: string;
}

export default function RichTextEditor({
  value,
  onChange,
  placeholder = "Tulis konten di sini...",
  minHeight = "140px",
  className = "",
  disabled = false,
  label,
  required = false,
  helperText,
}: RichTextEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [isSourceMode, setIsSourceMode] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const [showHeadingMenu, setShowHeadingMenu] = useState(false);
  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");
  const savedSelection = useRef<Range | null>(null);

  // Sync internal editor innerHTML with external value only when not actively focused or if different
  useEffect(() => {
    if (editorRef.current && !isSourceMode) {
      const currentHtml = editorRef.current.innerHTML;
      if (value !== currentHtml && document.activeElement !== editorRef.current) {
        editorRef.current.innerHTML = value || "";
      }
    }
  }, [value, isSourceMode]);

  // Handle content changes
  const handleInput = useCallback(() => {
    if (editorRef.current) {
      const html = editorRef.current.innerHTML;
      // If empty or only a single br/empty p, normalize to empty string
      if (html === "<p><br></p>" || html === "<br>" || html.trim() === "") {
        onChange("");
      } else {
        onChange(html);
      }
    }
  }, [onChange]);

  // Save current selection before opening modal
  const saveSelection = () => {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0) {
      savedSelection.current = sel.getRangeAt(0).cloneRange();
    }
  };

  const restoreSelection = () => {
    if (savedSelection.current) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedSelection.current);
      }
    }
  };

  // Execute formatting command
  const executeCommand = (command: string, arg: string | undefined = undefined) => {
    if (disabled || isSourceMode) return;
    if (editorRef.current) {
      editorRef.current.focus();
    }
    document.execCommand(command, false, arg);
    handleInput();
  };

  // Open link modal
  const openLinkDialog = () => {
    saveSelection();
    const sel = window.getSelection();
    const selectedText = sel ? sel.toString() : "";
    setLinkText(selectedText);
    setLinkUrl("");
    setShowLinkModal(true);
  };

  // Insert Link
  const applyLink = () => {
    setShowLinkModal(false);
    if (!linkUrl) return;
    restoreSelection();
    if (editorRef.current) {
      editorRef.current.focus();
    }
    const cleanUrl = linkUrl.startsWith("http://") || linkUrl.startsWith("https://") || linkUrl.startsWith("mailto:")
      ? linkUrl
      : `https://${linkUrl}`;

    if (linkText && savedSelection.current && savedSelection.current.collapsed) {
      document.execCommand("insertHTML", false, `<a href="${cleanUrl}" target="_blank" rel="noopener noreferrer">${linkText}</a>`);
    } else {
      document.execCommand("createLink", false, cleanUrl);
    }
    handleInput();
  };

  // Remove Link
  const removeLink = () => {
    executeCommand("unlink");
  };

  // Format block
  const formatBlock = (tag: string) => {
    executeCommand("formatBlock", `<${tag}>`);
    setShowHeadingMenu(false);
  };

  // Calculate word & character count
  const textContent = value.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const charCount = textContent ? textContent.length : 0;
  const wordCount = textContent ? textContent.split(" ").filter(Boolean).length : 0;

  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <div className="flex items-center justify-between">
          <label className="block text-xs font-semibold text-[#000000]/80 dark:text-[#FFFFFF]/80">
            {label} {required && <span className="text-[#0AB600]">*</span>}
          </label>
          <span className="text-[10px] font-medium text-[#000000]/40 dark:text-[#FFFFFF]/40">
            {wordCount} kata &bull; {charCount} karakter
          </span>
        </div>
      )}

      <div
        className={`rounded-2xl border transition-all overflow-hidden bg-white dark:bg-[#000000] ${
          isFocused
            ? "border-[#0AB600] ring-2 ring-[#0AB600]/10 shadow-sm"
            : "border-black/10 dark:border-white/10 hover:border-black/20 dark:hover:border-white/20"
        } ${disabled ? "opacity-60 cursor-not-allowed" : ""}`}
      >
        {/* TOOLBAR */}
        <div className="flex flex-wrap items-center gap-1 p-1.5 bg-black/3 dark:bg-white/3 border-b border-black/10 dark:border-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70">
          {/* Text Styling */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("bold");
              }}
              title="Tebal (Bold) - Ctrl+B"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faBold} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("italic");
              }}
              title="Miring (Italic) - Ctrl+I"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faItalic} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("underline");
              }}
              title="Garis Bawah (Underline) - Ctrl+U"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faUnderline} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("strikeThrough");
              }}
              title="Coret (Strikethrough)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faStrikethrough} className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Heading Dropdown */}
          <div className="relative pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                setShowHeadingMenu(!showHeadingMenu);
              }}
              title="Format Judul / Paragraf"
              className="h-7 px-2 flex items-center gap-1.5 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs font-semibold disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faHeading} className="w-3 h-3 text-[#0AB600]" />
              <span className="text-[11px]">Format</span>
            </button>

            {showHeadingMenu && (
              <div className="absolute top-full left-0 mt-1 w-36 bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-xl shadow-xl py-1 z-30 space-y-0.5">
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    formatBlock("p");
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs hover:bg-black/5 dark:hover:bg-white/5 text-[#000000] dark:text-[#FFFFFF] cursor-pointer"
                >
                  Paragraf Biasa
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    formatBlock("h2");
                  }}
                  className="w-full text-left px-3 py-1.5 text-sm font-bold hover:bg-black/5 dark:hover:bg-white/5 text-[#000000] dark:text-[#FFFFFF] cursor-pointer"
                >
                  Judul Besar (H2)
                </button>
                <button
                  type="button"
                  onMouseDown={(e) => {
                    e.preventDefault();
                    formatBlock("h3");
                  }}
                  className="w-full text-left px-3 py-1.5 text-xs font-bold hover:bg-black/5 dark:hover:bg-white/5 text-[#000000] dark:text-[#FFFFFF] cursor-pointer"
                >
                  Subjudul (H3)
                </button>
              </div>
            )}
          </div>

          {/* Lists & Quotes */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("insertUnorderedList");
              }}
              title="Daftar Poin (Bullet List)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faListUl} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("insertOrderedList");
              }}
              title="Daftar Nomor (Numbered List)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faListOl} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                formatBlock("blockquote");
              }}
              title="Kutipan (Quote)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faQuoteLeft} className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Alignment */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("justifyLeft");
              }}
              title="Rata Kiri"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faAlignLeft} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("justifyCenter");
              }}
              title="Rata Tengah"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faAlignCenter} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("justifyRight");
              }}
              title="Rata Kanan"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faAlignRight} className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Link & Clear */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                openLinkDialog();
              }}
              title="Sisipkan Tautan (Link)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faLink} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                removeLink();
              }}
              title="Hapus Tautan"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-red-500 transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faUnlink} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("removeFormat");
              }}
              title="Hapus Format (Clear Formatting)"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faEraser} className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Undo / Redo */}
          <div className="flex items-center gap-0.5 pr-1.5 border-r border-black/10 dark:border-white/10">
            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("undo");
              }}
              title="Urungkan (Undo) - Ctrl+Z"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faRotateLeft} className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={disabled || isSourceMode}
              onMouseDown={(e) => {
                e.preventDefault();
                executeCommand("redo");
              }}
              title="Ulangi (Redo) - Ctrl+Y"
              className="w-7 h-7 flex items-center justify-center rounded-lg hover:bg-black/10 dark:hover:bg-white/10 hover:text-[#0AB600] transition cursor-pointer text-xs disabled:opacity-40"
            >
              <FontAwesomeIcon icon={faRotateRight} className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Source Code Toggle */}
          <div className="ml-auto">
            <button
              type="button"
              disabled={disabled}
              onClick={() => setIsSourceMode(!isSourceMode)}
              title={isSourceMode ? "Beralih ke Visual Rich Text" : "Lihat / Edit Kode HTML"}
              className={`h-7 px-2 flex items-center gap-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                isSourceMode
                  ? "bg-[#0AB600] text-white"
                  : "hover:bg-black/10 dark:hover:bg-white/10 text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:text-[#0AB600]"
              }`}
            >
              <FontAwesomeIcon icon={faCode} className="w-3 h-3" />
              <span className="text-[11px]">{isSourceMode ? "Visual" : "HTML"}</span>
            </button>
          </div>
        </div>

        {/* EDITOR BODY */}
        <div className="relative">
          {isSourceMode ? (
            <textarea
              value={value}
              onChange={(e) => onChange(e.target.value)}
              disabled={disabled}
              placeholder="<html> kode sumber HTML..."
              style={{ minHeight }}
              className="w-full p-4 font-mono text-xs text-[#000000] dark:text-[#FFFFFF] bg-black/2 dark:bg-white/2 focus:outline-none resize-y"
            />
          ) : (
            <div
              ref={editorRef}
              contentEditable={!disabled}
              onInput={handleInput}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{ minHeight }}
              data-placeholder={placeholder}
              className={`rich-text-content w-full p-4 text-sm text-[#000000] dark:text-[#FFFFFF] bg-transparent focus:outline-none overflow-y-auto leading-relaxed ${
                !value || value === "<p><br></p>" || value === "<br>" ? "empty-editor" : ""
              }`}
            />
          )}
        </div>
      </div>

      {helperText && (
        <p className="text-[11px] text-[#000000]/60 dark:text-[#FFFFFF]/60">
          {helperText}
        </p>
      )}

      {/* Link Insertion Modal */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
          <div className="bg-white dark:bg-[#111111] border border-black/10 dark:border-white/10 rounded-3xl p-6 w-full max-w-md shadow-2xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-black/10 dark:border-white/10">
              <h4 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF] flex items-center gap-2">
                <FontAwesomeIcon icon={faLink} className="text-[#0AB600]" />
                <span>Sisipkan Tautan (Link)</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="text-xs text-[#000000]/50 dark:text-[#FFFFFF]/50 hover:text-black dark:hover:text-white"
              >
                Tutup
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1">
                  Teks Tampilan
                </label>
                <input
                  type="text"
                  value={linkText}
                  onChange={(e) => setLinkText(e.target.value)}
                  placeholder="misal: Kunjungi Website Riset"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 mb-1">
                  URL Tujuan (Web/Email) <span className="text-[#0AB600]">*</span>
                </label>
                <input
                  type="text"
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="https://stas-rg.telkomuniversity.ac.id"
                  className="w-full px-3.5 py-2 text-xs rounded-xl bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 text-[#000000] dark:text-[#FFFFFF] focus:outline-none focus:border-[#0AB600]"
                />
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-3 border-t border-black/10 dark:border-white/10">
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 text-xs font-semibold text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-xl transition"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={applyLink}
                disabled={!linkUrl.trim()}
                className="px-4 py-2 text-xs font-bold text-white bg-[#0AB600] hover:bg-[#166000] rounded-xl transition disabled:opacity-50"
              >
                Pasang Tautan
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
