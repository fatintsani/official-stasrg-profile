"use client";
import React from "react";
import Link from "next/link";

interface MarkdownRendererProps {
  content: string;
  isAssistant?: boolean;
}

// Known internal navigation paths
const KNOWN_ROUTES = [
  "/about",
  "/research",
  "/team",
  "/publications",
  "/news",
  "/programs",
  "/events",
  "/collaborate",
  "/contact",
  "/nara",
];

export default function MarkdownRenderer({ content, isAssistant = true }: MarkdownRendererProps) {
  if (!content) return null;

  // Split by code blocks first if any
  const blocks = splitIntoBlocks(content);

  return (
    <div className={`space-y-2 text-xs leading-relaxed ${isAssistant ? "text-slate-800 dark:text-slate-200" : "text-white"}`}>
      {blocks.map((block, idx) => {
        if (block.type === "codeblock") {
          return (
            <pre
              key={idx}
              className="p-2.5 my-1.5 bg-slate-900 text-slate-100 dark:bg-black/80 rounded-xl overflow-x-auto text-[11px] font-mono border border-slate-700/50"
            >
              <code>{block.text}</code>
            </pre>
          );
        }

        if (block.type === "heading") {
          return (
            <h4
              key={idx}
              className={`font-bold mt-2.5 mb-1 ${
                block.level === 1
                  ? "text-sm font-extrabold"
                  : block.level === 2
                  ? "text-[12.5px] font-extrabold"
                  : "text-xs font-bold"
              } ${isAssistant ? "text-slate-900 dark:text-white" : "text-white"}`}
            >
              {parseInline(block.text, isAssistant)}
            </h4>
          );
        }

        if (block.type === "list") {
          return (
            <ul key={idx} className="space-y-1 my-1 pl-1">
              {block.items.map((item, itemIdx) => (
                <li key={itemIdx} className="flex items-start gap-1.5 leading-relaxed">
                  <span className={`shrink-0 mt-0.5 select-none ${isAssistant ? "text-[#0AB600]" : "text-white/80"}`}>
                    {block.ordered ? `${itemIdx + 1}.` : "•"}
                  </span>
                  <span className="flex-1">{parseInline(item, isAssistant)}</span>
                </li>
              ))}
            </ul>
          );
        }

        if (block.type === "blockquote") {
          return (
            <blockquote
              key={idx}
              className={`pl-2.5 py-0.5 my-1.5 border-l-2 italic ${
                isAssistant
                  ? "border-[#0AB600] text-slate-600 dark:text-slate-300 bg-slate-200/40 dark:bg-slate-800/40"
                  : "border-white/60 text-white/90 bg-white/10"
              } rounded-r`}
            >
              {parseInline(block.text, isAssistant)}
            </blockquote>
          );
        }

        // Default paragraph
        return (
          <p key={idx} className="leading-relaxed">
            {parseInline(block.text, isAssistant)}
          </p>
        );
      })}
    </div>
  );
}

// Helper to partition markdown string into block structures
interface Block {
  type: "paragraph" | "heading" | "list" | "codeblock" | "blockquote";
  text: string;
  level?: number;
  ordered?: boolean;
  items: string[];
}

function splitIntoBlocks(text: string): Block[] {
  const lines = text.split("\n");
  const blocks: Block[] = [];
  let inCodeBlock = false;
  let codeBuffer: string[] = [];
  let listBuffer: { ordered: boolean; items: string[] } | null = null;

  const flushList = () => {
    if (listBuffer && listBuffer.items.length > 0) {
      blocks.push({
        type: "list",
        text: "",
        ordered: listBuffer.ordered,
        items: listBuffer.items,
      });
      listBuffer = null;
    }
  };

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    const trimmed = line.trim();

    // Check code blocks
    if (trimmed.startsWith("```")) {
      if (inCodeBlock) {
        blocks.push({
          type: "codeblock",
          text: codeBuffer.join("\n"),
          items: [],
        });
        codeBuffer = [];
        inCodeBlock = false;
      } else {
        flushList();
        inCodeBlock = true;
      }
      continue;
    }

    if (inCodeBlock) {
      codeBuffer.push(line);
      continue;
    }

    // Empty line separates blocks
    if (!trimmed) {
      flushList();
      continue;
    }

    // Blockquote
    if (trimmed.startsWith(">")) {
      flushList();
      blocks.push({
        type: "blockquote",
        text: trimmed.replace(/^>\s*/, ""),
        items: [],
      });
      continue;
    }

    // Headings (e.g. # Heading, ## Heading, ### Heading)
    const headingMatch = trimmed.match(/^(#{1,6})\s+(.*)$/);
    if (headingMatch) {
      flushList();
      blocks.push({
        type: "heading",
        level: headingMatch[1].length,
        text: headingMatch[2],
        items: [],
      });
      continue;
    }

    // Unordered List (- , * , • )
    const bulletMatch = trimmed.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      if (listBuffer && !listBuffer.ordered) {
        listBuffer.items.push(bulletMatch[1]);
      } else {
        flushList();
        listBuffer = { ordered: false, items: [bulletMatch[1]] };
      }
      continue;
    }

    // Ordered List (1. , 2. )
    const numMatch = trimmed.match(/^\d+\.\s+(.*)$/);
    if (numMatch) {
      if (listBuffer && listBuffer.ordered) {
        listBuffer.items.push(numMatch[1]);
      } else {
        flushList();
        listBuffer = { ordered: true, items: [numMatch[1]] };
      }
      continue;
    }

    // If we're inside a list and have an indented line, append to last list item
    if (listBuffer && (line.startsWith("  ") || line.startsWith("\t"))) {
      if (listBuffer.items.length > 0) {
        listBuffer.items[listBuffer.items.length - 1] += ` ${trimmed}`;
      }
      continue;
    }

    // Regular paragraph line
    flushList();
    blocks.push({
      type: "paragraph",
      text: trimmed,
      items: [],
    });
  }

  flushList();
  if (inCodeBlock && codeBuffer.length > 0) {
    blocks.push({
      type: "codeblock",
      text: codeBuffer.join("\n"),
      items: [],
    });
  }

  return blocks;
}

