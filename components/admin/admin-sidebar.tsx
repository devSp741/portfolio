"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import siteData from "../../data/site.json";
import {
  BarChart3,
  Bell,
  Database,
  ExternalLink,
  Inbox,
  LogOut,
  Settings,
  X,
} from "../icons";
import { ADMIN_NAV_ITEMS, AdminSectionId, resolveAdminSection } from "./types";

interface AdminSidebarProps {
  unreadCount: number;
  isSupabaseConnected: boolean;
  dbReachable: boolean;
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
}

const SECTION_ICONS: Record<AdminSectionId, React.ReactNode> = {
  inbox: <Inbox size={16} aria-hidden="true" />,
  analytics: <BarChart3 size={16} aria-hidden="true" />,
  notifications: <Bell size={16} aria-hidden="true" />,
  database: <Database size={16} aria-hidden="true" />,
  settings: <Settings size={16} aria-hidden="true" />,
};

/**
 * Left navigation sidebar using dedicated Next.js App Router URLs per tab.
 */
export function AdminSidebar({
  unreadCount,
  isSupabaseConnected,
  dbReachable,
  isOpen,
  onClose,
  onLogout,
}: AdminSidebarProps) {
  const pathname = usePathname();
  const activeItem = resolveAdminSection(pathname);
  const { brand } = siteData;

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  return (
    <>
      {isOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      <aside
        className={`admin-sidebar${isOpen ? " open" : ""}`}
        aria-label="Admin sidebar navigation"
      >
        {/* Sidebar Header */}
        <div className="admin-sidebar-header">
          <Link href="/" className="admin-brand" aria-label="Portfolio Home">
            <span>{brand.monogramFirst}</span>
            <span className="admin-brand-accent">{brand.monogramSecond}</span>
            <span className="admin-brand-tag">Admin</span>
          </Link>

          <button
            type="button"
            className="admin-sidebar-close"
            onClick={onClose}
            aria-label="Close sidebar"
          >
            <X size={18} />
          </button>
        </div>

        {/* Route-Based Navigation Links */}
        <div className="admin-sidebar-scroll">
          <p className="admin-nav-label">Workspace</p>
          <nav className="admin-nav">
            {ADMIN_NAV_ITEMS.map((item) => {
              const isActive = activeItem.id === item.id;
              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={onClose}
                  className={`admin-nav-item${isActive ? " active" : ""}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  <span className="admin-nav-icon">{SECTION_ICONS[item.id]}</span>
                  <span className="admin-nav-text">{item.label}</span>
                  {item.id === "inbox" && unreadCount > 0 && (
                    <span className="admin-nav-badge">{unreadCount}</span>
                  )}
                  {item.id === "database" && (
                    <span
                      className={`admin-nav-dot ${
                        !isSupabaseConnected
                          ? "offline"
                          : dbReachable
                          ? "online"
                          : "error"
                      }`}
                      title={
                        !isSupabaseConnected
                          ? "In-Memory Fallback"
                          : dbReachable
                          ? "Supabase Connected"
                          : "Supabase Unreachable / Paused"
                      }
                    />
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Bottom Actions */}
        <div className="admin-sidebar-footer">
          <div className="admin-owner-pill">
            <span className="admin-owner-avatar" aria-hidden="true">
              {brand.monogramFirst}
              {brand.monogramSecond}
            </span>
            <div className="admin-owner-meta">
              <strong>{brand.fullName}</strong>
              <span>{brand.email}</span>
            </div>
          </div>

          <div className="admin-sidebar-actions">
            <Link href="/" className="admin-btn admin-btn-ghost admin-btn-full">
              <ExternalLink size={14} aria-hidden="true" />
              <span>View Portfolio</span>
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="admin-btn admin-btn-danger admin-btn-full"
            >
              <LogOut size={14} aria-hidden="true" />
              <span>Log Out</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
