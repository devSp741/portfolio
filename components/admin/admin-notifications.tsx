"use client";

import { useCallback, useEffect, useState } from "react";
import {
  clearStoredFcmToken,
  detectDeviceLabel,
  getExistingBrowserFcmToken,
  getStoredFcmToken,
  requestBrowserFcmToken,
  setStoredFcmToken,
} from "../../lib/firebase-client";
import { AdminPushToken } from "../../lib/push-tokens";
import { Bell, BellRing, Check, Copy, Send, Trash2 } from "../icons";
import { useToast } from "../toast";
import { useAdminData } from "./admin-context";

interface PushStatusPayload {
  serverConfigured: boolean;
  clientConfigured: boolean;
  missingClientKeys: string[];
  firebaseProjectId: string | null;
  tableMissing: boolean;
  dbReachable?: boolean;
  dbError?: string | null;
  tokens: AdminPushToken[];
}

const TOKENS_SQL = `create table if not exists admin_fcm_tokens (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null,
  token text not null unique,
  device_label text default 'Web Browser',
  user_agent text
);

alter table admin_fcm_tokens enable row level security;

create policy "Allow read admin_fcm_tokens" on admin_fcm_tokens
  for select to anon, authenticated using (true);
create policy "Allow insert admin_fcm_tokens" on admin_fcm_tokens
  for insert to anon, authenticated with check (true);
create policy "Allow update admin_fcm_tokens" on admin_fcm_tokens
  for update to anon, authenticated using (true);
create policy "Allow delete admin_fcm_tokens" on admin_fcm_tokens
  for delete to anon, authenticated using (true);`;

/**
 * Manages browser FCM push notification permissions, persistent THIS DEVICE detection,
 * registered devices list, and test alerts.
 */
