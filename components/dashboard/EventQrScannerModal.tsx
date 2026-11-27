"use client";

import React, { useState, useEffect, useRef, useCallback } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faCamera,
  faKeyboard,
  faCheckCircle,
  faExclamationTriangle,
  faTimesCircle,
  faSpinner,
  faRotateRight,
  faTicket,
  faUser,
  faBuilding,
  faCalendarDays,
  faClock,
  faVolumeHigh,
  faVolumeXmark,
  faUpload,
  faListCheck,
} from "@fortawesome/free-solid-svg-icons";
import { Html5Qrcode, Html5QrcodeSupportedFormats } from "html5-qrcode";

export interface EventOption {
  id: string;
  title: string;
  category?: string;
  eventDate?: string;
}

export interface CheckInResult {
  status: "SUCCESS" | "ALREADY_ATTENDED" | "ERROR" | "CANCELLED";
  message: string;
  ticketCode: string;
  attendee?: {
    id: string;
    fullName: string;
    email: string;
    phone: string;
    institution: string;
    occupation?: string | null;
    identityNumber?: string | null;
    status: string;
    registeredAt: string;
    event?: {
      id: string;
      title: string;
      category: string;
      eventDate: string;
      location: string;
    };
  };
  timestamp: Date;
}

interface EventQrScannerModalProps {
  initialEventId?: string;
  eventsList?: EventOption[];
  onClose: () => void;
  onParticipantCheckedIn?: (participantId: string, newStatus: string) => void;
}

