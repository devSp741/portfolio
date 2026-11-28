import { createSign } from "crypto";
import { deletePushToken, getPushTokens } from "./push-tokens";

interface ServiceAccountConfig {
  projectId: string;
  clientEmail: string;
  privateKey: string;
}

declare global {
  var __fcm_oauth_cache:
    | {
        accessToken: string;
        expiresAtMs: number;
      }
    | undefined;
}

function getFirebaseServerConfig(): ServiceAccountConfig | null {
  const projectId = process.env.FIREBASE_PROJECT_ID?.trim();
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL?.trim();
  const rawKey = process.env.FIREBASE_PRIVATE_KEY?.trim();

  if (!projectId || !clientEmail || !rawKey) {
    return null;
  }

  // Handle quoted or escaped newlines from .env / Vercel UI
  const cleanedKey = rawKey.replace(/^"|"$/g, "").replace(/\\n/g, "\n");
  return {
    projectId,
    clientEmail,
    privateKey: cleanedKey,
  };
}

export function isFirebaseServerConfigured(): boolean {
  return Boolean(getFirebaseServerConfig());
}

export function getFirebaseProjectId(): string | null {
  return process.env.FIREBASE_PROJECT_ID?.trim() || null;
}

function createSignedServiceJwt(cfg: ServiceAccountConfig): string {
  const nowSec = Math.floor(Date.now() / 1000);
  const header = Buffer.from(JSON.stringify({ alg: "RS256", typ: "JWT" })).toString("base64url");
  const payload = Buffer.from(
    JSON.stringify({
      iss: cfg.clientEmail,
      scope: "https://www.googleapis.com/auth/firebase.messaging",
      aud: "https://oauth2.googleapis.com/token",
      iat: nowSec,
      exp: nowSec + 3600,
    })
  ).toString("base64url");

  const unsigned = `${header}.${payload}`;
  const signer = createSign("RSA-SHA256");
  signer.update(unsigned);
  signer.end();
  const signature = signer.sign(cfg.privateKey, "base64url");
  return `${unsigned}.${signature}`;
}

async function getGoogleAccessToken(cfg: ServiceAccountConfig): Promise<string> {
  const cached = globalThis.__fcm_oauth_cache;
  if (cached && cached.expiresAtMs > Date.now() + 60_000) {
    return cached.accessToken;
  }

  const assertion = createSignedServiceJwt(cfg);
  const res = await fetch("https://oauth2.googleapis.com/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(4500),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google OAuth2 failed (${res.status}): ${errText}`);
  }

  const data = (await res.json()) as { access_token: string; expires_in?: number };
  globalThis.__fcm_oauth_cache = {
    accessToken: data.access_token,
    expiresAtMs: Date.now() + (data.expires_in || 3500) * 1000,
  };
  return data.access_token;
}

export interface FcmSendSummary {
  configured: boolean;
  totalTokens: number;
  sent: number;
  failed: number;
  cleaned: number;
  error?: string;
}

/**
 * Sends an FCM HTTP v1 push notification to all registered admin browser tokens.
 * Never throws on normal contact submissions so DB saves aren't disrupted.
 */
export async function sendFcmNotificationToAdmins(payload: {
  title: string;
  body: string;
  link?: string;
  data?: Record<string, string>;
}): Promise<FcmSendSummary> {
  const cfg = getFirebaseServerConfig();
  if (!cfg) {
    return {
      configured: false,
      totalTokens: 0,
      sent: 0,
      failed: 0,
      cleaned: 0,
      error: "Firebase Admin credentials missing.",
    };
  }

  const { tokens } = await getPushTokens();
  if (tokens.length === 0) {
    return { configured: true, totalTokens: 0, sent: 0, failed: 0, cleaned: 0 };
  }

  let accessToken: string;
  try {
    accessToken = await getGoogleAccessToken(cfg);
  } catch (err) {
    console.error("FCM OAuth token generation failed:", err);
    return {
      configured: true,
      totalTokens: tokens.length,
      sent: 0,
      failed: tokens.length,
      cleaned: 0,
      error: err instanceof Error ? err.message : "OAuth failure",
    };
  }

  const endpoint = `https://fcm.googleapis.com/v1/projects/${cfg.projectId}/messages:send`;
  const siteBase = (process.env.NEXT_PUBLIC_SITE_URL || "https://satyam75.vercel.app").replace(
    /\/$/,
    ""
  );
  const rawLink = payload.link || "/admin";
  const targetLink = rawLink.startsWith("http") ? rawLink : `${siteBase}${rawLink}`;

  let sent = 0;
  let failed = 0;
  let cleaned = 0;

  await Promise.allSettled(
    tokens.map(async (item) => {
      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            message: {
              token: item.token,
              notification: {
                title: payload.title,
                body: payload.body,
              },
              data: {
                title: payload.title,
                body: payload.body,
                url: rawLink,
                ...payload.data,
              },
              webpush: {
                headers: {
                  Urgency: "high",
                  TTL: "86400",
                },
                notification: {
                  title: payload.title,
                  body: payload.body,
                  icon: `${siteBase}/android-chrome-192x192.png`,
                  badge: `${siteBase}/favicon-32x32.png`,
                },
                fcm_options: {
                  link: targetLink,
                },
              },
            },
          }),
          cache: "no-store",
          signal: AbortSignal.timeout(5000),
        });

        if (res.ok) {
          sent += 1;
          return;
        }

        const errText = await res.text();
        console.error(`FCM send failed for token ${item.id} (${res.status}):`, errText);
        failed += 1;

        // Clean up unregistered or stale browser tokens automatically
        if (
          res.status === 404 ||
          /UNREGISTERED|Requested entity was not found|not a valid FCM registration token/i.test(
            errText
          )
        ) {
          await deletePushToken({ id: item.id });
          cleaned += 1;
        }
      } catch (err) {
        console.error(`FCM request error for token ${item.id}:`, err);
        failed += 1;
      }
    })
  );

  return {
    configured: true,
    totalTokens: tokens.length,
    sent,
    failed,
    cleaned,
  };
}