export function AdminNotifications() {
  const { getAuthHeaders } = useAdminData();
  const toast = useToast();

  const [status, setStatus] = useState<PushStatusPayload | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEnabling, setIsEnabling] = useState(false);
  const [isTesting, setIsTesting] = useState(false);
  const [copiedSql, setCopiedSql] = useState(false);
  // Restore persisted token immediately so THIS DEVICE badge survives page refreshes
  const [activeToken, setActiveToken] = useState(() => getStoredFcmToken());

  const fetchStatus = useCallback(async () => {
    const res = await fetch("/api/admin/fcm-token", {
      headers: getAuthHeaders(),
    });
    if (!res.ok) {
      throw new Error("Could not fetch push notification status.");
    }
    return (await res.json()) as PushStatusPayload;
  }, [getAuthHeaders]);

  const reloadStatus = useCallback(async () => {
    setIsLoading(true);
    try {
      const data = await fetchStatus();
      setStatus(data);
    } catch {
      toast.error("Status Load Failed", "Could not fetch push notification status.");
    } finally {
      setIsLoading(false);
    }
  }, [fetchStatus, toast]);

  useEffect(() => {
    let active = true;

    Promise.all([fetchStatus(), getExistingBrowserFcmToken()])
      .then(([data, existingBrowserToken]) => {
        if (!active) return;
        setStatus(data);
        if (existingBrowserToken) {
          setActiveToken(existingBrowserToken);
          setStoredFcmToken(existingBrowserToken);
        }
      })
      .catch(() => {
        if (active) {
          toast.error("Status Load Failed", "Could not fetch push notification status.");
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [fetchStatus, toast]);

  const isCurrentDeviceSubscribed = Boolean(
    activeToken && status?.tokens?.some((t) => t.token === activeToken)
  );

  const handleEnableNotifications = async () => {
    setIsEnabling(true);
    try {
      const fcmToken = await requestBrowserFcmToken();
      const deviceLabel = detectDeviceLabel();

      const res = await fetch("/api/admin/fcm-token", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...getAuthHeaders(),
        },
        body: JSON.stringify({ token: fcmToken, deviceLabel }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || "Could not register device token.");
      }

      setActiveToken(fcmToken);
      setStoredFcmToken(fcmToken);
      toast.success(
        isCurrentDeviceSubscribed ? "Device Token Synced!" : "Push Notifications Enabled!",
        `Registered "${deviceLabel}" for instant inquiry alerts.`
      );
      await reloadStatus();
    } catch (err) {
      toast.error(
        "Could Not Enable Notifications",
        err instanceof Error ? err.message : "Failed to register browser notifications."
      );
    } finally {
      setIsEnabling(false);
    }
  };

  const handleSendTest = async () => {
    setIsTesting(true);
    try {
      const res = await fetch("/api/admin/fcm-token", {
        method: "PATCH",
        headers: getAuthHeaders(),
      });
      const data = await res.json();
      const sent = data.summary?.sent || 0;
      const failed = data.summary?.failed || 0;

      if (sent > 0) {
        toast.success(
          "Test Push Sent!",
          `Delivered to ${sent} device${sent > 1 ? "s" : ""}${failed > 0 ? ` (${failed} expired/failed)` : ""}.`
        );
        await reloadStatus();
      } else {
        toast.error(
          "No Notification Delivered",
          data.summary?.error || "Make sure at least one device is registered and Firebase credentials are active."
        );
      }
    } catch {
      toast.error("Test Failed", "Could not trigger test push notification.");
    } finally {
      setIsTesting(false);
    }
  };

  const handleRemoveDevice = async (item: AdminPushToken) => {
    try {
      const res = await fetch(`/api/admin/fcm-token?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
        headers: getAuthHeaders(),
      });
      if (res.ok) {
        if (activeToken && item.token === activeToken) {
          clearStoredFcmToken();
          setActiveToken("");
        }
        toast.info("Device Removed", "This browser will no longer receive push alerts.");
        await reloadStatus();
      }
    } catch {
      toast.error("Remove Failed", "Could not remove device token.");
    }
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(TOKENS_SQL);
    setCopiedSql(true);
    toast.success("SQL Copied", "admin_fcm_tokens migration SQL copied.");
    setTimeout(() => setCopiedSql(false), 2000);
  };

  return (
    <div className="admin-section">
      {/* Checklist Cards */}
      <div className="admin-notif-grid">
        <div className="admin-panel-card">
          <span className="admin-stat-label">1. Firebase Admin SDK (Server)</span>
          <strong className={`admin-stat-value ${status?.serverConfigured ? "ok" : "accent"}`}>
            {isLoading ? "..." : status?.serverConfigured ? "Ready" : "Missing"}
          </strong>
          <p className="admin-panel-sub">
            {status?.serverConfigured
              ? `Project: ${status.firebaseProjectId || "Configured"} via FIREBASE_PRIVATE_KEY.`
              : "Set FIREBASE_PROJECT_ID, FIREBASE_CLIENT_EMAIL, FIREBASE_PRIVATE_KEY."}
          </p>
        </div>

        <div className="admin-panel-card">
          <span className="admin-stat-label">2. Browser Web Push & VAPID</span>
          <strong className={`admin-stat-value ${status?.clientConfigured ? "ok" : "accent"}`}>
            {isLoading ? "..." : status?.clientConfigured ? "Ready" : "Keys Needed"}
          </strong>
          <p className="admin-panel-sub">
            {status?.clientConfigured
              ? "Web App config & VAPID key loaded in browser bundle."
              : `Missing ${status?.missingClientKeys?.length || 6} NEXT_PUBLIC_FIREBASE_* env vars.`}
          </p>
        </div>

        <div className="admin-panel-card">
          <span className="admin-stat-label">3. Registered Admin Devices</span>
          <strong className="admin-stat-value">
            {isLoading ? "..." : status?.tokens?.length || 0}
          </strong>
          <p className="admin-panel-sub">
            {status?.tableMissing
              ? "Waiting for admin_fcm_tokens table in Supabase."
              : isCurrentDeviceSubscribed
              ? "This browser is actively subscribed."
              : "Active browsers subscribed for instant alerts."}
          </p>
        </div>
      </div>

      {/* Missing Client Env Guide */}
      {status && !status.clientConfigured && (
        <div className="admin-panel-card admin-notif-guide">
          <div className="admin-panel-head">
            <h3>Action Needed: Add Firebase Web App & VAPID Keys</h3>
            <span>Firebase Console</span>
          </div>
          <p className="admin-panel-sub">
            Server side (Service Account JSON) already configured hai! Browser token generate karne ke liye{" "}
            <strong>Firebase Console &rarr; Project Settings</strong> se ye keys `.env.local` (aur Vercel Env) me add karein aur server restart karein:
          </p>
          <ol className="admin-steps-list">
            <li>
              <strong>General &rarr; Your apps &rarr; Add Web App (&lt;/&gt;)</strong> se `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId` copy karein.
            </li>
            <li>
              <strong>Cloud Messaging &rarr; Web Push certificates &rarr; Generate key pair</strong> se <strong>VAPID Key</strong> copy karein.
            </li>
          </ol>
          <div className="admin-missing-keys">
            {status.missingClientKeys.map((keyName) => (
              <code key={keyName}>{keyName}</code>
            ))}
          </div>
        </div>
      )}

      {/* Database Unreachable Notice */}
      {status && status.dbReachable === false && (
        <div className="admin-error-banner">
          <div>
            <strong>Supabase Database Unreachable</strong>
            <p>
              {status.dbError ||
                "Supabase project may still be resuming or paused. Device tokens cannot be loaded or saved until DNS/DB is active."}
            </p>
          </div>
          <button
            type="button"
            onClick={reloadStatus}
            className="admin-btn admin-btn-danger admin-btn-sm"
          >
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Missing Supabase Table Notice */}
      {status?.tableMissing && (
        <div className="admin-panel-card">
          <div className="admin-panel-head">
            <h3>Create `admin_fcm_tokens` Table in Supabase</h3>
            <button
              type="button"
              onClick={handleCopySql}
              className="admin-btn admin-btn-secondary admin-btn-sm"
            >
              {copiedSql ? <Check size={13} /> : <Copy size={13} />}
              <span>{copiedSql ? "Copied" : "Copy SQL"}</span>
            </button>
          </div>
          <p className="admin-panel-sub" style={{ marginBottom: "12px" }}>
            GitHub par push karne se automated migration run ho jayegi, ya turant test karne ke liye Supabase SQL Editor me ye run karein:
          </p>
          <pre className="admin-code-block">{TOKENS_SQL}</pre>
        </div>
      )}

      {/* Action Controls */}
      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <div className="admin-panel-title-group">
            <BellRing size={16} aria-hidden="true" />
            <h3>Device Notification Controls</h3>
          </div>
          <span>{isCurrentDeviceSubscribed ? "Subscribed" : "This Browser"}</span>
        </div>

        <p className="admin-panel-sub">
          Allow notifications on any browser or mobile device where you want instant pop-up alerts whenever someone submits the Contact Us form. On Desktop Chrome, enable &ldquo;Continue running background apps when Google Chrome is closed&rdquo; in Chrome System settings to receive alerts even when all windows are closed.
        </p>

        <div className="admin-notif-actions">
          <button
            type="button"
            disabled={isEnabling || !status?.clientConfigured}
            onClick={handleEnableNotifications}
            className={`admin-btn ${isCurrentDeviceSubscribed ? "admin-btn-secondary" : "admin-btn-primary"}`}
          >
            <Bell size={14} aria-hidden="true" />
            <span>
              {isEnabling
                ? "Registering Device..."
                : isCurrentDeviceSubscribed
                ? "Sync / Refresh This Device Token"
                : "Enable Push Notifications"}
            </span>
          </button>

          <button
            type="button"
            disabled={
              isTesting || !status?.serverConfigured || (status?.tokens?.length || 0) === 0
            }
            onClick={handleSendTest}
            className="admin-btn admin-btn-secondary"
          >
            <Send size={14} aria-hidden="true" />
            <span>{isTesting ? "Sending Test..." : "Send Test Notification"}</span>
          </button>
        </div>
      </div>

      {/* Registered Devices List */}
      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <h3>Subscribed Devices</h3>
          <span>{status?.tokens?.length || 0} active</span>
        </div>

        {!status?.tokens || status.tokens.length === 0 ? (
          <p className="admin-panel-empty">
            No devices subscribed yet. Add Web App keys if missing, then click &ldquo;Enable Push Notifications&rdquo; above.
          </p>
        ) : (
          <div className="admin-devices-list">
            {status.tokens.map((item) => {
              const isCurrent = Boolean(activeToken && item.token === activeToken);
              const shortToken = `${item.token.slice(0, 14)}...${item.token.slice(-10)}`;
              return (
                <div
                  key={item.id}
                  className={`admin-device-row${isCurrent ? " current" : ""}`}
                >
                  <div className="admin-device-meta">
                    <div className="admin-device-title">
                      <strong>{item.device_label || "Web Browser"}</strong>
                      {isCurrent && <span className="admin-unread-pill">THIS DEVICE</span>}
                    </div>
                    <code>{shortToken}</code>
                    <span>
                      Updated:{" "}
                      {new Date(item.updated_at).toLocaleString("en-IN", {
                        day: "numeric",
                        month: "short",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleRemoveDevice(item)}
                    className="admin-btn admin-btn-danger admin-btn-sm"
                  >
                    <Trash2 size={13} aria-hidden="true" />
                    <span>Remove</span>
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
