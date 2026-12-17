"use client";

import React, { createContext, useContext } from "react";
import { ContactMessage } from "../../lib/messages";

export interface AdminDataContextValue {
  messages: ContactMessage[];
  isSupabaseConnected: boolean;
  dbReachable: boolean;
  dbError: string | null;
  isLoading: boolean;
  getAuthHeaders: () => Record<string, string>;
  refreshMessages: (showNotification?: boolean) => Promise<void>;
  markRead: (id: string) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
  copyEmail: (email: string) => void;
}

const AdminDataContext = createContext<AdminDataContextValue | null>(null);

export function AdminDataProvider({
  value,
  children,
}: {
  value: AdminDataContextValue;
  children: React.ReactNode;
}) {
  return (
    <AdminDataContext.Provider value={value}>{children}</AdminDataContext.Provider>
  );
}

export function useAdminData() {
  const ctx = useContext(AdminDataContext);
  if (!ctx) {
    throw new Error("useAdminData must be used within AdminDataProvider");
  }
  return ctx;
}
