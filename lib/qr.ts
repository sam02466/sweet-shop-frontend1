/**
 * QR payload shape shared by generation (OrderQrCode) and scanning
 * (QrScanner). Matches what the backend's verify-qr route expects:
 * {orderId, qrToken}. The token is the real credential — see the
 * backend README's "Delivery Agent + QR handover" section for why nothing
 * else (payment status, customer identity) is trusted from the code itself.
 */
export interface QrPayload {
  orderId: string;
  qrToken: string;
}

export function encodeQrPayload(payload: QrPayload): string {
  return JSON.stringify(payload);
}

export function decodeQrPayload(raw: string): QrPayload | null {
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.orderId === "string" && typeof parsed?.qrToken === "string") {
      return { orderId: parsed.orderId, qrToken: parsed.qrToken };
    }
    return null;
  } catch {
    return null;
  }
}
