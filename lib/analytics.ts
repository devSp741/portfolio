import posthog, { type PostHogConfig } from "posthog-js";

export const ANALYTICS_EVENTS = {
  SECTION_VIEWED: "portfolio_section_viewed",
  SCROLL_MILESTONE: "portfolio_scroll_milestone",
  NAV_CLICKED: "portfolio_nav_clicked",
  CTA_CLICKED: "portfolio_cta_clicked",
  SOCIAL_CLICKED: "portfolio_social_clicked",
  EMAIL_CLICKED: "portfolio_email_clicked",
  CONTACT_FORM_STARTED: "contact_form_started",
  CONTACT_FORM_VALIDATION_ERROR: "contact_form_validation_error",
  CONTACT_FORM_SUBMITTED: "contact_form_submitted",
  CONTACT_FORM_FAILED: "contact_form_failed",
} as const;

export type AnalyticsEventName =
  (typeof ANALYTICS_EVENTS)[keyof typeof ANALYTICS_EVENTS];

export type AnalyticsProperties = Record<string, unknown>;

let isPostHogInitialized = false;

export function getPostHogEnv() {
  const key = (
    process.env.NEXT_PUBLIC_POSTHOG_KEY ||
    process.env.NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN ||
    ""
  ).trim();

  const rawHost = (
    process.env.NEXT_PUBLIC_POSTHOG_HOST || "https://us.i.posthog.com"
  ).trim();
  const host = rawHost.replace(/\/+$/, "");
  const uiHost = host.includes("eu.")
    ? "https://eu.posthog.com"
    : "https://us.posthog.com";

  return { key, host, uiHost };
}

export function isPostHogConfigured(): boolean {
  return Boolean(getPostHogEnv().key);
}

export function isAdminRoute(pathname?: string | null): boolean {
  if (!pathname) return false;
  return pathname === "/admin" || pathname.startsWith("/admin/");
}

/**
 * Initializes the PostHog browser singleton once with Next.js App Router
 * compatible defaults, Web Vitals, Heatmaps, Session Replay, and /admin exclusion.
 */
export function initPostHog() {
  if (typeof window === "undefined") return null;

  const { key, host, uiHost } = getPostHogEnv();
  if (!key) return null;

  if (isPostHogInitialized || posthog.__loaded) {
    isPostHogInitialized = true;
    return posthog;
  }

  const config: Partial<PostHogConfig> = {
    api_host: host,
    ui_host: uiHost,
    defaults: "2026-08-30",
    capture_pageview: false,
    capture_pageleave: true,
    capture_heatmaps: true,
    capture_dead_clicks: true,
    capture_exceptions: true,
    capture_performance: {
      network_timing: true,
      web_vitals: true,
    },
    autocapture: {
      url_ignorelist: [/\/admin(\/|$)/],
    },
    disable_session_recording: isAdminRoute(window.location.pathname),
    person_profiles: "identified_only",
    before_send: (event) => {
      if (
        typeof window !== "undefined" &&
        isAdminRoute(window.location.pathname)
      ) {
        return null;
      }
      return event;
    },
  };

  posthog.init(key, config);
  posthog.register({
    app_name: "satyam-portfolio",
    app_env: process.env.NODE_ENV || "production",
  });

  isPostHogInitialized = true;
  return posthog;
}

/**
 * Keeps session recording disabled while navigating inside /admin routes so
 * private admin activity never leaks into public visitor recordings.
 */
export function syncSessionRecordingForRoute(pathname?: string | null): void {
  if (typeof window === "undefined" || !isPostHogConfigured()) return;
  if (!isPostHogInitialized && !posthog.__loaded) return;

  if (isAdminRoute(pathname)) {
    posthog.stopSessionRecording();
  } else {
    posthog.startSessionRecording();
  }
}

export function trackPageView(url: string): void {
  if (typeof window === "undefined" || !isPostHogConfigured()) return;
  if (isAdminRoute(window.location.pathname)) return;
  if (!isPostHogInitialized && !posthog.__loaded) return;

  posthog.capture("$pageview", {
    $current_url: url,
  });
}

export function trackEvent(
  eventName: AnalyticsEventName | (string & {}),
  properties?: AnalyticsProperties
): void {
  if (typeof window === "undefined" || !isPostHogConfigured()) return;
  if (isAdminRoute(window.location.pathname)) return;
  if (!isPostHogInitialized && !posthog.__loaded) return;

  posthog.capture(eventName, properties);
}

/**
 * Links an anonymous browsing session + replay to the visitor's details once
 * they submit the contact form.
 */
export function identifyLead(params: {
  email: string;
  name: string;
  projectType: string;
  budget: string;
}): void {
  if (typeof window === "undefined" || !isPostHogConfigured()) return;
  if (isAdminRoute(window.location.pathname)) return;
  if (!isPostHogInitialized && !posthog.__loaded) return;

  const normalizedEmail = params.email.trim().toLowerCase();
  if (!normalizedEmail) return;

  posthog.identify(normalizedEmail, {
    name: params.name.trim(),
    email: normalizedEmail,
    latest_project_type: params.projectType,
    latest_budget: params.budget,
    source: "portfolio_contact_form",
  });
}

export function captureAppError(
  error: unknown,
  context?: AnalyticsProperties
): void {
  if (typeof window === "undefined" || !isPostHogConfigured()) return;
  if (isAdminRoute(window.location.pathname)) return;
  if (!isPostHogInitialized && !posthog.__loaded) return;

  posthog.captureException(error, context);
}

export { posthog };
