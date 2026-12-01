"use client";

import { useEffect, useRef } from "react";
import {
  ANALYTICS_EVENTS,
  isPostHogConfigured,
  trackEvent,
} from "../../lib/analytics";

interface TrackedSectionProps extends React.HTMLAttributes<HTMLElement> {
  sectionName: string;
  id: string;
  threshold?: number;
}

/**
 * Drop-in <section> replacement that automatically records a single impression
 * when a visitor scrolls the section meaningfully into view.
 */
export function TrackedSection({
  sectionName,
  id,
  threshold = 0.35,
  children,
  ...rest
}: TrackedSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackedRef = useRef(false);

  useEffect(() => {
    const target = sectionRef.current;
    if (!target || trackedRef.current || !isPostHogConfigured()) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting && !trackedRef.current) {
          trackedRef.current = true;
          trackEvent(ANALYTICS_EVENTS.SECTION_VIEWED, {
            section_id: id,
            section_name: sectionName,
          });
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, [id, sectionName, threshold]);

  return (
    <section ref={sectionRef} id={id} {...rest}>
      {children}
    </section>
  );
}

