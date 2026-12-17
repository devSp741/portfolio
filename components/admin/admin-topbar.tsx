"use client";

import { usePathname } from "next/navigation";
import { Menu, RefreshCw } from "../icons";
import { resolveAdminSection } from "./types";

interface AdminTopbarProps {
  isLoading: boolean;
  isSupabaseConnected: boolean;
  dbReachable: boolean;
  onOpenSidebar: () => void;
  onRefresh: () => void;
}

/**
 * Sticky top bar inside the main admin workspace synced to the active route.
 */
export function AdminTopbar({
  isLoading,
  isSupabaseConnected,
  dbReachable,
  onOpenSidebar,
  onRefresh,
}: AdminTopbarProps) {
  const pathname = usePathname();
  const currentMeta = resolveAdminSection(pathname);

  const chipState = !isSupabaseConnected
    ? "demo"
    : dbReachable
    ? "live"
    : "error";

  const chipLabel = !isSupabaseConnected
    ? "Demo Store"
    : dbReachable
    ? "Supabase Live"
    : "DB Unreachable";

  return (
    <header className="admin-topbar">
      <div className="admin-topbar-left">
        <button
          type="button"
          className="admin-menu-btn"
          onClick={onOpenSidebar}
          aria-label="Open navigation sidebar"
        >
          <Menu size={18} />
        </button>

        <div className="admin-topbar-title">
          <h1>{currentMeta.label}</h1>
          <p>{currentMeta.description}</p>
        </div>
      </div>

      <div className="admin-topbar-right">
        <div
          className={`admin-status-chip ${chipState}`}
          title={
            chipState === "live"
              ? "Connected to Supabase PostgreSQL"
              : chipState === "error"
              ? "Supabase configured but unreachable or paused"
              : "Demo in-memory mode"
          }
        >
          <span className="admin-status-dot" aria-hidden="true" />
          <span className="admin-status-label">{chipLabel}</span>
        </div>

        <button
          type="button"
          onClick={onRefresh}
          disabled={isLoading}
          className="admin-btn admin-btn-secondary"
        >
          <RefreshCw size={14} className={isLoading ? "admin-spin" : ""} aria-hidden="true" />
          <span>{isLoading ? "Refreshing..." : "Refresh"}</span>
        </button>
      </div>
    </header>
  );
}
