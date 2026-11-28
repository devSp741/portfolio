import type { Metadata } from "next";
import { AdminNotifications } from "../../../components/admin/admin-notifications";

export const metadata: Metadata = {
  title: "Push Alerts",
};

export default function AdminNotificationsPage() {
  return <AdminNotifications />;
}

