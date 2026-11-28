export type AdminSectionId =
  | "inbox"
  | "analytics"
  | "notifications"
  | "database"
  | "settings";

export type MessageFilterStatus = "all" | "unread" | "read";

export interface AdminNavItem {
  id: AdminSectionId;
  href: string;
  label: string;
  description: string;
}

export const ADMIN_NAV_ITEMS: AdminNavItem[] = [
  {
    id: "inbox",
    href: "/admin",
    label: "Inbox",
    description: "Manage contact form submissions and reply directly",
  },
  {
    id: "analytics",
    href: "/admin/insights",
    label: "Insights",
    description: "Breakdown of topics, estimated budgets, and response rate",
  },
  {
    id: "notifications",
    href: "/admin/notifications",
    label: "Push Alerts",
    description: "Firebase FCM device notifications when visitors contact you",
  },
  {
    id: "database",
    href: "/admin/database",
    label: "Database",
    description: "Supabase connection status, table SQL, and env guide",
  },
  {
    id: "settings",
    href: "/admin/settings",
    label: "Site Config",
    description: "Centralized portfolio identity, email, and social links",
  },
];

export function resolveAdminSection(pathname: string | null): AdminNavItem {
  const clean = pathname?.replace(/\/+$/, "") || "/admin";
  if (clean === "/admin" || clean === "/admin/inbox") {
    return ADMIN_NAV_ITEMS[0];
  }
  return (
    ADMIN_NAV_ITEMS.find((item) => item.href !== "/admin" && clean.startsWith(item.href)) ||
    ADMIN_NAV_ITEMS[0]
  );
}
