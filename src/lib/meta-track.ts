import {
  getFbpFbc,
  isMetaPixelEnabled,
  newEventId,
  trackMetaEvent,
} from "@/lib/meta-pixel";

export type MetaTrackOptions = {
  eventName: string;
  params?: Record<string, unknown>;
  userData?: {
    email?: string;
    phone?: string;
    firstName?: string;
    lastName?: string;
  };
  eventId?: string;
};

/**
 * Fires browser Pixel and server Conversions API with the same event_name and
 * unique event_id so Meta can deduplicate. CAPI forwarding happens via a
 * same-origin route so the access token never reaches the browser.
 */
export function trackMetaLead(options: MetaTrackOptions): string | undefined {
  if (!isMetaPixelEnabled()) return undefined;
  const eventId = options.eventId ?? newEventId();
  const eventSourceUrl = window.location.href;

  trackMetaEvent(options.eventName, options.params, eventId);

  const { fbp, fbc } = getFbpFbc();
  const payload = {
    eventName: options.eventName,
    eventId,
    eventSourceUrl,
    customData: options.params ?? {},
    userData: {
      ...(options.userData ?? {}),
      ...(fbp ? { fbp } : {}),
      ...(fbc ? { fbc } : {}),
    },
  };

  void fetch("/api/meta/capi", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Analytics must never interrupt the user flow.
  });

  return eventId;
}
