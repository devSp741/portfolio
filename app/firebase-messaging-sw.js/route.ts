import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

/**
 * Self-contained Web Push Service Worker served at /firebase-messaging-sw.js.
 * Uses native Push API directly (zero external CDN dependency) so OS/browser notifications
 * reliably fire in background, minimized, active-tab, and closed-tab states.
 */
export async function GET() {
  const script = `/* Portfolio Admin Web Push Service Worker (v2) */
self.addEventListener("install", () => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("push", (event) => {
  if (!event.data) return;

  let payload = {};
  try {
    payload = event.data.json();
  } catch {
    payload = {
      notification: {
        title: "New Portfolio Inquiry",
        body: event.data.text(),
      },
    };
  }

  const notif = payload.notification || {};
  const data = payload.data || {};

  const title = notif.title || data.title || "New Portfolio Inquiry";
  const body =
    notif.body || data.body || "Someone submitted a message on your portfolio.";
  const targetUrl = data.url || payload.fcmOptions?.link || "/admin";

  const notificationOptions = {
    body,
    icon: notif.icon || "/android-chrome-192x192.png",
    badge: notif.badge || "/favicon-32x32.png",
    tag: data.messageId || "portfolio-push-" + Date.now(),
    renotify: true,
    vibrate: [200, 100, 200],
    data: {
      url: targetUrl,
      ...data,
    },
  };

  const notifyOpenTabs = self.clients
    .matchAll({ type: "window", includeUncontrolled: true })
    .then((windowClients) => {
      for (const client of windowClients) {
        client.postMessage({
          type: "PORTFOLIO_FCM_PUSH",
          title,
          body,
          url: targetUrl,
          data,
        });
      }
    });

  event.waitUntil(
    Promise.all([
      self.registration.showNotification(title, notificationOptions),
      notifyOpenTabs,
    ])
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const rawTarget = event.notification.data?.url || "/admin";
  const resolvedUrl = new URL(rawTarget, self.location.origin).href;

  event.waitUntil(
    self.clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((windowClients) => {
        for (const client of windowClients) {
          if (client.url.includes("/admin") && "focus" in client) {
            return client.focus();
          }
        }
        for (const client of windowClients) {
          if (client.url.startsWith(self.location.origin) && "navigate" in client) {
            return client.navigate(resolvedUrl).then((c) => c?.focus());
          }
        }
        if (self.clients.openWindow) {
          return self.clients.openWindow(resolvedUrl);
        }
        return undefined;
      })
  );
});
`;

  return new NextResponse(script, {
    headers: {
      "Content-Type": "application/javascript; charset=utf-8",
      "Cache-Control": "no-store, max-age=0",
      "Service-Worker-Allowed": "/",
    },
  });
}