// Inline parser for bold, italic, inline code, links, and route mentions
function parseInline(raw: string, isAssistant: boolean): React.ReactNode[] {
  if (!raw) return [];

  // Tokenize regex patterns
  // 1. Links: [text](url)
  // 2. Bold + Italic: ***text*** or ___text___
  // 3. Bold: **text** or __text__
  // 4. Italic: *text* or _text_
  // 5. Code: `text`
  // 6. Internal Route: (/about, /research, etc.)
  const regex = /(\*\*\*.*?\*\*\*|___.*?___|\*\*.*?\*\*|__.*?__|\*.*?\*|_.*?_|`.*?`|\[.*?\]\(.*?\)|\/(?:about|research|team|publications|news|programs|events|collaborate|contact|nara)\b)/g;

  const parts = raw.split(regex);
  const elements: React.ReactNode[] = [];

  for (let i = 0; i < parts.length; i++) {
    const part = parts[i];
    if (!part) continue;

    // 1. Markdown link: [text](url)
    const linkMatch = part.match(/^\[(.*?)\]\((.*?)\)$/);
    if (linkMatch) {
      const linkText = linkMatch[1];
      const linkUrl = linkMatch[2];
      const isInternal = linkUrl.startsWith("/");
      elements.push(
        isInternal ? (
          <Link
            key={i}
            href={linkUrl}
            className={`font-semibold underline underline-offset-2 transition-opacity ${
              isAssistant ? "text-[#0AB600] dark:text-[#38e02d] hover:opacity-80" : "text-white font-bold underline"
            }`}
          >
            {linkText}
          </Link>
        ) : (
          <a
            key={i}
            href={linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`font-semibold underline underline-offset-2 transition-opacity ${
              isAssistant ? "text-[#0AB600] dark:text-[#38e02d] hover:opacity-80" : "text-white font-bold underline"
            }`}
          >
            {linkText}
          </a>
        )
      );
      continue;
    }

    // 2. Bold + Italic: ***text*** or ___text___
    if (
      (part.startsWith("***") && part.endsWith("***") && part.length >= 6) ||
      (part.startsWith("___") && part.endsWith("___") && part.length >= 6)
    ) {
      const inner = part.slice(3, -3);
      elements.push(
        <strong key={i} className={`font-bold italic ${isAssistant ? "text-slate-900 dark:text-white" : "text-white"}`}>
          {inner}
        </strong>
      );
      continue;
    }

    // 3. Bold: **text** or __text__
    if (
      (part.startsWith("**") && part.endsWith("**") && part.length >= 4) ||
      (part.startsWith("__") && part.endsWith("__") && part.length >= 4)
    ) {
      const inner = part.slice(2, -2);
      elements.push(
        <strong key={i} className={`font-bold ${isAssistant ? "text-slate-900 dark:text-white" : "text-white font-extrabold"}`}>
          {inner}
        </strong>
      );
      continue;
    }

    // 4. Italic: *text* or _text_ (exclude lone * or bullets)
    if (
      (part.startsWith("*") && part.endsWith("*") && part.length >= 2 && !part.includes("**")) ||
      (part.startsWith("_") && part.endsWith("_") && part.length >= 2 && !part.includes("__"))
    ) {
      const inner = part.slice(1, -1);
      elements.push(
        <em key={i} className={`italic ${isAssistant ? "text-slate-700 dark:text-slate-300" : "text-white/90"}`}>
          {inner}
        </em>
      );
      continue;
    }

    // 5. Inline Code: `text`
    if (part.startsWith("`") && part.endsWith("`") && part.length >= 2) {
      const inner = part.slice(1, -1);
      elements.push(
        <code
          key={i}
          className={`px-1.5 py-0.5 rounded font-mono text-[10.5px] ${
            isAssistant
              ? "bg-slate-200 dark:bg-slate-800 text-[#0AB600] dark:text-[#38e02d] border border-slate-300 dark:border-slate-700"
              : "bg-black/25 text-white border border-white/20"
          }`}
        >
          {inner}
        </code>
      );
      continue;
    }

    // 6. Direct internal routes (e.g. /collaborate, /about, /research)
    if (KNOWN_ROUTES.includes(part)) {
      elements.push(
        <Link
          key={i}
          href={part}
          className={`inline-flex items-center px-1.5 py-0.2 mx-0.5 rounded font-bold text-[10.5px] transition-all ${
            isAssistant
              ? "bg-[#0AB600]/10 dark:bg-[#0AB600]/20 text-[#0AB600] dark:text-[#38e02d] hover:bg-[#0AB600]/20 border border-[#0AB600]/30"
              : "bg-white/20 text-white hover:bg-white/30 border border-white/40"
          }`}
        >
          {part}
        </Link>
      );
      continue;
    }

    // Plain text
    elements.push(part);
  }

  return elements;
}
