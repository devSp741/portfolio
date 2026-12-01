"use client";

import { usePathname, useSearchParams } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  isAdminRoute,
  isPostHogConfigured,
  trackPageView,
} from "../../lib/analytics";

/**
 * Captures Next.js App Router pageviews cleanly on navigation while
 * automatically skipping private /admin routes.
 */
export function PostHogPageView() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedUrlRef = useRef<string | null>(null);

  useEffect(() => {
    if (!pathname || !isPostHogConfigured() || isAdminRoute(pathname)) {
      return;
    }

    const query = searchParams?.toString();
    const url = `${window.location.origin}${pathname}${query ? `?${query}` : ""}`;

    if (lastTrackedUrlRef.current === url) {
      return;
    }

    lastTrackedUrlRef.current = url;
    trackPageView(url);
  }, [pathname, searchParams]);

  return null;
}

