"use client";

import {
  type AnalyticsEventName,
  type AnalyticsProperties,
  trackEvent,
} from "../../lib/analytics";

interface TrackedLinkProps
  extends React.AnchorHTMLAttributes<HTMLAnchorElement> {
  eventName: AnalyticsEventName | (string & {});
  eventProperties?: AnalyticsProperties;
}

/**
 * Reusable tracked anchor component so Server Components can stay server-side
 * while sending clean click telemetry to PostHog.
 */
export function TrackedLink({
  eventName,
  eventProperties,
  onClick,
  children,
  ...rest
}: TrackedLinkProps) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    trackEvent(eventName, {
      href: rest.href,
      ...eventProperties,
    });
    onClick?.(e);
  };

  return (
    <a {...rest} onClick={handleClick}>
      {children}
    </a>
  );
}

