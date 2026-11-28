"use client";

import { getApps, initializeApp, FirebaseApp } from "firebase/app";
import { getMessaging, getToken, isSupported, Messaging } from "firebase/messaging";

const STORED_FCM_TOKEN_KEY = "satyam_admin_fcm_token";

function getFirebaseClientConfig() {
  // Static property access required so Next.js / Turbopack inlines NEXT_PUBLIC_* vars in browser bundles
  const apiKey = process.env.NEXT_PUBLIC_FIREBASE_API_KEY?.trim() || "";
  const authDomain = process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN?.trim() || "";
  const projectId = process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID?.trim() || "";
  const storageBucket = process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET?.trim() || "";
  const messagingSenderId = process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID?.trim() || "";
  const appId = process.env.NEXT_PUBLIC_FIREBASE_APP_ID?.trim() || "";
  const vapidKey = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY?.trim() || "";

  return {
    firebaseConfig: {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId,
    },
    vapidKey,
  };
}

export function isFirebaseClientConfigured(): boolean {
  const { firebaseConfig, vapidKey } = getFirebaseClientConfig();
  return Boolean(
    firebaseConfig.apiKey &&
      firebaseConfig.projectId &&
      firebaseConfig.messagingSenderId &&
      firebaseConfig.appId &&
      vapidKey
  );
}

export function getStoredFcmToken(): string {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(STORED_FCM_TOKEN_KEY) || "";
  } catch {
    return "";
  }
}

export function setStoredFcmToken(token: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORED_FCM_TOKEN_KEY, token);
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
}

export function clearStoredFcmToken(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(STORED_FCM_TOKEN_KEY);
  } catch {
    // Ignore storage errors
  }
}

function getOrInitApp(): FirebaseApp | null {
  if (!isFirebaseClientConfigured()) return null;
  const { firebaseConfig } = getFirebaseClientConfig();
  return getApps().length > 0 ? getApps()[0] : initializeApp(firebaseConfig);
}

async function getMessagingInstance(): Promise<Messaging | null> {
  if (typeof window === "undefined") return null;
  const supported = await isSupported().catch(() => false);
  if (!supported) return null;
  const app = getOrInitApp();
  if (!app) return null;
  return getMessaging(app);
}

export function detectDeviceLabel(): string {
  if (typeof navigator === "undefined") return "Web Browser";
  const ua = navigator.userAgent;
  const os = /Android/i.test(ua)
    ? "Android"
    : /iPhone|iPad|iPod/i.test(ua)
    ? "iOS"
    : /Mac OS X/i.test(ua)
    ? "macOS"
    : /Windows/i.test(ua)
    ? "Windows"
    : /Linux/i.test(ua)
    ? "Linux"
    : "Device";

  const browser = /Edg\//i.test(ua)
    ? "Edge"
    : /Chrome\//i.test(ua)
    ? "Chrome"
    : /Firefox\//i.test(ua)
    ? "Firefox"
    : /Safari\//i.test(ua)
    ? "Safari"
    : "Browser";

  return `${browser} on ${os}`;
}

async function registerAndUpdatePushWorker(): Promise<ServiceWorkerRegistration> {
  const registration = await navigator.serviceWorker.register("/firebase-messaging-sw.js", {
    scope: "/",
  });
  // Ensure existing devices pick up updated service worker logic immediately
  await registration.update().catch(() => {});
  await navigator.serviceWorker.ready;
  return registration;
}

/**
 * Silently reads the current browser's FCM token without triggering any permission prompt.
 * Returns null if permission is not already granted or messaging isn't supported.
 */
export async function getExistingBrowserFcmToken(): Promise<string | null> {
  if (
    typeof window === "undefined" ||
    !("Notification" in window) ||
    Notification.permission !== "granted" ||
    !("serviceWorker" in navigator) ||
    !isFirebaseClientConfigured()
  ) {
    return null;
  }

  try {
    const messaging = await getMessagingInstance();
    if (!messaging) return null;

    const registration = await registerAndUpdatePushWorker();

    const { vapidKey } = getFirebaseClientConfig();
    const token = await getToken(messaging, {
      vapidKey,
      serviceWorkerRegistration: registration,
    });
    if (token) {
      setStoredFcmToken(token);
      return token;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * Requests browser push permission, registers /firebase-messaging-sw.js,
 * and returns the browser's FCM registration token.
 */
export async function requestBrowserFcmToken(): Promise<string> {
  if (typeof window === "undefined" || !("Notification" in window)) {
    throw new Error("Push notifications are not supported in this browser.");
  }

  if (!("serviceWorker" in navigator)) {
    throw new Error("Service Workers are not supported in this browser.");
  }

  if (!isFirebaseClientConfigured()) {
    throw new Error("Firebase Web App client keys (NEXT_PUBLIC_FIREBASE_*) are not configured yet.");
  }

  const permission = await Notification.requestPermission();
  if (permission !== "granted") {
    throw new Error(
      permission === "denied"
        ? "Notifications blocked in browser settings. Please allow notifications for this site."
        : "Notification permission was dismissed."
    );
  }

  const messaging = await getMessagingInstance();
  if (!messaging) {
    throw new Error("Firebase Messaging is not supported on this browser/context (requires HTTPS or localhost).");
  }

  const registration = await registerAndUpdatePushWorker();

  const { vapidKey } = getFirebaseClientConfig();
  const token = await getToken(messaging, {
    vapidKey,
    serviceWorkerRegistration: registration,
  });

  if (!token) {
    throw new Error("Failed to obtain FCM registration token from Firebase.");
  }

  setStoredFcmToken(token);
  return token;
}

/**
 * Subscribes to push notifications relayed by our Service Worker while /admin is open.
 */
export async function listenForegroundFcmMessages(
  onReceive: (payload: { title: string; body: string }) => void
): Promise<() => void> {
  if (typeof window === "undefined") return () => {};

  const swHandler = (event: MessageEvent) => {
    const msg = event.data;
    if (msg && msg.type === "PORTFOLIO_FCM_PUSH") {
      onReceive({
        title: msg.title || "New Portfolio Message",
        body: msg.body || "Check Inbox for new submission.",
      });
    }
  };

  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("message", swHandler);
  }

  return () => {
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.removeEventListener("message", swHandler);
    }
  };
}
