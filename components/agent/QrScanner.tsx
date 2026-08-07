"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Modal } from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { decodeQrPayload, type QrPayload } from "@/lib/qr";

interface QrScannerProps {
  open: boolean;
  onClose: () => void;
  onDecoded: (payload: QrPayload) => void;
}

/**
 * Camera scanning is dynamically imported (client-only) so the library
 * never touches the server render pass, and wrapped in try/catch since a
 * denied camera permission or a device with no camera is an expected,
 * recoverable case here — not a bug — and falls back to manual entry.
 */
export function QrScanner({ open, onClose, onDecoded }: QrScannerProps) {
  const rawId = useId().replace(/[^a-zA-Z0-9]/g, "");
  const readerId = `qr-reader-${rawId}`;
  const scannerRef = useRef<import("html5-qrcode").Html5Qrcode | null>(null);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [manualMode, setManualMode] = useState(false);
  const [manualValue, setManualValue] = useState("");
  const [manualError, setManualError] = useState<string | null>(null);

  // Avoids re-running the effect (and restarting the camera) just because
  // the parent re-rendered and passed a new onDecoded function reference.
  const onDecodedRef = useRef(onDecoded);
  onDecodedRef.current = onDecoded;

  useEffect(() => {
    if (!open || manualMode) return;
    let cancelled = false;

    (async () => {
      try {
        const { Html5Qrcode } = await import("html5-qrcode");
        if (cancelled) return;

        const scanner = new Html5Qrcode(readerId);
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: 220 },
          (decodedText) => {
            const payload = decodeQrPayload(decodedText);
            if (payload) onDecodedRef.current(payload);
          },
          () => {
            // per-frame "no QR found" — expected on nearly every frame, ignore
          }
        );
      } catch (err) {
        if (!cancelled) {
          setCameraError(
            "Couldn't access the camera. Check permissions, or enter the code manually below."
          );
          setManualMode(true);
        }
        console.error("QR scanner start failed:", err);
      }
    })();

    return () => {
      cancelled = true;
      const scanner = scannerRef.current;
      if (scanner) {
        scanner
          .stop()
          .then(() => scanner.clear())
          .catch(() => {
            // scanner was never fully started — nothing to clean up
          });
        scannerRef.current = null;
      }
    };
  }, [open, manualMode, readerId]);

  function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault();
    const payload = decodeQrPayload(manualValue.trim());
    if (!payload) {
      setManualError("That doesn't look like a valid order code.");
      return;
    }
    setManualError(null);
    onDecoded(payload);
  }

  return (
    <Modal open={open} onClose={onClose} title="Scan to complete handover">
      {!manualMode ? (
        <div className="space-y-3">
          <div id={readerId} className="overflow-hidden rounded-md bg-ink" />
          <p className="text-center text-sm text-ink-faint">Point the camera at the QR code on the receipt.</p>
          {cameraError && <p className="text-sm text-danger">{cameraError}</p>}
          <Button variant="ghost" size="sm" fullWidth onClick={() => setManualMode(true)}>
            Enter code manually instead
          </Button>
        </div>
      ) : (
        <form onSubmit={handleManualSubmit} className="space-y-3">
          <Input
            label="Order code"
            placeholder="Paste the code from the receipt"
            value={manualValue}
            onChange={(e) => setManualValue(e.target.value)}
            error={manualError ?? undefined}
          />
          <div className="flex gap-2">
            <Button type="submit" fullWidth>
              Verify
            </Button>
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            fullWidth
            onClick={() => {
              setCameraError(null);
              setManualMode(false);
            }}
          >
            Use camera instead
          </Button>
        </form>
      )}
    </Modal>
  );
}
