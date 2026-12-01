"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import {
  ANALYTICS_EVENTS,
  isAdminRoute,
  isPostHogConfigured,
  trackEvent,
} from "../../lib/analytics";

const SCROLL_MILESTONES = [25, 50, 75, 90] as const;

/**
 * Captures scroll-depth milestones once per page visit on public routes.
 */
export function ScrollMilestoneTracker() {
  const pathname = usePathname();
  const reachedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    reachedRef.current.clear();

    if (!pathname || !isPostHogConfigured() || isAdminRoute(pathname)) {
      return;
    }

    let rafId: number | null = null;

    const evaluateScroll = () => {
      rafId = null;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) return;

      const percent = Math.min(
        100,
        Math.round((window.scrollY / docHeight) * 100)
      );

      for (const milestone of SCROLL_MILESTONES) {
        if (percent >= milestone && !reachedRef.current.has(milestone)) {
          reachedRef.current.add(milestone);
          trackEvent(ANALYTICS_EVENTS.SCROLL_MILESTONE, {
            milestone_percent: milestone,
            page_path: pathname,
          });
        }
      }
    };

    const handleScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(evaluateScroll);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [pathname]);

  return null;
}