export default function EventQrScannerModal({
  initialEventId,
  eventsList = [],
  onClose,
  onParticipantCheckedIn,
}: EventQrScannerModalProps) {
  const [selectedEventId, setSelectedEventId] = useState<string>(initialEventId || "ALL");
  const [scanMode, setScanMode] = useState<"CAMERA" | "MANUAL" | "FILE">("CAMERA");
  const [manualCode, setManualCode] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);

  // Scanner states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [availableCameras, setAvailableCameras] = useState<Array<{ id: string; label: string }>>([]);
  const [selectedCameraId, setSelectedCameraId] = useState<string>("");

  // Scan Results history
  const [currentResult, setCurrentResult] = useState<CheckInResult | null>(null);
  const [recentCheckIns, setRecentCheckIns] = useState<CheckInResult[]>([]);

  // Refs for Scanner
  const qrScannerRef = useRef<Html5Qrcode | null>(null);
  const isScanningRef = useRef(false);
  const lastScannedCodeRef = useRef<{ code: string; time: number } | null>(null);
  const scannerContainerId = "stas-qr-reader-viewfinder";

  // Synthesized Sound Effects (AudioContext)
  const playSound = useCallback((type: "success" | "warning" | "error") => {
    if (!soundEnabled || typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();

      if (type === "success") {
        // High pleasant ding chord
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();

        osc1.type = "sine";
        osc1.frequency.setValueAtTime(587.33, ctx.currentTime); // D5
        osc1.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.15); // A5

        osc2.type = "triangle";
        osc2.frequency.setValueAtTime(880, ctx.currentTime);
        osc2.frequency.exponentialRampToValueAtTime(1174.66, ctx.currentTime + 0.15); // D6

        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);

        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);

        osc1.start();
        osc2.start();
        osc1.stop(ctx.currentTime + 0.4);
        osc2.stop(ctx.currentTime + 0.4);
      } else if (type === "warning") {
        // Double mid tone
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(440, ctx.currentTime);
        osc.frequency.setValueAtTime(440, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.12, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      } else {
        // Low error buzz
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(150, ctx.currentTime);
        osc.frequency.linearRampToValueAtTime(100, ctx.currentTime + 0.25);
        gain.gain.setValueAtTime(0.2, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.3);
      }
    } catch {
      // Audio context might be restricted before user interaction
    }
  }, [soundEnabled]);

  // Execute Check-in API
  const performCheckIn = useCallback(async (rawCode: string) => {
    if (!rawCode || isProcessing) return;

    const ticketCode = rawCode.trim().toUpperCase();
    setIsProcessing(true);

    try {
      const res = await fetch("/api/events/check-in", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ticketCode,
          eventId: selectedEventId === "ALL" ? undefined : selectedEventId,
        }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        if (data.alreadyAttended) {
          playSound("warning");
          const result: CheckInResult = {
            status: "ALREADY_ATTENDED",
            message: data.message || "Peserta ini sudah melakukan presensi sebelumnya.",
            ticketCode,
            attendee: data.data,
            timestamp: new Date(),
          };
          setCurrentResult(result);
        } else {
          playSound("success");
          const result: CheckInResult = {
            status: "SUCCESS",
            message: data.message || "Presensi Berhasil Diterima!",
            ticketCode,
            attendee: data.data,
            timestamp: new Date(),
          };
          setCurrentResult(result);
          setRecentCheckIns((prev) => [result, ...prev.slice(0, 19)]);
          if (onParticipantCheckedIn && data.data?.id) {
            onParticipantCheckedIn(data.data.id, "ATTENDED");
          }
        }
      } else {
        playSound("error");
        const result: CheckInResult = {
          status: data.isCancelled ? "CANCELLED" : "ERROR",
          message: data.error || "Gagal memproses tiket. Pastikan tiket terdaftar.",
          ticketCode,
          attendee: data.data,
          timestamp: new Date(),
        };
        setCurrentResult(result);
      }
    } catch (err) {
      playSound("error");
      setCurrentResult({
        status: "ERROR",
        message: "Koneksi ke server gagal. Periksa jaringan Anda.",
        ticketCode,
        timestamp: new Date(),
      });
    } finally {
      setIsProcessing(false);
    }
  }, [isProcessing, selectedEventId, playSound, onParticipantCheckedIn]);

  // Start Camera
  const startCamera = useCallback(async (cameraId?: string) => {
    setCameraError(null);
    try {
      if (!qrScannerRef.current) {
        qrScannerRef.current = new Html5Qrcode(scannerContainerId, {
          formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
          verbose: false,
        });
      }

      // Check available cameras if none
      if (availableCameras.length === 0) {
        const devices = await Html5Qrcode.getCameras();
        if (devices && devices.length > 0) {
          setAvailableCameras(devices);
          if (!cameraId) {
            // Prefer back camera if found
            const backCam = devices.find((d) =>
              d.label.toLowerCase().includes("back") || d.label.toLowerCase().includes("rear") || d.label.toLowerCase().includes("belakang")
            );
            cameraId = backCam ? backCam.id : devices[0].id;
            setSelectedCameraId(cameraId);
          }
        }
      }

      const activeCamId = cameraId || selectedCameraId;
      const cameraConfig = activeCamId ? { deviceId: { exact: activeCamId } } : { facingMode: "environment" };

      if (isScanningRef.current) {
        await qrScannerRef.current.stop();
        isScanningRef.current = false;
      }

      await qrScannerRef.current.start(
        cameraConfig,
        {
          fps: 12,
          qrbox: { width: 220, height: 220 },
          aspectRatio: 1.0,
        },
        (decodedText) => {
          // Debounce same code within 3 seconds
          const now = Date.now();
          if (
            lastScannedCodeRef.current &&
            lastScannedCodeRef.current.code === decodedText &&
            now - lastScannedCodeRef.current.time < 3000
          ) {
            return;
          }
          lastScannedCodeRef.current = { code: decodedText, time: now };
          performCheckIn(decodedText);
        },
        () => {
          // Frame read callback (ignore per frame no-code)
        }
      );

      isScanningRef.current = true;
      setIsCameraActive(true);
    } catch (err: unknown) {
      console.error("Camera scanner error:", err);
      const errString = String(err);
      if (errString.includes("NotAllowedError") || errString.includes("Permission")) {
        setCameraError("Izin akses kamera ditolak. Silakan izinkan browser mengakses kamera Anda.");
      } else if (errString.includes("NotFound") || errString.includes("DevicesNotFoundError")) {
        setCameraError("Kamera tidak ditemukan pada perangkat ini. Gunakan opsi Input Manual atau Upload.");
      } else {
        setCameraError("Gagal memulai kamera. Coba ganti kamera atau gunakan mode Manual.");
      }
      setIsCameraActive(false);
      isScanningRef.current = false;
    }
  }, [availableCameras, selectedCameraId, performCheckIn]);

  // Stop Camera
  const stopCamera = useCallback(async () => {
    if (qrScannerRef.current && isScanningRef.current) {
      try {
        await qrScannerRef.current.stop();
      } catch {
        // ignore
      }
      isScanningRef.current = false;
      setIsCameraActive(false);
    }
  }, []);

  // Handle Switch camera
  const handleCameraChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newId = e.target.value;
    setSelectedCameraId(newId);
    await stopCamera();
    await startCamera(newId);
  };

  // Handle File upload QR scan
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsProcessing(true);
      const scanner = new Html5Qrcode("hidden-file-qr-decoder", {
        formatsToSupport: [Html5QrcodeSupportedFormats.QR_CODE],
        verbose: false,
      });
      const decodedText = await scanner.scanFile(file, true);
      await scanner.clear();
      performCheckIn(decodedText);
    } catch {
      playSound("error");
      setCurrentResult({
        status: "ERROR",
        message: "Tidak dapat menemukan atau membaca QR Code dari gambar yang diunggah.",
        ticketCode: "FILE_SCAN",
        timestamp: new Date(),
      });
    } finally {
      setIsProcessing(false);
      e.target.value = "";
    }
  };

  // Handle Manual Submit
  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    performCheckIn(manualCode.trim());
    setManualCode("");
  };

  // Lifecycle
  useEffect(() => {
    if (scanMode === "CAMERA") {
      const timer = setTimeout(() => {
        startCamera();
      }, 250);
      return () => {
        clearTimeout(timer);
        stopCamera();
      };
    } else {
      stopCamera();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scanMode]);

  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, [stopCamera]);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      {/* Hidden file decoder container */}
      <div id="hidden-file-qr-decoder" className="hidden" />

      <div className="bg-[#FFFFFF] dark:bg-[#000000] border border-black/10 dark:border-white/10 rounded-3xl max-w-4xl w-full p-5 sm:p-7 shadow-2xl animate-in fade-in zoom-in duration-150 my-auto max-h-[94vh] flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between pb-4 border-b border-black/10 dark:border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center border border-[#0AB600]/25">
              <FontAwesomeIcon icon={faCamera} className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg sm:text-xl font-extrabold text-[#000000] dark:text-[#FFFFFF] flex items-center gap-2">
                <span>Scanner Presensi & Check-In Event</span>
                <span className="text-[10px] uppercase tracking-wider bg-[#0AB600]/10 text-[#0AB600] font-bold px-2.5 py-0.5 rounded-full border border-[#0AB600]/25">
                  Live
                </span>
              </h2>
              <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60">
                Pindai QR Code tiket peserta atau masukkan kode manual untuk validasi kehadiran hari H.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Matikan Suara Beep" : "Nyalakan Suara Beep"}
              className={`w-9 h-9 rounded-2xl border flex items-center justify-center transition-all cursor-pointer ${
                soundEnabled
                  ? "bg-[#0AB600]/10 border-[#0AB600]/30 text-[#0AB600]"
                  : "bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#000000]/40 dark:text-[#FFFFFF]/40"
              }`}
            >
              <FontAwesomeIcon icon={soundEnabled ? faVolumeHigh : faVolumeXmark} className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                stopCamera();
                onClose();
              }}
              className="w-9 h-9 rounded-2xl bg-black/5 dark:bg-white/5 text-[#000000]/50 hover:text-[#000000] dark:text-[#FFFFFF]/50 dark:hover:text-[#FFFFFF] flex items-center justify-center transition-colors cursor-pointer border border-black/10 dark:border-white/10"
            >
              <FontAwesomeIcon icon={faXmark} className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Top Control Bar: Event Filter & Input Mode Selector */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 py-3 border-b border-black/10 dark:border-white/10 shrink-0">
          <div>
            <label className="text-[11px] font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">
              Target Agenda Event:
            </label>
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] font-medium focus:outline-none focus:border-[#0AB600]"
            >
              <option value="ALL">Semua Agenda Event (Otomatis Deteksi)</option>
              {eventsList.map((ev) => (
                <option key={ev.id} value={ev.id}>
                  {ev.title} ({ev.category || "Event"})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-[11px] font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 block mb-1">
              Metode Input Presensi:
            </label>
            <div className="grid grid-cols-3 gap-1.5 p-1 bg-black/5 dark:bg-white/5 rounded-2xl border border-black/10 dark:border-white/10 text-xs">
              <button
                type="button"
                onClick={() => setScanMode("CAMERA")}
                className={`py-2 px-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  scanMode === "CAMERA"
                    ? "bg-white dark:bg-black text-[#0AB600] shadow-xs border border-black/5 dark:border-white/10"
                    : "text-[#000000]/60 hover:text-[#000000] dark:text-[#FFFFFF]/60 dark:hover:text-[#FFFFFF]"
                }`}
              >
                <FontAwesomeIcon icon={faCamera} className="w-3 h-3" />
                <span>Kamera</span>
              </button>

              <button
                type="button"
                onClick={() => setScanMode("MANUAL")}
                className={`py-2 px-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  scanMode === "MANUAL"
                    ? "bg-white dark:bg-black text-[#0AB600] shadow-xs border border-black/5 dark:border-white/10"
                    : "text-[#000000]/60 hover:text-[#000000] dark:text-[#FFFFFF]/60 dark:hover:text-[#FFFFFF]"
                }`}
              >
                <FontAwesomeIcon icon={faKeyboard} className="w-3 h-3" />
                <span>Ketik Kode</span>
              </button>

              <button
                type="button"
                onClick={() => setScanMode("FILE")}
                className={`py-2 px-2 rounded-xl font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${
                  scanMode === "FILE"
                    ? "bg-white dark:bg-black text-[#0AB600] shadow-xs border border-black/5 dark:border-white/10"
                    : "text-[#000000]/60 hover:text-[#000000] dark:text-[#FFFFFF]/60 dark:hover:text-[#FFFFFF]"
                }`}
              >
                <FontAwesomeIcon icon={faUpload} className="w-3 h-3" />
                <span>Unggah QR</span>
              </button>
            </div>
          </div>
        </div>

        {/* Main Content Area (Two Columns on Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 py-4 flex-1 overflow-y-auto no-scrollbar [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {/* Left Column: Viewfinder / Scanner Area (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            {scanMode === "CAMERA" && (
              <div className="w-full flex flex-col items-center">
                {/* Viewfinder Container */}
                <div className="relative w-full max-w-[340px] aspect-square bg-[#000000] rounded-3xl overflow-hidden border-2 border-black/20 dark:border-white/20 shadow-inner flex items-center justify-center">
                  <div id={scannerContainerId} className="w-full h-full object-cover" />

                  {/* Scanning Animation Overlay */}
                  {isCameraActive && !isProcessing && (
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                      {/* Bounding box corners */}
                      <div className="w-56 h-56 border-2 border-[#0AB600]/80 rounded-2xl relative">
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-[#0AB600]" />
                        <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-[#0AB600]" />
                        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-[#0AB600]" />
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-[#0AB600]" />
                        {/* Laser Scan Beam */}
                        <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-[#0AB600] to-transparent shadow-[0_0_8px_#0AB600] animate-bounce" />
                      </div>
                    </div>
                  )}

                  {/* Processing Overlay */}
                  {isProcessing && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex flex-col items-center justify-center text-white text-xs font-semibold gap-2 z-20">
                      <FontAwesomeIcon icon={faSpinner} className="w-7 h-7 animate-spin text-[#0AB600]" />
                      <span>Memvalidasi Tiket...</span>
                    </div>
                  )}

                  {/* Camera Error Message */}
                  {cameraError && (
                    <div className="absolute inset-0 bg-black/90 p-5 flex flex-col items-center justify-center text-center text-xs text-[#000000] dark:text-[#FFFFFF] gap-3 z-20">
                      <FontAwesomeIcon icon={faTimesCircle} className="w-8 h-8 text-[#0AB600]" />
                      <p className="font-semibold">{cameraError}</p>
                      <button
                        onClick={() => startCamera()}
                        className="px-3.5 py-2 bg-black/10 dark:bg-white/10 hover:bg-[#0AB600] hover:text-white text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer border border-white/20"
                      >
                        <FontAwesomeIcon icon={faRotateRight} className="w-3 h-3" />
                        <span>Coba Lagi</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Camera selector if multiple */}
                {availableCameras.length > 1 && (
                  <div className="w-full max-w-[340px] mt-2.5">
                    <select
                      value={selectedCameraId}
                      onChange={handleCameraChange}
                      className="w-full px-3.5 py-2 text-xs rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF]"
                    >
                      {availableCameras.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.label || `Kamera (${c.id.substring(0, 8)})`}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {scanMode === "MANUAL" && (
              <div className="w-full max-w-[360px] p-6 bg-black/[0.02] dark:bg-white/[0.02] rounded-3xl border border-black/10 dark:border-white/10 my-auto">
                <div className="w-12 h-12 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mx-auto mb-3 border border-[#0AB600]/25">
                  <FontAwesomeIcon icon={faKeyboard} className="w-6 h-6" />
                </div>
                <h3 className="text-center text-sm font-bold text-[#000000] dark:text-[#FFFFFF] mb-1">
                  Input Kode Tiket Manual
                </h3>
                <p className="text-center text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 mb-4">
                  Ketik kode tiket yang tertera pada e-ticket peserta (contoh: STAS-EVT-...)
                </p>

                <form onSubmit={handleManualSubmit} className="space-y-3">
                  <input
                    type="text"
                    required
                    value={manualCode}
                    onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                    placeholder="STAS-EVT-XXXX-XXXX"
                    className="w-full px-4 py-3 text-center text-sm font-mono font-bold tracking-wider rounded-2xl border border-black/15 dark:border-white/15 bg-white dark:bg-black text-[#000000] dark:text-[#FFFFFF] uppercase focus:outline-none focus:border-[#0AB600] focus:ring-2 focus:ring-[#0AB600]/20"
                    autoFocus
                  />
                  <button
                    type="submit"
                    disabled={isProcessing || !manualCode.trim()}
                    className="w-full py-3 bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold rounded-2xl flex items-center justify-center gap-2 shadow-xs transition-all cursor-pointer border border-white/20 disabled:opacity-60"
                  >
                    {isProcessing ? (
                      <FontAwesomeIcon icon={faSpinner} className="animate-spin w-3.5 h-3.5" />
                    ) : (
                      <FontAwesomeIcon icon={faCheckCircle} className="w-3.5 h-3.5" />
                    )}
                    <span>Proses Presensi Tiket</span>
                  </button>
                </form>
              </div>
            )}

            {scanMode === "FILE" && (
              <div className="w-full max-w-[360px] p-6 bg-black/[0.02] dark:bg-white/[0.02] rounded-3xl border-2 border-dashed border-black/15 dark:border-white/15 text-center my-auto flex flex-col items-center justify-center">
                <div className="w-12 h-12 rounded-2xl bg-[#0AB600]/10 text-[#0AB600] flex items-center justify-center mb-3 border border-[#0AB600]/25">
                  <FontAwesomeIcon icon={faUpload} className="w-6 h-6" />
                </div>
                <h3 className="text-sm font-bold text-[#000000] dark:text-[#FFFFFF] mb-1">
                  Scan dari File Gambar QR
                </h3>
                <p className="text-xs text-[#000000]/60 dark:text-[#FFFFFF]/60 mb-4 max-w-xs">
                  Unggah tangkapan layar (screenshot) atau foto QR code tiket peserta
                </p>

                <label className="px-5 py-3 bg-[#0AB600] hover:bg-[#166000] text-white text-xs font-bold rounded-2xl cursor-pointer flex items-center gap-2 shadow-xs transition-all border border-white/20">
                  <FontAwesomeIcon icon={faUpload} className="w-3.5 h-3.5" />
                  <span>Pilih File Gambar</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                    disabled={isProcessing}
                  />
                </label>
              </div>
            )}
          </div>

          {/* Right Column: Scan Result & Attendee Details Card (6 Cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-4">
            {/* Live Scan Result Card */}
            <div>
              <p className="text-[11px] font-bold text-[#000000]/60 dark:text-[#FFFFFF]/60 uppercase tracking-wider mb-2">
                Status Validasi Terkini
              </p>

              {currentResult ? (
                <div
                  className={`p-4 rounded-2xl border transition-all duration-200 ${
                    currentResult.status === "SUCCESS"
                      ? "bg-[#0AB600]/10 border-[#0AB600]/30 text-[#000000] dark:text-[#FFFFFF] shadow-xs"
                      : currentResult.status === "ALREADY_ATTENDED"
                      ? "bg-[#416442]/10 border-[#416442]/30 text-[#000000] dark:text-[#FFFFFF]"
                      : "bg-black/5 dark:bg-white/5 border-black/10 dark:border-white/10 text-[#000000] dark:text-[#FFFFFF]"
                  }`}
                >
                  {/* Status Banner */}
                  <div className="flex items-start gap-2.5 pb-3 border-b border-black/10 dark:border-white/10">
                    <div className="mt-0.5">
                      {currentResult.status === "SUCCESS" && (
                        <FontAwesomeIcon icon={faCheckCircle} className="w-5 h-5 text-[#0AB600]" />
                      )}
                      {currentResult.status === "ALREADY_ATTENDED" && (
                        <FontAwesomeIcon icon={faExclamationTriangle} className="w-5 h-5 text-[#416442]" />
                      )}
                      {(currentResult.status === "ERROR" || currentResult.status === "CANCELLED") && (
                        <FontAwesomeIcon icon={faTimesCircle} className="w-5 h-5 text-[#000000]/60 dark:text-[#FFFFFF]/60" />
                      )}
                    </div>
                    <div className="flex-1">
                      <p className="font-extrabold text-sm leading-tight text-[#000000] dark:text-[#FFFFFF]">
                        {currentResult.status === "SUCCESS" && "PRESENSI BERHASIL (CHECK-IN VALID)"}
                        {currentResult.status === "ALREADY_ATTENDED" && "SUDAH CHECK-IN SEBELUMNYA"}
                        {currentResult.status === "CANCELLED" && "TIKET TELAH DIBATALKAN"}
                        {currentResult.status === "ERROR" && "TIKET TIDAK VALID"}
                      </p>
                      <p className="text-xs opacity-90 mt-0.5">{currentResult.message}</p>
                    </div>
                  </div>

                  {/* Attendee Details if exists */}
                  {currentResult.attendee && (
                    <div className="mt-3 space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <span className="opacity-70 text-[11px]">Kode Tiket</span>
                        <span className="font-mono font-extrabold text-xs">{currentResult.attendee.id ? currentResult.ticketCode : currentResult.ticketCode}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-70 text-[11px]">Nama Lengkap</span>
                        <span className="font-bold text-xs">{currentResult.attendee.fullName}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-70 text-[11px]">Instansi / Kampus</span>
                        <span className="font-medium truncate max-w-[200px]">{currentResult.attendee.institution}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="opacity-70 text-[11px]">Profesi / Kategori</span>
                        <span className="font-medium">{currentResult.attendee.occupation || "Umum"}</span>
                      </div>
                      {currentResult.attendee.event && (
                        <div className="pt-2 border-t border-black/10 dark:border-white/10 flex items-center justify-between text-[11px]">
                          <span className="opacity-70">Agenda</span>
                          <span className="font-semibold truncate max-w-[200px]">{currentResult.attendee.event.title}</span>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ) : (
                <div className="p-6 text-center border-2 border-dashed border-black/10 dark:border-white/10 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] text-[#000000]/40 dark:text-[#FFFFFF]/40">
                  <FontAwesomeIcon icon={faTicket} className="w-8 h-8 mb-2 opacity-50 text-[#0AB600]" />
                  <p className="text-xs font-semibold text-[#000000] dark:text-[#FFFFFF]">
                    Siap Memindai Tiket Peserta
                  </p>
                  <p className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50 mt-0.5">
                    Arahkan kamera ke QR code tiket peserta atau ketikkan kode tiket di tab &apos;Ketik Kode&apos;.
                  </p>
                </div>
              )}
            </div>

            {/* Recent Check-Ins History Feed */}
            <div className="border border-black/10 dark:border-white/10 rounded-2xl p-3 bg-black/[0.02] dark:bg-white/[0.02]">
              <div className="flex items-center justify-between pb-2 border-b border-black/10 dark:border-white/10 text-xs">
                <div className="flex items-center gap-1.5 font-bold text-[#000000] dark:text-[#FFFFFF]">
                  <FontAwesomeIcon icon={faListCheck} className="text-[#0AB600]" />
                  <span>Riwayat Presensi Sesi Ini</span>
                </div>
                <span className="text-[10px] font-mono bg-[#0AB600]/10 text-[#0AB600] px-2.5 py-0.5 rounded-full font-bold border border-[#0AB600]/25">
                  {recentCheckIns.length} Hadir
                </span>
              </div>

              <div className="max-h-[140px] overflow-y-auto divide-y divide-black/5 dark:divide-white/5 text-xs mt-1">
                {recentCheckIns.length === 0 ? (
                  <p className="text-center py-4 text-[11px] text-[#000000]/40 dark:text-[#FFFFFF]/40">
                    Belum ada presensi yang tercatat pada sesi scanner ini.
                  </p>
                ) : (
                  recentCheckIns.map((item, idx) => (
                    <div key={idx} className="py-2 flex items-center justify-between gap-2">
                      <div className="truncate">
                        <p className="font-bold text-[#000000] dark:text-[#FFFFFF] text-xs truncate">
                          {item.attendee?.fullName || item.ticketCode}
                        </p>
                        <p className="text-[10px] text-[#000000]/50 dark:text-[#FFFFFF]/50 truncate font-mono">
                          {item.ticketCode} • {item.attendee?.institution || "Umum"}
                        </p>
                      </div>
                      <span className="text-[10px] font-mono text-[#000000]/40 dark:text-[#FFFFFF]/40 shrink-0">
                        {item.timestamp.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit", second: "2-digit" })}
                      </span>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-black/10 dark:border-white/10 shrink-0 text-xs">
          <span className="text-[11px] text-[#000000]/50 dark:text-[#FFFFFF]/50">
            Sistem Presensi QR Terenkripsi • Center of Excellence STAS-RG
          </span>
          <button
            onClick={() => {
              stopCamera();
              onClose();
            }}
            className="px-5 py-2.5 text-xs font-bold text-[#000000]/70 dark:text-[#FFFFFF]/70 hover:bg-black/5 dark:hover:bg-white/5 rounded-2xl cursor-pointer transition-colors border border-black/10 dark:border-white/10"
          >
            Tutup Scanner
          </button>
        </div>
      </div>
    </div>
  );
}
