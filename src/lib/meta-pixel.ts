export const META_PIXEL_ID =
  process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";

type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    fbq?: Fbq;
    _fbq?: Fbq;
    __scMetaPixelInitialized?: boolean;
  }
}

export function isMetaPixelEnabled(): boolean {
  return META_PIXEL_ID.length > 0 && typeof window !== "undefined";
}

export function getFbpFbc(): { fbp?: string; fbc?: string } {
  if (typeof document === "undefined") return {};
  const cookies = document.cookie ? document.cookie.split("; ") : [];
  const map = new Map<string, string>();
  for (const part of cookies) {
    const idx = part.indexOf("=");
    if (idx < 0) continue;
    map.set(part.slice(0, idx), decodeURIComponent(part.slice(idx + 1)));
  }
  const fbp = map.get("_fbp");
  const fbc = map.get("_fbc");
  return {
    ...(fbp ? { fbp } : {}),
    ...(fbc ? { fbc } : {}),
  };
}

export function trackMetaEvent(
  eventName: string,
  params?: Record<string, unknown>,
  eventId?: string,
): void {
  if (typeof window === "undefined" || typeof window.fbq !== "function") return;
  if (!META_PIXEL_ID) return;
  if (eventId) {
    window.fbq("track", eventName, params ?? {}, { eventID: eventId });
  } else {
    window.fbq("track", eventName, params ?? {});
  }
}

export function newEventId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "evt_" + Date.now() + "_" + Math.random().toString(16).slice(2);
}
