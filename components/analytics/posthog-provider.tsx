"use client";

import { usePathname } from "next/navigation";
import { PostHogProvider as PHProvider } from "posthog-js/react";
import { Suspense, useEffect, useRef } from "react";
import {
  initPostHog,
  isAdminRoute,
  isPostHogConfigured,
  posthog,
  syncSessionRecordingForRoute,
} from "../../lib/analytics";
import { PostHogPageView } from "./posthog-pageview";
import { ScrollMilestoneTracker } from "./scroll-milestone-tracker";

/**
 * Centralized PostHog provider mounted once at the root layout.
 * Safely no-ops when NEXT_PUBLIC_POSTHOG_KEY is not configured yet.
 */
export function PortfolioAnalyticsProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const wasAdminRef = useRef(false);

  useEffect(() => {
    if (!isPostHogConfigured()) return;
    initPostHog();

    const currentlyAdmin = isAdminRoute(pathname);
    if (currentlyAdmin) {
      wasAdminRef.current = true;
      syncSessionRecordingForRoute(pathname);
    } else if (wasAdminRef.current) {
      wasAdminRef.current = false;
      syncSessionRecordingForRoute(pathname);
    }
  }, [pathname]);

  if (!isPostHogConfigured()) {
    return <>{children}</>;
  }

  return (
    <PHProvider client={posthog}>
      <Suspense fallback={null}>
        <PostHogPageView />
      </Suspense>
      <ScrollMilestoneTracker />
      {children}
    </PHProvider>
  );
}
