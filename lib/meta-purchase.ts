type PurchasePixel = (action: "track", event: "Purchase") => void;

// Browser-only attribution, NOT payment verification or fulfillment authority.
// Fail closed if persistent storage is unavailable rather than recounting refreshes.
export function trackPurchaseOnce(sessionId: string | null, storage: Pick<Storage, "getItem" | "setItem" | "removeItem">, fbq?: PurchasePixel) {
  if (!sessionId || !/^cs_live_[A-Za-z0-9]+$/.test(sessionId) || sessionId.length > 255 || typeof fbq !== "function") return false;
  const key = `akiiro:meta-purchase:${sessionId}`;
  try {
    if (storage.getItem(key)) return false;
    storage.setItem(key, "queued");
  } catch { return false; }
  try {
    fbq("track", "Purchase");
    return true;
  } catch {
    try { storage.removeItem(key); } catch { /* Retain the marker rather than risk duplicates. */ }
    return false;
  }
}
