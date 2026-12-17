"use client";

import { useState } from "react";
import { Check, Copy, Database, RefreshCw, ShieldCheck, Terminal } from "../icons";
import { useToast } from "../toast";
import { useAdminData } from "./admin-context";

const SQL_MIGRATION = `create table if not exists contact_messages (
  id uuid default gen_random_uuid() primary key,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  name text not null,
  email text not null,
  project_type text default 'General enquiry',
  budget text default 'Not decided',
  message text not null,
  is_read boolean default false
);

alter table contact_messages enable row level security;

create policy "Allow public insert" on contact_messages
  for insert to anon, authenticated with check (true);
create policy "Allow read messages" on contact_messages
  for select to anon, authenticated using (true);
create policy "Allow update messages" on contact_messages
  for update to anon, authenticated using (true);
create policy "Allow delete messages" on contact_messages
  for delete to anon, authenticated using (true);`;

const ENV_KEYS = [
  { key: "NEXT_PUBLIC_SITE_URL", desc: "Live canonical URL (https://satyam75.vercel.app)" },
  { key: "ADMIN_SECRET", desc: "Passcode required to unlock /admin console" },
  { key: "SUPABASE_URL", desc: "Supabase project REST URL" },
  { key: "NEXT_PUBLIC_SUPABASE_URL", desc: "Public Supabase URL (same as SUPABASE_URL)" },
  { key: "SUPABASE_KEY", desc: "Supabase publishable / service role key" },
  { key: "NEXT_PUBLIC_SUPABASE_ANON_KEY", desc: "Public Supabase anon/publishable key" },
  { key: "FIREBASE_PROJECT_ID", desc: "Firebase project ID (developersp-9818b)" },
  { key: "FIREBASE_CLIENT_EMAIL", desc: "Firebase Admin SDK service account email" },
  { key: "FIREBASE_PRIVATE_KEY", desc: "Firebase Admin SDK private key (with \\n)" },
  { key: "NEXT_PUBLIC_FIREBASE_API_KEY", desc: "Firebase Web App API key" },
  { key: "NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN", desc: "Firebase Auth domain" },
  { key: "NEXT_PUBLIC_FIREBASE_PROJECT_ID", desc: "Firebase Web App project ID" },
  { key: "NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET", desc: "Firebase Storage bucket" },
  { key: "NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID", desc: "Firebase Cloud Messaging sender ID" },
  { key: "NEXT_PUBLIC_FIREBASE_APP_ID", desc: "Firebase Web App ID" },
  { key: "NEXT_PUBLIC_FIREBASE_VAPID_KEY", desc: "Web Push certificate VAPID key pair" },
];

/**
 * Displays live database health, auto keep-alive protection, env checklist, and copyable SQL schema.
 */
export function AdminDatabase() {
  const { isSupabaseConnected, dbReachable, dbError, messages, refreshMessages } = useAdminData();
  const [copiedSql, setCopiedSql] = useState(false);
  const [isPinging, setIsPinging] = useState(false);
  const toast = useToast();

  const handleCopySql = () => {
    navigator.clipboard.writeText(SQL_MIGRATION);
    setCopiedSql(true);
    toast.success("SQL Copied", "Migration SQL copied to clipboard.");
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const handlePingDb = async () => {
    setIsPinging(true);
    try {
      const res = await fetch("/api/health", { cache: "no-store" });
      const data = await res.json();
      if (res.ok && data.ok) {
        toast.success(
          "Database Alive!",
          `Supabase responded in ${data.latencyMs}ms.`
        );
        await refreshMessages(false);
      } else {
        toast.error(
          "Database Unreachable",
          data.error || "Supabase project may still be resuming."
        );
      }
    } catch {
      toast.error("Ping Failed", "Could not reach /api/health.");
    } finally {
      setIsPinging(false);
    }
  };

  const statusChipClass = !isSupabaseConnected
    ? "demo"
    : dbReachable
    ? "live"
    : "error";

  const statusTitle = !isSupabaseConnected
    ? "Running in In-Memory Demo Mode"
    : dbReachable
    ? "Supabase PostgreSQL Connected"
    : "Supabase Project Unreachable / Paused";

  const statusDescription = !isSupabaseConnected
    ? "Supabase environment variables not detected. Add keys to .env.local and Vercel to persist messages."
    : dbReachable
    ? `Cloud persistence active — ${messages.length} stored rows synced via REST API (8.5s timeout guard enabled).`
    : dbError || "Supabase did not respond. Resume the project in Supabase Dashboard and retry.";

  return (
    <div className="admin-section">
      <div className="admin-panel-card">
        <div className="admin-db-status-row">
          <div className="admin-db-icon" aria-hidden="true">
            <Database size={20} />
          </div>
          <div>
            <h3>{statusTitle}</h3>
            <p>{statusDescription}</p>
          </div>
          <div className="admin-topbar-right">
            <span className={`admin-status-chip ${statusChipClass}`}>
              <span className="admin-status-dot" aria-hidden="true" />
              <span>
                {!isSupabaseConnected
                  ? "Demo Mode"
                  : dbReachable
                  ? "Connected"
                  : "Unreachable"}
              </span>
            </span>
            <button
              type="button"
              disabled={isPinging}
              onClick={handlePingDb}
              className="admin-btn admin-btn-secondary admin-btn-sm"
            >
              <RefreshCw size={13} className={isPinging ? "admin-spin" : ""} aria-hidden="true" />
              <span>{isPinging ? "Pinging..." : "Ping DB"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Auto Keep-Alive Guard Info */}
      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <div className="admin-panel-title-group">
            <ShieldCheck size={15} aria-hidden="true" />
            <h3>Auto Keep-Alive Protection</h3>
          </div>
          <code>/api/health</code>
        </div>
        <p className="admin-panel-sub">
          Supabase Free Tier 7 din ki inactivity par pause ho jata hai. Isse rokne ke liye{" "}
          <strong>Vercel Daily Cron</strong> (<code>0 9 * * *</code>) aur{" "}
          <strong>GitHub Actions Keep-Alive</strong> (<code>0 8 */2 * *</code>) configured hain jo har roz database ko lightweight query bhej kar active rakhte hain.
        </p>
      </div>

      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <div className="admin-panel-title-group">
            <Terminal size={15} aria-hidden="true" />
            <h3>Database Schema (contact_messages)</h3>
          </div>
          <button
            type="button"
            onClick={handleCopySql}
            className="admin-btn admin-btn-secondary admin-btn-sm"
          >
            {copiedSql ? <Check size={13} /> : <Copy size={13} />}
            <span>{copiedSql ? "Copied" : "Copy SQL"}</span>
          </button>
        </div>

        <pre className="admin-code-block">{SQL_MIGRATION}</pre>
      </div>

      <div className="admin-panel-card">
        <div className="admin-panel-head">
          <h3>Required Environment Variables</h3>
          <span>.env.local / Vercel</span>
        </div>

        <div className="admin-env-list">
          {ENV_KEYS.map((item) => (
            <div key={item.key} className="admin-env-item">
              <code>{item.key}</code>
              <span>{item.desc}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
