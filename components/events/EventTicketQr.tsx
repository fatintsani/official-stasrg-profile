"use client";

import React, { useEffect, useState } from "react";
import QRCode from "qrcode";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faQrcode } from "@fortawesome/free-solid-svg-icons";
import { MorphingInfinity } from "@/components/ui/morphing-infinity";

interface EventTicketQrProps {
  value: string;
  size?: number;
  className?: string;
  darkColor?: string;
  lightColor?: string;
}

export default function EventTicketQr({
  value,
  size = 180,
  className = "",
  darkColor = "#000000",
  lightColor = "#FFFFFF",
}: EventTicketQrProps) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let isMounted = true;

    if (!value) {
      setDataUrl(null);
      return;
    }

    QRCode.toDataURL(value, {
      width: size * 2, // Higher density for crisp rendering
      margin: 1,
      color: {
        dark: darkColor,
        light: lightColor,
      },
      errorCorrectionLevel: "H",
    })
      .then((url) => {
        if (isMounted) {
          setDataUrl(url);
          setHasError(false);
        }
      })
      .catch((err) => {
        console.error("QR Code Generation Error:", err);
        if (isMounted) {
          setHasError(true);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [value, size, darkColor, lightColor]);

  if (hasError) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 p-2 text-center text-xs ${className}`}
      >
        <FontAwesomeIcon icon={faQrcode} className="w-6 h-6 mb-1 text-slate-400" />
        <span>Gagal memuat QR</span>
      </div>
    );
  }

  if (!dataUrl) {
    return (
      <div
        style={{ width: size, height: size }}
        className={`flex items-center justify-center bg-slate-100 dark:bg-slate-800 rounded-xl ${className}`}
      >
        <MorphingInfinity className="w-8 h-8 text-[#0AB600]" />
      </div>
    );
  }

  return (
    <div className={`relative inline-block ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={dataUrl}
        alt={`QR Code ${value}`}
        width={size}
        height={size}
        className="rounded-xl border border-slate-200/80 dark:border-slate-700/80 shadow-xs bg-white p-1.5"
      />
    </div>
  );
}
