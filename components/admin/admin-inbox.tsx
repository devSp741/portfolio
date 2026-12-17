"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Inbox } from "../icons";
import { useAdminData } from "./admin-context";
import { AdminMessageCard } from "./admin-message-card";
import { AdminMessageFilters } from "./admin-message-filters";
import { AdminStats } from "./admin-stats";
import { MessageFilterStatus } from "./types";

/**
 * Primary inbox workspace composing KPI cards, search/status filters, and message cards.
 */
export function AdminInbox() {
  const {
    messages,
    isSupabaseConnected,
    dbReachable,
    dbError,
    refreshMessages,
    markRead,
    deleteMessage,
    copyEmail,
  } = useAdminData();

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<MessageFilterStatus>("all");

  const unreadCount = useMemo(() => messages.filter((m) => !m.is_read).length, [messages]);
  const readCount = messages.length - unreadCount;

  const filteredMessages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return messages.filter((item) => {
      if (filterStatus === "unread" && item.is_read) return false;
      if (filterStatus === "read" && !item.is_read) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.project_type.toLowerCase().includes(query) ||
        item.budget.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query)
      );
    });
  }, [messages, filterStatus, searchQuery]);

  return (
    <div className="admin-section">
      <AdminStats
        total={messages.length}
        unread={unreadCount}
        read={readCount}
        isSupabaseConnected={isSupabaseConnected}
        dbReachable={dbReachable}
        activeFilter={filterStatus}
        onSelectFilter={setFilterStatus}
      />

      {isSupabaseConnected && !dbReachable && (
        <div className="admin-error-banner">
          <div>
            <strong>Supabase Database Unreachable</strong>
            <p>
              {dbError ||
                "Supabase project may still be resuming or paused. Your old data is safe — wait a few minutes after resuming and click Retry."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => refreshMessages(true)}
            className="admin-btn admin-btn-danger admin-btn-sm"
          >
            <span>Retry Connection</span>
          </button>
        </div>
      )}

      {!isSupabaseConnected && (
        <div className="admin-warning-banner">
          <div>
            <strong>Demo Storage Mode Active</strong>
            <p>
              Messages temporary server RAM me save ho rahe hain. Permanent cloud storage ke liye Supabase keys configure karein.
            </p>
          </div>
          <Link href="/admin/database" className="admin-btn admin-btn-warning">
            <span>View Setup Guide</span>
          </Link>
        </div>
      )}

      <AdminMessageFilters
        searchQuery={searchQuery}
        filterStatus={filterStatus}
        counts={{
          all: messages.length,
          unread: unreadCount,
          read: readCount,
        }}
        onSearchChange={setSearchQuery}
        onFilterChange={setFilterStatus}
      />

      <div className="admin-list-head">
        <h2>
          Submissions <span>({filteredMessages.length})</span>
        </h2>
      </div>

      {filteredMessages.length === 0 ? (
        <div className="admin-empty-state">
          <div className="admin-empty-icon" aria-hidden="true">
            <Inbox size={22} />
          </div>
          <h3>
            {isSupabaseConnected && !dbReachable
              ? "Waiting for Supabase database"
              : messages.length === 0
              ? "No messages received yet"
              : "No matching messages found"}
          </h3>
          <p>
            {isSupabaseConnected && !dbReachable
              ? "Database resume hone ke baad DNS propagate hone me 2-15 minute lag sakte hain."
              : messages.length === 0
              ? "Portfolio contact form se message bhej kar test karein — data turant yahan dikhega."
              : "Search query ya filter tab change karke dobara check karein."}
          </p>
          {(searchQuery || filterStatus !== "all") && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setFilterStatus("all");
              }}
              className="admin-btn admin-btn-secondary admin-btn-sm"
            >
              <span>Reset Filters</span>
            </button>
          )}
        </div>
      ) : (
        <div className="admin-msg-list">
          {filteredMessages.map((item) => (
            <AdminMessageCard
              key={item.id}
              message={item}
              onMarkRead={markRead}
              onDelete={deleteMessage}
              onCopyEmail={copyEmail}
            />
          ))}
        </div>
      )}
    </div>
  );
}
