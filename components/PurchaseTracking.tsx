"use client";

import { useEffect } from "react";
import { trackPurchaseOnce } from "../lib/meta-purchase";

export default function PurchaseTracking() {
  useEffect(() => {
    const sessionId = new URLSearchParams(window.location.search).get("session_id");
    const pixelWindow = window as Window & { fbq?: (action: "track", event: "Purchase") => void };
    try { trackPurchaseOnce(sessionId, window.localStorage, pixelWindow.fbq); }
    catch { /* Tracking must never interrupt the checkout return page. */ }
  }, []);
  return null;
}
