"use client";

import Script from "next/script";
import { useEffect, useRef, useState } from "react";
import { trackMetaLead } from "@/lib/meta-track";

const MEETING_URL = "https://meetings-ap1.hubspot.com/farid-talukder";
const MEETING_EMBED_URL = `${MEETING_URL}?embed=true`;

type EmbedState = "loading" | "ready" | "failed";

export function HubSpotBooking() {
  const [state, setState] = useState<EmbedState>("loading");
  const containerRef = useRef<HTMLDivElement | null>(null);
  const firedRef = useRef(false);

  useEffect(() => {
    // Fire Schedule only when HubSpot confirms a booking (postMessage).
    const onMessage = (event: MessageEvent) => {
      const origin = typeof event.origin === "string" ? event.origin : "";
      const isHubSpot =
        origin.includes("hubspot.com") || origin.includes("hubspot.net");
      if (!isHubSpot) return;

      const data = event.data as unknown;
      let succeeded = false;
      if (typeof data === "string") {
        succeeded = data === "meetingBookSucceeded";
      } else if (data && typeof data === "object") {
        const payload = data as Record<string, unknown>;
        succeeded =
          payload.meetingBookSucceeded === true ||
          payload.type === "meetingBookSucceeded" ||
          payload.event === "meetingBookSucceeded";
      }

      // HubSpot Meetings embed emits meetingBookSucceeded on confirmed booking.
      if (succeeded && !firedRef.current) {
        firedRef.current = true;
        trackMetaLead({
          eventName: "Schedule",
          params: {
            content_name: "Free skills audit booking",
            content_category: "booking",
          },
        });
      }
    };

    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    // Mark ready when the embed script injects an iframe; fail after timeout.
    const container = containerRef.current;
    if (!container) return;

    const checkReady = () => {
      if (container.querySelector("iframe")) {
        setState("ready");
        return true;
      }
      return false;
    };

    if (checkReady()) return;

    const observer = new MutationObserver(() => {
      if (checkReady()) observer.disconnect();
    });
    observer.observe(container, { childList: true, subtree: true });

    const timeout = window.setTimeout(() => {
      observer.disconnect();
      if (!container.querySelector("iframe")) {
        setState("failed");
      }
    }, 12000);

    return () => {
      observer.disconnect();
      window.clearTimeout(timeout);
    };
  }, []);

  return (
    <div>
      {state === "loading" && (
        <div
          className="flex min-h-[320px] items-center justify-center rounded-lg border border-dashed border-border bg-secondary/40 p-8 text-center"
          role="status"
          aria-live="polite"
        >
          <p className="text-sm text-muted-foreground">Loading booking calendar...</p>
        </div>
      )}

      {state === "failed" && (
        <div className="mb-4 rounded-lg border border-border bg-secondary/40 p-6 text-center">
          <p className="text-sm text-muted-foreground">
            The booking calendar could not be loaded right now.
          </p>
          <a
            href={MEETING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-block text-sm font-semibold text-accent hover:underline"
          >
            Open booking page
          </a>
        </div>
      )}

      <div
        ref={containerRef}
        className="meetings-iframe-container min-h-[660px] w-full"
        data-src={MEETING_EMBED_URL}
      />

      <Script
        src="https://static.hsappstatic.net/MeetingsEmbed/ex/MeetingsEmbedCode.js"
        strategy="lazyOnload"
        onError={() => setState("failed")}
      />

      <p className="mt-4 text-center text-xs text-muted-foreground">
        Having trouble with the calendar?{" "}
        <a
          href={MEETING_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-accent hover:underline"
        >
          Open booking page
        </a>
      </p>
    </div>
  );
}
