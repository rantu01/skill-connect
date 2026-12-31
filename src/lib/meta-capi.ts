import "server-only";
import { createHash } from "crypto";

const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID?.trim() || "";
const META_CAPI_ACCESS_TOKEN = process.env.META_CAPI_ACCESS_TOKEN?.trim() || "";
const META_TEST_EVENT_CODE = process.env.META_TEST_EVENT_CODE?.trim() || "";
const META_GRAPH_VERSION = process.env.META_GRAPH_API_VERSION?.trim() || "v24.0";

type CapiUserData = {
  em?: string[];
  ph?: string[];
  fn?: string[];
  ln?: string[];
  client_ip_address?: string;
  client_user_agent?: string;
  fbp?: string;
  fbc?: string;
};

export type CapiEventInput = {
  eventName: string;
  eventId: string;
  eventSourceUrl?: string;
  actionSource?: "website";
  customData?: Record<string, unknown>;
  userData?: CapiUserData;
  eventTime?: number;
};

function sha256(value: string): string {
  return createHash("sha256").update(value).digest("hex");
}

function norm(value: string | undefined | null): string {
  return (value ?? "").trim().toLowerCase();
}

function normPhone(value: string | undefined | null): string {
  const raw = (value ?? "").trim();
  if (!raw) return "";
  const hasPlus = raw.startsWith("+");
  const digits = raw.replace(/\D/g, "");
  if (!digits) return "";
  // AU local number (0xxxxxxxxx) -> 61xxxxxxxxx
  if (!hasPlus && digits.startsWith("0") && digits.length === 10) {
    return `61${digits.slice(1)}`;
  }
  if (hasPlus && digits.startsWith("61")) return digits;
  return digits;
}

export function hashEmail(email?: string | null): string | undefined {
  const n = norm(email);
  if (!n) return undefined;
  return sha256(n);
}

export function hashPhone(phone?: string | null): string | undefined {
  const n = normPhone(phone);
  if (!n) return undefined;
  return sha256(n);
}

export function hashName(value?: string | null): string | undefined {
  const n = norm(value);
  if (!n) return undefined;
  return sha256(n);
}

export function getClientIpFromRequest(request: Request): string | undefined {
  const xf = request.headers.get("x-forwarded-for");
  if (xf) {
    const first = xf.split(",")[0]?.trim();
    if (first) return first;
  }
  const xr = request.headers.get("x-real-ip")?.trim();
  if (xr) return xr;
  return undefined;
}

export function getCookieFromRequest(request: Request, name: string): string | undefined {
  const cookie = request.headers.get("cookie");
  if (!cookie) return undefined;
  for (const part of cookie.split(";")) {
    const [k, ...rest] = part.trim().split("=");
    if (k === name) {
      const v = rest.join("=");
      return v ? decodeURIComponent(v) : undefined;
    }
  }
  return undefined;
}

export function isCapiEnabled(): boolean {
  return META_PIXEL_ID.length > 0 && META_CAPI_ACCESS_TOKEN.length > 0;
}

export type CapiSendResult = {
  ok: boolean;
  status?: number;
  eventsReceived?: number;
};

export async function sendCapiEvent(input: CapiEventInput): Promise<CapiSendResult> {
  if (!isCapiEnabled()) return { ok: false };

  const event = {
    event_name: input.eventName,
    event_time: input.eventTime ?? Math.floor(Date.now() / 1000),
    event_id: input.eventId,
    action_source: input.actionSource ?? "website",
    ...(input.eventSourceUrl ? { event_source_url: input.eventSourceUrl } : {}),
    ...(input.userData ? { user_data: input.userData } : {}),
    ...(input.customData ? { custom_data: input.customData } : {}),
  };

  const body: Record<string, unknown> = {
    data: [event],
  };
  if (META_TEST_EVENT_CODE) {
    body.test_event_code = META_TEST_EVENT_CODE;
  }

  const url = `https://graph.facebook.com/${META_GRAPH_VERSION}/${encodeURIComponent(META_PIXEL_ID)}/events?access_token=${encodeURIComponent(META_CAPI_ACCESS_TOKEN)}`;

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      cache: "no-store",
    });
    if (!res.ok) {
      // Never log token or PII payload.
      const text = await res.text().catch(() => "");
      console.error("[meta-capi] event send failed", {
        status: res.status,
        eventName: input.eventName,
        eventId: input.eventId,
        response: text.slice(0, 500),
      });
      return { ok: false, status: res.status };
    }
    const result = (await res.json().catch(() => null)) as { events_received?: number } | null;
    const eventsReceived = typeof result?.events_received === "number" ? result.events_received : undefined;
    console.log("[meta-capi] event sent", {
      eventName: input.eventName,
      eventId: input.eventId,
      status: res.status,
      eventsReceived,
    });
    return { ok: true, status: res.status, eventsReceived };
  } catch (err) {
    console.error("[meta-capi] event send error", {
      eventName: input.eventName,
      eventId: input.eventId,
      message: err instanceof Error ? err.message : String(err),
    });
    return { ok: false };
  }
}
