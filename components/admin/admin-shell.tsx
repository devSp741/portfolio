"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { useAdminAuth } from "../../context/admin-auth-context";
import { isFirebaseClientConfigured, listenForegroundFcmMessages } from "../../lib/firebase-client";
import { ContactMessage } from "../../lib/messages";
import { useToast } from "../toast";
import { AdminDataProvider } from "./admin-context";
import { AdminLogin } from "./admin-login";
import { AdminSidebar } from "./admin-sidebar";
import { AdminTopbar } from "./admin-topbar";

const emptySubscribe = () => () => {};

/**
 * Persistent layout shell for all /admin/* routes.
 * Handles authentication, shared inbox data state, DB health state, and foreground push listening.
 */
export function AdminShell({ children }: { children: React.ReactNode }) {
  const isHydrated = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const { isAuthenticated, login, logout, getAuthHeaders } = useAdminAuth();
  const toast = useToast();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [isSupabaseConnected, setIsSupabaseConnected] = useState(false);
  const [dbReachable, setDbReachable] = useState(true);
  const [dbError, setDbError] = useState<string | null>(null);

  const fetchMessages = useCallback(
    async (showNotification = false) => {
      setIsLoading(true);
      try {
        const res = await fetch("/api/admin/messages", {
          headers: getAuthHeaders(),
        });

        if (!res.ok) {
          if (res.status === 401) {
            logout();
            toast.error("Session Expired", "Please enter your passcode again.");
            return;
          }
          throw new Error("Failed to load messages from server.");
        }

        const data = await res.json();
        setMessages(data.messages || []);
        setIsSupabaseConnected(Boolean(data.isSupabaseConnected));
        setDbReachable(data.dbReachable !== false);
        setDbError(data.dbError || null);

        if (showNotification) {
          if (data.isSupabaseConnected && data.dbReachable === false) {
            toast.error("Database Unreachable", data.dbError || "Check Supabase project status.");
          } else {
            toast.info("Inbox Refreshed", `Loaded ${data.messages?.length || 0} messages.`);
          }
        }
      } catch (err) {
        toast.error("Fetch Error", err instanceof Error ? err.message : "Network error.");
      } finally {
        setIsLoading(false);
      }
    },
    [getAuthHeaders, logout, toast]
  );

  useEffect(() => {
    let isMounted = true;
    if (!isHydrated || !isAuthenticated) return;

    fetch("/api/admin/messages", {
      headers: getAuthHeaders(),
    })
      .then((res) => {
        if (!res.ok) {
          if (res.status === 401) {
            logout();
          }
          throw new Error("Unauthorized");
        }
        return res.json();
      })
      .then((data) => {
        if (isMounted) {
          setMessages(data.messages || []);
          setIsSupabaseConnected(Boolean(data.isSupabaseConnected));
          setDbReachable(data.dbReachable !== false);
          setDbError(data.dbError || null);
        }
      })
      .catch(() => {
        // Silent fallback when saved passcode is invalid
      });

    return () => {
      isMounted = false;
    };
  }, [isHydrated, isAuthenticated, getAuthHeaders, logout]);

  // Listen for live foreground FCM notifications while any /admin/* page is open
  useEffect(() => {
    if (!isHydrated || !isAuthenticated || !isFirebaseClientConfigured()) return;

    let unsubscribe = () => {};
    let cancelled = false;

    listenForegroundFcmMessages(({ title, body }) => {
      toast.info(title, body);
      fetchMessages(false);
    }).then((unsub) => {
      if (cancelled) {
        unsub();
      } else {
        unsubscribe = unsub;
      }
    });

    return () => {
      cancelled = true;
      unsubscribe();
    };
  }, [isHydrated, isAuthenticated, toast, fetchMessages]);

  const handleLogin = async (code: string) => {
    const result = await login(code);
    if (result.success) {
      toast.success("Welcome Satyam!", "Admin console unlocked.");
    } else {
      toast.error("Authentication Failed", result.error || "Invalid passcode.");
    }
    return result;
  };

  const handleLogout = useCallback(() => {
    logout();
    setMessages([]);
    setIsSidebarOpen(false);
    toast.info("Logged Out", "You have been logged out securely.");
  }, [logout, toast]);

  const markRead = useCallback(
    async (id: string) => {
      try {
        const res = await fetch("/api/admin/messages", {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            ...getAuthHeaders(),
          },
          body: JSON.stringify({ id }),
        });
        if (res.ok) {
          setMessages((prev) =>
            prev.map((m) => (m.id === id ? { ...m, is_read: true } : m))
          );
          toast.success("Marked as Read", "Message status updated.");
        } else {
          throw new Error("Server rejected update.");
        }
      } catch {
        toast.error("Update Failed", "Could not update message status.");
      }
    },
    [getAuthHeaders, toast]
  );

  const deleteMessage = useCallback(
    async (id: string) => {
      try {
        const res = await fetch(`/api/admin/messages?id=${encodeURIComponent(id)}`, {
          method: "DELETE",
          headers: getAuthHeaders(),
        });
        if (res.ok) {
          setMessages((prev) => prev.filter((m) => m.id !== id));
          toast.info("Message Deleted", "The inquiry has been removed.");
        } else {
          throw new Error("Server rejected deletion.");
        }
      } catch {
        toast.error("Delete Failed", "Could not delete message.");
      }
    },
    [getAuthHeaders, toast]
  );

  const copyEmail = useCallback(
    (email: string) => {
      navigator.clipboard.writeText(email);
      toast.success("Email Copied", email);
    },
    [toast]
  );

  const contextValue = useMemo(
    () => ({
      messages,
      isSupabaseConnected,
      dbReachable,
      dbError,
      isLoading,
      getAuthHeaders,
      refreshMessages: fetchMessages,
      markRead,
      deleteMessage,
      copyEmail,
    }),
    [
      messages,
      isSupabaseConnected,
      dbReachable,
      dbError,
      isLoading,
      getAuthHeaders,
      fetchMessages,
      markRead,
      deleteMessage,
      copyEmail,
    ]
  );

  if (!isHydrated) {
    return <div className="admin-loading-screen" aria-hidden="true" />;
  }

  if (!isAuthenticated) {
    return <AdminLogin onLogin={handleLogin} />;
  }

  const unreadCount = messages.filter((m) => !m.is_read).length;

  return (
    <AdminDataProvider value={contextValue}>
      <div className="admin-layout">
        <AdminSidebar
          unreadCount={unreadCount}
          isSupabaseConnected={isSupabaseConnected}
          dbReachable={dbReachable}
          isOpen={isSidebarOpen}
          onClose={() => setIsSidebarOpen(false)}
          onLogout={handleLogout}
        />

        <div className="admin-main">
          <AdminTopbar
            isLoading={isLoading}
            isSupabaseConnected={isSupabaseConnected}
            dbReachable={dbReachable}
            onOpenSidebar={() => setIsSidebarOpen(true)}
            onRefresh={() => fetchMessages(true)}
          />

          <main className="admin-content">{children}</main>
        </div>
      </div>
    </AdminDataProvider>
  );
}
