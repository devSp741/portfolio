import type { Metadata } from "next";
import { AdminShell } from "../../components/admin/admin-shell";
import "./admin.css";

export const metadata: Metadata = {
  title: {
    default: "Inbox — Admin Console",
    template: "%s — Admin Console",
  },
  description: "Private admin console for managing portfolio inquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <AdminShell>{children}</AdminShell>;
}
