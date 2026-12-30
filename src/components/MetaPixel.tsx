"use client";

import { usePathname } from "next/navigation";
import Script from "next/script";
import { useCallback, useEffect, useRef } from "react";
import { META_PIXEL_ID, isMetaPixelEnabled } from "@/lib/meta-pixel";
import { trackMetaLead } from "@/lib/meta-track";

export function MetaPixel() {
  const pathname = usePathname();
  const lastUrl = useRef<string | null>(null);

  // Fires PageView once per URL with a shared event_id on both browser Pixel
  // and CAPI so Meta can deduplicate (initial load and SPA route changes).
  const firePageViewOnce = useCallback(() => {
    if (!isMetaPixelEnabled() || typeof window.fbq !== "function") return;
    const url = window.location.pathname + window.location.search;
    if (lastUrl.current === url) return;
    lastUrl.current = url;
    trackMetaLead({ eventName: "PageView" });
  }, []);

  useEffect(() => {
    firePageViewOnce();
  }, [pathname, firePageViewOnce]);

  if (!META_PIXEL_ID) return null;

  return (
    <>
      <Script
        id="meta-pixel"
        strategy="afterInteractive"
        onReady={firePageViewOnce}
        dangerouslySetInnerHTML={{
          __html: `
!function(f,b,e,v,n,t,s)
{if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};
if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];
s.parentNode.insertBefore(t,s)}(window, document,'script',
'https://connect.facebook.net/en_US/fbevents.js');
fbq('init', '${META_PIXEL_ID}');
`,
        }}
      />
      <noscript>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          height="1"
          width="1"
          style={{ display: "none" }}
          src={`https://www.facebook.com/tr?id=${encodeURIComponent(META_PIXEL_ID)}&ev=PageView&noscript=1`}
          alt=""
        />
      </noscript>
    </>
  );
}
