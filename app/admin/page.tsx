import type { Metadata } from "next";
import { AdminInbox } from "../../components/admin/admin-inbox";

export const metadata: Metadata = {
  title: "Inbox",
};

export default function AdminInboxPage() {
  return <AdminInbox />;
}
