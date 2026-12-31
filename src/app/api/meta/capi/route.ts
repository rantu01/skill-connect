import { NextResponse } from "next/server";
import {
  getClientIpFromRequest,
  getCookieFromRequest,
  hashEmail,
  hashName,
  hashPhone,
  isCapiEnabled,
  sendCapiEvent,
} from "@/lib/meta-capi";

const ALLOWED_EVENTS = new Set([
  "PageView",
  "ViewContent",
  "Lead",
  "CompleteRegistration",
  "Contact",
  "Schedule",
]);

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>;
    const eventName = typeof body.eventName === "string" ? body.eventName : "";
    const eventId = typeof body.eventId === "string" ? body.eventId : "";
    const eventSourceUrl =
      typeof body.eventSourceUrl === "string" ? body.eventSourceUrl : undefined;
    const customData =
      body.customData && typeof body.customData === "object"
        ? (body.customData as Record<string, unknown>)
        : undefined;

    if (!ALLOWED_EVENTS.has(eventName) || !eventId) {
      return NextResponse.json({ ok: false, ignored: true }, { status: 400 });
    }

    if (!isCapiEnabled()) {
      return NextResponse.json({ ok: false, disabled: true }, { status: 200 });
    }

    const rawUser =
      body.userData && typeof body.userData === "object"
        ? (body.userData as Record<string, unknown>)
        : {};

    const em = hashEmail(typeof rawUser.email === "string" ? rawUser.email : undefined);
    const ph = hashPhone(typeof rawUser.phone === "string" ? rawUser.phone : undefined);
    const fn = hashName(typeof rawUser.firstName === "string" ? rawUser.firstName : undefined);
    const ln = hashName(typeof rawUser.lastName === "string" ? rawUser.lastName : undefined);

    const fbp =
      (typeof rawUser.fbp === "string" && rawUser.fbp) || getCookieFromRequest(request, "_fbp");
    const fbc =
      (typeof rawUser.fbc === "string" && rawUser.fbc) || getCookieFromRequest(request, "_fbc");

    const result = await sendCapiEvent({
      eventName,
      eventId,
      eventSourceUrl,
      actionSource: "website",
      customData,
      userData: {
        ...(em ? { em: [em] } : {}),
        ...(ph ? { ph: [ph] } : {}),
        ...(fn ? { fn: [fn] } : {}),
        ...(ln ? { ln: [ln] } : {}),
        client_ip_address: getClientIpFromRequest(request),
        client_user_agent: request.headers.get("user-agent") ?? undefined,
        ...(fbp ? { fbp } : {}),
        ...(fbc ? { fbc } : {}),
      },
    });

    return NextResponse.json({
      ok: result.ok,
      ...(result.eventsReceived !== undefined ? { events_received: result.eventsReceived } : {}),
    });
  } catch (error) {
    console.error("[meta-capi] route error", {
      message: error instanceof Error ? error.message : String(error),
    });
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
