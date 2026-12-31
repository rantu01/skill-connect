"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { isMetaPixelEnabled } from "@/lib/meta-pixel";
import { trackMetaLead } from "@/lib/meta-track";
import { getViewContent } from "@/lib/meta-view-content";

// Module-level "last view" guard: prevents duplicate fires on re-render or
// StrictMode double-effect, while still firing again after navigating away
// and returning to a previously viewed route.
let lastViewKey: string | null = null;

function fireViewContentOnce(pathname: string, hash: string) {
  const key = `${pathname}${hash}`;
  if (lastViewKey === key) return;
  lastViewKey = key;
  const info = getViewContent(pathname, hash);
  if (info) trackMetaLead({ eventName: "ViewContent", params: info });
}

export function MetaViewContent() {
  const pathname = usePathname();

  useEffect(() => {
    if (!isMetaPixelEnabled()) return;
    fireViewContentOnce(pathname, window.location.hash);
  }, [pathname]);

  useEffect(() => {
    if (!isMetaPixelEnabled()) return;
    const onHashChange = () => {
      fireViewContentOnce(window.location.pathname, window.location.hash);
    };
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  return null;
}
